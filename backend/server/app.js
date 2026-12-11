import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { APPLICATION_FIELDS, mapApplication, mapEnquiry } from "./db.js";
import { createToken, isAdminConfigured, requireAdmin, safeCompare } from "./auth.js";
import { createEmailNotifier, isSmtpConfigured, safeErrorCode } from "./email.js";
import {
  hasHoneypot,
  validateApplication,
  validateContact,
  validateGuideLead,
} from "./validation.js";

const APPLICATION_STATUSES = [
  "new",
  "reviewing",
  "shortlisted",
  "contacted",
  "selected",
  "rejected",
];
const EMAIL_STATUS_VALUES = new Set(["sent", "failed", "not_configured"]);

function searchCondition(columns, query) {
  if (!query) return { sql: "", values: [] };
  return {
    sql: ` AND (${columns.map((column) => `instr(lower(COALESCE(${column}, '')), lower(?)) > 0`).join(" OR ")})`,
    values: columns.map(() => query),
  };
}

function csvCell(value) {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[\s]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function sendCsv(res, filename, headers, rows) {
  const content = [
    headers.map(([, label]) => csvCell(label)).join(","),
    ...rows.map((row) => headers.map(([key]) => csvCell(row[key])).join(",")),
  ].join("\r\n");
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  return res.send(`\uFEFF${content}`);
}

function validationResponse(res, errors) {
  return res.status(422).json({
    detail: errors.length === 1 ? errors[0].msg : errors,
  });
}

function logUnexpectedMailFailure(logger, type, id, error) {
  logger.error(
    JSON.stringify({
      event: "submission_email_failed",
      submissionType: type,
      submissionId: id,
      errorCode: safeErrorCode(error),
    })
  );
}

function createApp({ config, db, sendNotification, logger = console }) {
  const app = express();
  const notify = sendNotification || createEmailNotifier(config, { logger });

  app.disable("x-powered-by");
  app.set("trust proxy", config.trustProxy);
  app.use(helmet());
  if (config.corsOrigins.length) {
    app.use(
      cors({
        origin(origin, callback) {
          if (!origin || config.corsOrigins.includes(origin)) return callback(null, true);
          return callback(new Error("Origin is not allowed."));
        },
        methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
      })
    );
  }
  app.use(express.json({ limit: "64kb" }));

  const api = express.Router();
  const adminOnly = requireAdmin(config);
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: true,
    legacyHeaders: false,
    message: { detail: "Too many login attempts. Try again later." },
  });
  const submissionLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { detail: "Too many submissions. Try again later." },
  });

  async function notifyAfterSave(type, id, fields, table) {
    let status = "not_configured";
    try {
      status = await notify({ type, id, fields });
    } catch (error) {
      status = "failed";
      logUnexpectedMailFailure(logger, type, id, error);
    }
    if (!EMAIL_STATUS_VALUES.has(status)) status = "failed";
    db.prepare(`UPDATE ${table} SET email_admin_status = ? WHERE id = ?`).run(status, id);
    return status;
  }

  function fakeSubmissionResponse(type) {
    const id = crypto.randomUUID();
    const response = { id, received: true };
    if (type === "application") response.reference = id.slice(0, 8).toUpperCase();
    return response;
  }

  api.get("/health", (_req, res) => res.json({ status: "ok" }));

  api.post("/applications", submissionLimiter, async (req, res) => {
    const { fields, errors } = validateApplication(req.body);
    if (errors.length) return validationResponse(res, errors);
    if (hasHoneypot(req.body)) return res.status(201).json(fakeSubmissionResponse("application"));

    const id = crypto.randomUUID();
    const submittedAt = new Date().toISOString();
    const columns = [
      "id",
      ...APPLICATION_FIELDS,
      "status",
      "admin_notes",
      "submitted_at",
      "email_admin_status",
    ];
    const values = [
      id,
      ...APPLICATION_FIELDS.map((field) =>
        typeof fields[field] === "boolean" ? Number(fields[field]) : fields[field]
      ),
      "new",
      "",
      submittedAt,
      "not_configured",
    ];
    db.prepare(
      `INSERT INTO applications (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`
    ).run(...values);

    await notifyAfterSave("application", id, fields, "applications");
    return res.status(201).json({
      id,
      reference: id.slice(0, 8).toUpperCase(),
      received: true,
      submitted_at: submittedAt,
    });
  });

  api.post("/contact", submissionLimiter, async (req, res) => {
    const { fields, errors } = validateContact(req.body);
    if (errors.length) return validationResponse(res, errors);
    if (hasHoneypot(req.body)) return res.status(201).json(fakeSubmissionResponse("contact"));

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    db.prepare(
      `INSERT INTO enquiries
        (id, name, email, phone, company, website, subject, message, handled, created_at, email_admin_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'not_configured')`
    ).run(
      id,
      fields.name,
      fields.email,
      fields.phone,
      fields.company,
      fields.website,
      fields.subject,
      fields.message,
      createdAt
    );

    await notifyAfterSave("contact", id, fields, "enquiries");
    return res.status(201).json({ id, received: true, created_at: createdAt });
  });

  api.post("/guide/download", submissionLimiter, async (req, res) => {
    const { fields, errors } = validateGuideLead(req.body);
    if (errors.length) return validationResponse(res, errors);
    if (hasHoneypot(req.body)) return res.status(201).json(fakeSubmissionResponse("guide"));

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    db.prepare(
      `INSERT INTO guide_leads (id, name, email, phone, created_at, email_admin_status)
       VALUES (?, ?, ?, ?, ?, 'not_configured')`
    ).run(id, fields.name, fields.email, fields.phone, createdAt);

    await notifyAfterSave("guide", id, fields, "guide_leads");
    return res.status(201).json({ id, received: true, created_at: createdAt });
  });

  api.get("/guide/field-guide.pdf", (req, res, next) => {
    if (!fs.existsSync(config.guidePdfPath)) {
      return res.status(404).json({ detail: "The field guide PDF is not configured on the server." });
    }
    return res.type("application/pdf").download(
      config.guidePdfPath,
      "TSM-Nexus-Website-Revenue-Leak-Field-Guide.pdf",
      (error) => {
        if (error && !res.headersSent) next(error);
      }
    );
  });

  api.post("/admin/login", loginLimiter, (req, res) => {
    if (!isAdminConfigured(config)) {
      return res.status(503).json({ detail: "Admin authentication is not configured." });
    }
    if (typeof req.body?.password !== "string" || !safeCompare(req.body.password, config.adminPassword)) {
      return res.status(401).json({ detail: "Incorrect password." });
    }
    return res.json({ token: createToken(config.adminTokenSecret) });
  });

  api.get("/admin/me", adminOnly, (_req, res) =>
    res.json({
      notify_email: config.mailTo,
      email_configured: isSmtpConfigured(config),
    })
  );

  api.get("/admin/summary", adminOnly, (_req, res) => {
    const applicationsNew = db
      .prepare("SELECT COUNT(*) AS count FROM applications WHERE status = 'new'")
      .get().count;
    const enquiriesUnhandled = db
      .prepare("SELECT COUNT(*) AS count FROM enquiries WHERE handled = 0")
      .get().count;
    const seenAt = db.prepare("SELECT value FROM settings WHERE key = 'guide_leads_seen_at'").get()?.value;
    const leadsNew = seenAt
      ? db.prepare("SELECT COUNT(*) AS count FROM guide_leads WHERE created_at > ?").get(seenAt).count
      : db.prepare("SELECT COUNT(*) AS count FROM guide_leads").get().count;
    return res.json({
      applications_new: applicationsNew,
      enquiries_unhandled: enquiriesUnhandled,
      leads_new: leadsNew,
    });
  });

  api.get("/admin/applications", adminOnly, (req, res) => {
    const query = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 200) : "";
    const status = typeof req.query.status === "string" ? req.query.status : "all";
    if (status !== "all" && !APPLICATION_STATUSES.includes(status)) {
      return res.status(422).json({ detail: "Invalid application status filter." });
    }
    const where = [];
    const values = [];
    if (status !== "all") {
      where.push("status = ?");
      values.push(status);
    }
    const search = searchCondition(
      ["name", "email", "company", "website", "role", "linkedin", "primary_offer"],
      query
    );
    if (search.sql) {
      where.push(search.sql.replace(/^ AND /, ""));
      values.push(...search.values);
    }
    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const applications = db
      .prepare(`SELECT * FROM applications ${whereSql} ORDER BY submitted_at DESC`)
      .all(...values)
      .map(mapApplication);
    const grouped = db
      .prepare("SELECT status, COUNT(*) AS count FROM applications GROUP BY status")
      .all();
    const counts = Object.fromEntries(APPLICATION_STATUSES.map((item) => [item, 0]));
    for (const row of grouped) counts[row.status] = row.count;
    counts.all = Object.values(counts).reduce((total, count) => total + count, 0);
    return res.json({ applications, counts });
  });

  api.patch("/admin/applications/:id", adminOnly, (req, res) => {
    const updates = [];
    const values = [];
    if (Object.hasOwn(req.body || {}, "status")) {
      if (!APPLICATION_STATUSES.includes(req.body.status)) {
        return res.status(422).json({ detail: "Invalid application status." });
      }
      updates.push("status = ?");
      values.push(req.body.status);
    }
    if (Object.hasOwn(req.body || {}, "admin_notes")) {
      if (typeof req.body.admin_notes !== "string" || req.body.admin_notes.length > 10000) {
        return res.status(422).json({ detail: "Internal notes must be 10,000 characters or fewer." });
      }
      updates.push("admin_notes = ?");
      values.push(req.body.admin_notes);
    }
    if (!updates.length) return res.status(400).json({ detail: "No editable fields supplied." });
    values.push(req.params.id);
    const result = db
      .prepare(`UPDATE applications SET ${updates.join(", ")} WHERE id = ?`)
      .run(...values);
    if (!result.changes) return res.status(404).json({ detail: "Application not found." });
    return res.json(mapApplication(db.prepare("SELECT * FROM applications WHERE id = ?").get(req.params.id)));
  });

  api.delete("/admin/applications/:id", adminOnly, (req, res) => {
    const result = db.prepare("DELETE FROM applications WHERE id = ?").run(req.params.id);
    if (!result.changes) return res.status(404).json({ detail: "Application not found." });
    return res.status(204).end();
  });

  api.get("/admin/messages", adminOnly, (req, res) => {
    const query = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 200) : "";
    const search = searchCondition(["name", "email", "subject", "message", "company"], query);
    const messages = db
      .prepare(
        `SELECT * FROM enquiries${search.sql ? ` WHERE ${search.sql.replace(/^ AND /, "")}` : ""}
         ORDER BY created_at DESC`
      )
      .all(...search.values)
      .map(mapEnquiry);
    return res.json({ messages });
  });

  api.patch("/admin/messages/:id", adminOnly, (req, res) => {
    if (typeof req.body?.handled !== "boolean") {
      return res.status(422).json({ detail: "handled must be true or false." });
    }
    const result = db
      .prepare("UPDATE enquiries SET handled = ? WHERE id = ?")
      .run(req.body.handled ? 1 : 0, req.params.id);
    if (!result.changes) return res.status(404).json({ detail: "Enquiry not found." });
    return res.json(mapEnquiry(db.prepare("SELECT * FROM enquiries WHERE id = ?").get(req.params.id)));
  });

  api.delete("/admin/messages/:id", adminOnly, (req, res) => {
    const result = db.prepare("DELETE FROM enquiries WHERE id = ?").run(req.params.id);
    if (!result.changes) return res.status(404).json({ detail: "Enquiry not found." });
    return res.status(204).end();
  });

  api.get("/admin/guide-leads", adminOnly, (req, res) => {
    const query = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 200) : "";
    const search = searchCondition(["name", "email"], query);
    const leads = db
      .prepare(
        `SELECT * FROM guide_leads${search.sql ? ` WHERE ${search.sql.replace(/^ AND /, "")}` : ""}
         ORDER BY created_at DESC`
      )
      .all(...search.values);
    return res.json({ leads });
  });

  api.post("/admin/guide-leads/mark-seen", adminOnly, (_req, res) => {
    const seenAt = new Date().toISOString();
    db.prepare(
      `INSERT INTO settings (key, value) VALUES ('guide_leads_seen_at', ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`
    ).run(seenAt);
    return res.json({ seen_at: seenAt });
  });

  api.delete("/admin/guide-leads/:id", adminOnly, (req, res) => {
    const result = db.prepare("DELETE FROM guide_leads WHERE id = ?").run(req.params.id);
    if (!result.changes) return res.status(404).json({ detail: "Guide lead not found." });
    return res.status(204).end();
  });

  const exportRows = {
    applications: {
      filename: "tsm-nexus-applications.csv",
      headers: [
        ["id", "ID"],
        ["submitted_at", "Submitted at"],
        ["status", "Status"],
        ["name", "Name"],
        ["email", "Email"],
        ["phone", "Phone"],
        ["company", "Company"],
        ["website", "Website"],
        ["role", "Role"],
        ["linkedin", "LinkedIn"],
        ["what_you_sell", "What you sell"],
        ["ideal_customer", "Ideal customer"],
        ["primary_offer", "Primary offer"],
        ["website_contribution", "Website contribution"],
        ["whats_wrong", "Biggest website challenge"],
        ["investigate_most", "What to investigate"],
        ["primary_conversion", "Primary conversion"],
        ["avg_customer_value", "Average customer value"],
        ["monthly_leads", "Monthly leads"],
        ["website_customers", "Website customers"],
        ["additional_context", "Additional context"],
        ["admin_notes", "Internal notes"],
      ],
      rows: () => db.prepare("SELECT * FROM applications ORDER BY submitted_at DESC").all(),
    },
    messages: {
      filename: "tsm-nexus-enquiries.csv",
      headers: [
        ["id", "ID"],
        ["created_at", "Received at"],
        ["name", "Name"],
        ["email", "Email"],
        ["phone", "Phone"],
        ["company", "Company"],
        ["website", "Website"],
        ["subject", "Subject"],
        ["message", "Message"],
        ["handled", "Handled"],
      ],
      rows: () => db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC").all(),
    },
    leads: {
      filename: "tsm-nexus-guide-leads.csv",
      headers: [
        ["id", "ID"],
        ["created_at", "Downloaded at"],
        ["name", "Name"],
        ["email", "Email"],
        ["phone", "Phone"],
      ],
      rows: () => db.prepare("SELECT * FROM guide_leads ORDER BY created_at DESC").all(),
    },
  };

  for (const [route, definition] of [
    ["/admin/export.csv", exportRows.applications],
    ["/admin/messages.csv", exportRows.messages],
    ["/admin/guide-leads.csv", exportRows.leads],
  ]) {
    api.get(route, adminOnly, (_req, res) =>
      sendCsv(res, definition.filename, definition.headers, definition.rows())
    );
  }

  api.use((_req, res) => res.status(404).json({ detail: "API endpoint not found." }));
  app.use("/api", api);

  app.use(express.static(config.frontendBuildPath));
  app.get("*", (req, res, next) => {
    const indexPath = path.join(config.frontendBuildPath, "index.html");
    if (req.method !== "GET" || !req.accepts("html") || !fs.existsSync(indexPath)) {
      return next();
    }
    return res.sendFile(indexPath);
  });

  app.use((_req, res) => res.status(404).json({ detail: "Resource not found." }));

  app.use((error, _req, res, _next) => {
    if (res.headersSent) return;
    if (error?.type === "entity.too.large") {
      return res.status(413).json({ detail: "Request body is too large." });
    }
    if (error instanceof SyntaxError && Object.hasOwn(error, "body")) {
      return res.status(400).json({ detail: "Request body must be valid JSON." });
    }
    if (error?.message === "Origin is not allowed.") {
      return res.status(403).json({ detail: "Origin is not allowed." });
    }
    logger.error(JSON.stringify({ event: "api_request_failed", errorCode: safeErrorCode(error) }));
    return res.status(500).json({ detail: "Request could not be completed." });
  });

  return app;
}

export { createApp };

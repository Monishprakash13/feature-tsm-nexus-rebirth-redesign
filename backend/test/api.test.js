import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isAdminConfigured } from "../server/auth.js";
import { createApp } from "../server/app.js";
import { createDatabase } from "../server/db.js";

const config = {
  port: 4000,
  databasePath: ":memory:",
  guidePdfPath: "field-guide.pdf",
  frontendBuildPath: "missing-build",
  corsOrigins: ["http://localhost:3000"],
  trustProxy: false,
  smtpHost: "smtp.hostinger.com",
  smtpPort: 465,
  smtpSecure: true,
  smtpUser: "forms@tsmnexus.com",
  smtpPassword: "test-password",
  mailFrom: "forms@tsmnexus.com",
  mailTo: "monish@tsmnexus.com",
  adminPassword: "test-admin-password",
  adminTokenSecret: "test-token-secret-that-is-long-enough",
};

async function startApi(t, sendNotification, logger = { error() {} }, configOverride = config) {
  const db = createDatabase(":memory:");
  const app = createApp({ config: configOverride, db, sendNotification, logger });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(
    () =>
      new Promise((resolve, reject) => {
        server.closeAllConnections();
        server.close((error) => {
          db.close();
          if (error) reject(error);
          else resolve();
        });
      })
  );
  const address = server.address();
  const origin = `http://127.0.0.1:${address.port}`;
  return {
    db,
    origin,
    fetch: (route, options) => fetch(`${origin}/api${route}`, options),
  };
}

function json(body, method = "POST", token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const options = { method, headers };
  if (method !== "GET" && method !== "HEAD") options.body = JSON.stringify(body);
  return options;
}

const application = {
  name: "Alex Customer",
  email: "alex@example.com",
  phone: "+1 555 0100",
  company: "Example Co",
  website: "https://example.com",
  role: "Founder",
  what_you_sell: "Research services",
  ideal_customer: "Growing companies",
  primary_offer: "A diagnostic",
  website_contribution: "The site generates leads",
  whats_wrong: "Leads are inconsistent",
  investigate_most: "The enquiry flow",
  primary_conversion: "Book a call",
  agree_honest: true,
  agree_context: true,
  agree_findings: true,
};

test("successful customer forms persist and attempt one notification each", async (t) => {
  const notifications = [];
  const api = await startApi(t, async (notice) => {
    notifications.push(notice);
    return "sent";
  });

  const healthResponse = await api.fetch("/health", json({}, "GET"));
  assert.deepEqual(await healthResponse.json(), { status: "ok" });

  const applicationResponse = await api.fetch("/applications", json(application));
  assert.equal(applicationResponse.status, 201);
  const savedApplication = await applicationResponse.json();
  assert.match(savedApplication.reference, /^[A-F0-9]{8}$/);

  const contactResponse = await api.fetch(
    "/contact",
    json({
      name: "Alex Customer",
      email: "alex@example.com",
      company: "Example Co",
      subject: "A question",
      message: "Please tell me more.",
    })
  );
  assert.equal(contactResponse.status, 201);

  const guideResponse = await api.fetch(
    "/guide/download",
    json({ name: "Alex Customer", email: "alex@example.com" })
  );
  assert.equal(guideResponse.status, 201);

  assert.deepEqual(
    notifications.map(({ type }) => type),
    ["application", "contact", "guide"]
  );
  assert.equal(api.db.prepare("SELECT COUNT(*) AS count FROM applications").get().count, 1);
  assert.equal(api.db.prepare("SELECT COUNT(*) AS count FROM enquiries").get().count, 1);
  assert.equal(api.db.prepare("SELECT COUNT(*) AS count FROM guide_leads").get().count, 1);
  assert.equal(notifications[0].fields.phone, "+1 555 0100");

  const loginResponse = await api.fetch("/admin/login", json({ password: config.adminPassword }));
  assert.equal(loginResponse.status, 200);
  const { token } = await loginResponse.json();
  const meResponse = await api.fetch("/admin/me", json({}, "GET", token));
  assert.equal(meResponse.status, 200);
  assert.deepEqual(await meResponse.json(), {
    notify_email: config.mailTo,
    email_configured: true,
  });

  const listResponse = await api.fetch("/admin/applications", json({}, "GET", token));
  assert.equal(listResponse.status, 200);
  const listing = await listResponse.json();
  assert.equal(listing.applications[0].email_status.admin, "sent");
  assert.equal(listing.applications[0].email_status.applicant, "not_sent");
  assert.equal(listing.counts.new, 1);
  assert.equal(listing.counts.all, 1);

  const updateResponse = await api.fetch(
    `/admin/applications/${savedApplication.id}`,
    json({ status: "reviewing", admin_notes: "Follow up" }, "PATCH", token)
  );
  const updatedApplication = await updateResponse.json();
  assert.equal(updatedApplication.status, "reviewing");
  assert.equal(updatedApplication.admin_notes, "Follow up");

  const messagesResponse = await api.fetch(
    "/admin/messages?q=question",
    json({}, "GET", token)
  );
  const { messages } = await messagesResponse.json();
  assert.equal(messages.length, 1);
  const handledResponse = await api.fetch(
    `/admin/messages/${messages[0].id}`,
    json({ handled: true }, "PATCH", token)
  );
  assert.equal((await handledResponse.json()).handled, true);

  const markSeenResponse = await api.fetch(
    "/admin/guide-leads/mark-seen",
    json({}, "POST", token)
  );
  assert.equal(markSeenResponse.status, 200);
  const summaryResponse = await api.fetch("/admin/summary", json({}, "GET", token));
  assert.deepEqual(await summaryResponse.json(), {
    applications_new: 0,
    enquiries_unhandled: 0,
    leads_new: 0,
  });
});

test("a notification failure does not fail or discard the saved submission", async (t) => {
  const api = await startApi(t, async () => "failed");
  const response = await api.fetch(
    "/contact",
    json({
      name: "Alex Customer",
      email: "alex@example.com",
      subject: "A question",
      message: "Please tell me more.",
    })
  );

  assert.equal(response.status, 201);
  assert.equal(api.db.prepare("SELECT COUNT(*) AS count FROM enquiries").get().count, 1);
  assert.equal(
    api.db.prepare("SELECT email_admin_status FROM enquiries").get().email_admin_status,
    "failed"
  );
  assert.doesNotMatch(await response.text(), /test-password|smtp\.hostinger\.com/);
});

test("invalid submissions are rejected before saving or notifying", async (t) => {
  let notificationCount = 0;
  const api = await startApi(t, async () => {
    notificationCount += 1;
    return "sent";
  });
  const response = await api.fetch("/applications", json({ name: "Missing fields" }));

  assert.equal(response.status, 422);
  assert.equal(notificationCount, 0);
  assert.equal(api.db.prepare("SELECT COUNT(*) AS count FROM applications").get().count, 0);
});

test("admin routes reject requests without a valid bearer token", async (t) => {
  const api = await startApi(t, async () => "sent");
  const response = await api.fetch("/admin/summary");
  assert.equal(response.status, 401);
});

test("the environment template password does not enable admin authentication", () => {
  assert.equal(
    isAdminConfigured({
      adminPassword: "replace_with_a_strong_admin_password",
      adminTokenSecret: "replace_with_a_random_secret_at_least_32_characters_long",
    }),
    false
  );
});

test("the production app serves the React entry point for client-side routes", async (t) => {
  const frontendBuildPath = fs.mkdtempSync(path.join(os.tmpdir(), "tsm-nexus-build-"));
  fs.writeFileSync(path.join(frontendBuildPath, "index.html"), "<!doctype html><title>TSM</title>");
  t.after(() => fs.rmSync(frontendBuildPath, { recursive: true, force: true }));

  const api = await startApi(t, async () => "not_configured", undefined, {
    ...config,
    frontendBuildPath,
  });
  const response = await fetch(`${api.origin}/admin`);

  assert.equal(response.status, 200);
  assert.match(await response.text(), /<title>TSM<\/title>/);
});

test("production same-origin API requests are not blocked by local development CORS rules", async (t) => {
  const api = await startApi(t, async () => "not_configured", undefined, {
    ...config,
    corsOrigins: [],
    nodeEnv: "production",
  });
  const response = await api.fetch("/health", {
    headers: { Origin: "https://tsmnexus.com" },
  });

  assert.equal(response.status, 200);
});

import nodemailer from "nodemailer";
import { EMAIL_PATTERN } from "./validation.js";

const FIELD_LABELS = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  company: "Company",
  website: "Website",
  role: "Role",
  linkedin: "LinkedIn",
  what_you_sell: "What do you sell?",
  ideal_customer: "Ideal customer",
  primary_offer: "Primary offer",
  website_contribution: "Website contribution",
  whats_wrong: "Biggest website challenge",
  investigate_most: "What they want investigated",
  primary_conversion: "Primary website conversion",
  avg_customer_value: "Average customer value",
  monthly_leads: "Approximate monthly website leads",
  website_customers: "Approximate website-generated customers",
  additional_context: "Additional context",
  subject: "Subject",
  message: "Message",
  agree_honest: "Commitment: honest answers",
  agree_context: "Commitment: sufficient business context",
  agree_findings: "Commitment: open to findings",
};

function isSmtpConfigured(config) {
  return Boolean(
    config.smtpHost &&
      config.smtpPort === 465 &&
      config.smtpSecure === true &&
      config.smtpUser &&
      config.smtpPassword &&
      !config.smtpPassword.startsWith("replace_with_") &&
      config.mailFrom &&
      config.mailTo
  );
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeErrorCode(error) {
  return typeof error?.code === "string" && /^[A-Z0-9_]{1,40}$/.test(error.code)
    ? error.code
    : "UNKNOWN";
}

function createEmailNotifier(config, options = {}) {
  const logger = options.logger || console;
  const configured = isSmtpConfigured(config);
  const transporterOptions = {
    host: config.smtpHost,
    port: config.smtpPort,
    secure: true,
    auth: { user: config.smtpUser, pass: config.smtpPassword },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
    tls: { minVersion: "TLSv1.2" },
  };
  let transporter =
    configured && options.transporterFactory
      ? options.transporterFactory(transporterOptions)
      : null;
  let transporterPromise;

  return async ({ type, id, fields }) => {
    if (!configured) return "not_configured";

    const rows = Object.entries(fields)
      .filter(([key, value]) => key !== "company_fax" && value !== "" && value !== null)
      .map(([key, value]) => {
        const label = FIELD_LABELS[key] || key.replace(/_/g, " ");
        const displayValue = typeof value === "boolean" ? (value ? "Yes" : "No") : String(value);
        return { label, value: displayValue };
      });

    const typeLabel = {
      application: "Founding cohort application",
      contact: "Contact enquiry",
      guide: "Field guide download request",
    }[type] || "Customer submission";
    const text = [
      `${typeLabel}`,
      `Submission reference: ${id}`,
      "",
      ...rows.flatMap(({ label, value }) => [`${label}:`, value, ""]),
    ].join("\n");
    const html = [
      `<h2>${escapeHtml(typeLabel)}</h2>`,
      `<p><strong>Submission reference:</strong> ${escapeHtml(id)}</p>`,
      "<table cellpadding=\"6\" cellspacing=\"0\" border=\"0\">",
      ...rows.map(
        ({ label, value }) =>
          `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`
      ),
      "</table>",
    ].join("");

    const message = {
      from: config.mailFrom,
      to: config.mailTo,
      subject: `[TSM Nexus] New ${typeLabel.toLowerCase()}`,
      text,
      html,
    };
    if (typeof fields.email === "string" && EMAIL_PATTERN.test(fields.email)) {
      message.replyTo = fields.email;
    }

    try {
      if (!transporter) {
        transporterPromise ||= Promise.resolve(nodemailer.createTransport(transporterOptions));
        transporter = await transporterPromise;
      }
      await transporter.sendMail(message);
      return "sent";
    } catch (error) {
      logger.error(
        JSON.stringify({
          event: "submission_email_failed",
          submissionType: type,
          submissionId: id,
          errorCode: safeErrorCode(error),
        })
      );
      return "failed";
    }
  };
}

export { createEmailNotifier, escapeHtml, isSmtpConfigured, safeErrorCode };

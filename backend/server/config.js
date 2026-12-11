import path from "node:path";
import { fileURLToPath } from "node:url";

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseBoolean(value, fallback) {
  if (value === undefined || value === "") return fallback;
  return String(value).toLowerCase() === "true";
}

function loadConfig(env = process.env) {
  const rawPort = Number(env.PORT || 4000);
  if (!Number.isInteger(rawPort) || rawPort < 1 || rawPort > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }

  const resolveBackendPath = (value, fallback) => {
    const configuredPath = value || fallback;
    return path.isAbsolute(configuredPath)
      ? path.resolve(configuredPath)
      : path.resolve(backendRoot, configuredPath);
  };
  const databasePath = resolveBackendPath(env.DATABASE_PATH, "./data/submissions.sqlite");
  const guidePdfPath = resolveBackendPath(env.GUIDE_PDF_PATH, "./data/field-guide.pdf");
  const frontendBuildPath = resolveBackendPath(env.FRONTEND_BUILD_PATH, "../build");
  const defaultCorsOrigin = env.NODE_ENV === "production" ? "" : "http://localhost:3000";
  const corsOrigins = String(env.CORS_ORIGIN ?? defaultCorsOrigin)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    port: rawPort,
    nodeEnv: env.NODE_ENV || "development",
    databasePath,
    guidePdfPath,
    frontendBuildPath,
    corsOrigins,
    trustProxy: env.TRUST_PROXY === "true" ? 1 : false,
    smtpHost: env.SMTP_HOST || "smtp.hostinger.com",
    smtpPort: Number(env.SMTP_PORT || 465),
    smtpSecure: parseBoolean(env.SMTP_SECURE, true),
    smtpUser: env.SMTP_USER || "forms@tsmnexus.com",
    smtpPassword: env.SMTP_PASSWORD || "",
    mailFrom: env.MAIL_FROM || "forms@tsmnexus.com",
    mailTo: env.MAIL_TO || "monish@tsmnexus.com",
    adminPassword: env.ADMIN_PASSWORD || "",
    adminTokenSecret: env.ADMIN_TOKEN_SECRET || "",
  };
}
export { loadConfig };

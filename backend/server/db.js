import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const APPLICATION_FIELDS = [
  "name",
  "email",
  "phone",
  "company",
  "website",
  "role",
  "linkedin",
  "what_you_sell",
  "ideal_customer",
  "primary_offer",
  "website_contribution",
  "whats_wrong",
  "investigate_most",
  "primary_conversion",
  "avg_customer_value",
  "monthly_leads",
  "website_customers",
  "additional_context",
  "agree_honest",
  "agree_context",
  "agree_findings",
];

function createDatabase(databasePath) {
  if (databasePath !== ":memory:") {
    fs.mkdirSync(path.dirname(databasePath), { recursive: true, mode: 0o700 });
  }

  const db = new DatabaseSync(databasePath);
  if (databasePath !== ":memory:" && process.platform !== "win32") {
    fs.chmodSync(path.dirname(databasePath), 0o700);
    fs.chmodSync(databasePath, 0o600);
  }
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      company TEXT NOT NULL,
      website TEXT NOT NULL,
      role TEXT NOT NULL,
      linkedin TEXT NOT NULL DEFAULT '',
      what_you_sell TEXT NOT NULL,
      ideal_customer TEXT NOT NULL,
      primary_offer TEXT NOT NULL,
      website_contribution TEXT NOT NULL,
      whats_wrong TEXT NOT NULL,
      investigate_most TEXT NOT NULL,
      primary_conversion TEXT NOT NULL,
      avg_customer_value TEXT NOT NULL DEFAULT '',
      monthly_leads TEXT NOT NULL DEFAULT '',
      website_customers TEXT NOT NULL DEFAULT '',
      additional_context TEXT NOT NULL DEFAULT '',
      agree_honest INTEGER NOT NULL DEFAULT 0,
      agree_context INTEGER NOT NULL DEFAULT 0,
      agree_findings INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT NOT NULL DEFAULT '',
      submitted_at TEXT NOT NULL,
      email_admin_status TEXT NOT NULL DEFAULT 'not_configured'
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      company TEXT NOT NULL DEFAULT '',
      website TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      handled INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      email_admin_status TEXT NOT NULL DEFAULT 'not_configured'
    );

    CREATE TABLE IF NOT EXISTS guide_leads (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      email_admin_status TEXT NOT NULL DEFAULT 'not_configured'
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS applications_submitted_at_idx
      ON applications (submitted_at);
    CREATE INDEX IF NOT EXISTS applications_status_idx
      ON applications (status);
    CREATE INDEX IF NOT EXISTS enquiries_created_at_idx
      ON enquiries (created_at);
    CREATE INDEX IF NOT EXISTS guide_leads_created_at_idx
      ON guide_leads (created_at);
  `);

  return db;
}

function mapApplication(row) {
  if (!row) return null;
  return {
    ...row,
    agree_honest: Boolean(row.agree_honest),
    agree_context: Boolean(row.agree_context),
    agree_findings: Boolean(row.agree_findings),
    email_status: {
      admin: row.email_admin_status,
      applicant: "not_sent",
    },
  };
}

function mapEnquiry(row) {
  if (!row) return null;
  return { ...row, handled: Boolean(row.handled) };
}

export { APPLICATION_FIELDS, createDatabase, mapApplication, mapEnquiry };

import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { loadConfig } from "./config.js";
import { createDatabase } from "./db.js";
import { createEmailNotifier } from "./email.js";
import { createApp } from "./app.js";

const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(here, "../../.env") });
const config = loadConfig();
const db = createDatabase(config.databasePath);
const app = createApp({
  config,
  db,
  sendNotification: createEmailNotifier(config),
});

const server = app.listen(config.port, "0.0.0.0", () => {
  console.log(`TSM Nexus app listening on port ${config.port}.`);
});

function shutDown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on("SIGINT", shutDown);
process.on("SIGTERM", shutDown);

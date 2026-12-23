const fs = require("fs").promises;
const path = require("path");

const LOG_FILE = path.join(__dirname, "logs", "app.log");

async function areFolderLogs() {
  try {
    await fs.access(path.dirname(LOG_FILE));
  } catch {
    // ? recursive kegunaannya untuk menumpuk file
    await fs.mkdir(path.dirname(LOG_FILE), { recursive: true });
  }
}

async function log(level, message, context = {}) {
  await areFolderLogs();

  const timestamp = new Date().toISOString();
  const contextStr =
    Object.keys(context).length > 0 ? ` | ${JSON.stringify(context)}` : "";
  const logEntry = `[${timestamp}] ${level.toUpperCase()} - ${message} ${contextStr}`;

  try {
    await fs.appendFile(LOG_FILE, logEntry, "utf-8");
  } catch (error) {
    console.error(error);
  }
}

const logger = {
  info: (msg, ctx) => log("info", msg, ctx),
  warn: (msg, ctx) => log("warn", msg, ctx),
  error: (msg, ctx) => log("error", msg, ctx),
};

module.exports = logger;

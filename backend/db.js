// Lightweight JSON-file datastore.
// No native modules required, so it deploys anywhere Node runs (Render,
// Railway, Fly.io, a VM, etc.) with zero build-step friction.
// Swap this module out for Postgres/Mongo later without touching the routes,
// as long as the same function signatures are kept.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, "data", "events.json");

function ensureFile() {
  if (!fs.existsSync(DB_FILE)) {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify({ events: [] }, null, 2));
  }
}

export function readAll() {
  ensureFile();
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  try {
    return JSON.parse(raw).events || [];
  } catch {
    return [];
  }
}

export function writeAll(events) {
  ensureFile();
  fs.writeFileSync(DB_FILE, JSON.stringify({ events }, null, 2));
}

export function addEvent(event) {
  const events = readAll();
  events.push(event);
  writeAll(events);
  return event;
}

export function clearAll() {
  writeAll([]);
}

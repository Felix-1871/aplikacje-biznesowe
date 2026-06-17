import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(process.cwd(), "data", "linuxops.sqlite");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

declare global {
  // eslint-disable-next-line no-var
  var sqlite: Database.Database | undefined;
}

export const db = global.sqlite ?? new Database(dbPath);

if (process.env.NODE_ENV !== "production") {
  global.sqlite = db;
}

export function createSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK (role IN ('ADMIN', 'OPERATOR'))
    );

    CREATE TABLE IF NOT EXISTS servers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hostname TEXT NOT NULL UNIQUE,
      ipAddress TEXT NOT NULL,
      osVersion TEXT NOT NULL,
      environment TEXT NOT NULL CHECK (environment IN ('PRODUKCJA', 'TEST', 'DEV')),
      status TEXT NOT NULL CHECK (status IN ('ONLINE', 'OSTRZEZENIE', 'OFFLINE')),
      owner TEXT NOT NULL,
      cpuLoad INTEGER NOT NULL DEFAULT 0,
      memoryUsage INTEGER NOT NULL DEFAULT 0,
      notes TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS maintenance_tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serverId INTEGER NOT NULL,
      title TEXT NOT NULL,
      priority TEXT NOT NULL CHECK (priority IN ('NISKI', 'SREDNI', 'WYSOKI', 'KRYTYCZNY')),
      scheduledDate TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('PLANOWANE', 'W_TRAKCIE', 'ZAKONCZONE')),
      assignee TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      FOREIGN KEY (serverId) REFERENCES servers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS incidents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serverId INTEGER NOT NULL,
      severity TEXT NOT NULL CHECK (severity IN ('NISKI', 'SREDNI', 'WYSOKI', 'KRYTYCZNY')),
      status TEXT NOT NULL CHECK (status IN ('NOWY', 'ANALIZA', 'ROZWIAZANY')),
      summary TEXT NOT NULL,
      rootCause TEXT NOT NULL DEFAULT '',
      resolutionNotes TEXT NOT NULL DEFAULT '',
      createdAt TEXT NOT NULL,
      FOREIGN KEY (serverId) REFERENCES servers(id) ON DELETE CASCADE
    );
  `);
}

createSchema();

import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const reset = process.argv.includes("--reset");
const dataDir = path.join(process.cwd(), "data");
const dbFile = path.join(dataDir, "linuxops.sqlite");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (reset && fs.existsSync(dbFile)) {
  fs.unlinkSync(dbFile);
}

const db = new Database(dbFile);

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

const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get().count;
if (userCount === 0) {
  const insertUser = db.prepare("INSERT INTO users (name, email, role) VALUES (?, ?, ?)");
  insertUser.run("Anna Administrator", "admin@linuxops.local", "ADMIN");
  insertUser.run("Oskar Operator", "operator@linuxops.local", "OPERATOR");
}

const serverCount = db.prepare("SELECT COUNT(*) as count FROM servers").get().count;
if (serverCount === 0) {
  const insertServer = db.prepare(`
    INSERT INTO servers
    (hostname, ipAddress, osVersion, environment, status, owner, cpuLoad, memoryUsage, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertServer.run("prod-web-01", "10.0.10.21", "Ubuntu Server 24.04 LTS", "PRODUKCJA", "ONLINE", "E-commerce", 42, 63, "Serwer Nginx dla sklepu internetowego");
  insertServer.run("prod-db-01", "10.0.10.35", "Debian 12", "PRODUKCJA", "OSTRZEZENIE", "Finanse", 76, 81, "Wymaga okna serwisowego na aktualizację kernela");
  insertServer.run("test-api-01", "10.0.30.11", "Rocky Linux 9", "TEST", "ONLINE", "Zespół API", 28, 45, "Środowisko testów integracyjnych");
  insertServer.run("dev-tools-01", "10.0.40.8", "Ubuntu Server 22.04 LTS", "DEV", "OFFLINE", "DevOps", 0, 0, "Wyłączony po migracji narzędzi CI");
}

const taskCount = db.prepare("SELECT COUNT(*) as count FROM maintenance_tasks").get().count;
if (taskCount === 0) {
  const insertTask = db.prepare(`
    INSERT INTO maintenance_tasks
    (serverId, title, priority, scheduledDate, status, assignee, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insertTask.run(2, "Aktualizacja kernela", "WYSOKI", "2026-06-21", "PLANOWANE", "Oskar Operator", "Wykonać snapshot przed restartem");
  insertTask.run(1, "Przegląd certyfikatów TLS", "SREDNI", "2026-06-19", "W_TRAKCIE", "Anna Administrator", "Sprawdzić termin ważności domen produkcyjnych");
  insertTask.run(3, "Czyszczenie logów testowych", "NISKI", "2026-06-24", "PLANOWANE", "Oskar Operator", "Utrzymać 30 dni historii");
}

const incidentCount = db.prepare("SELECT COUNT(*) as count FROM incidents").get().count;
if (incidentCount === 0) {
  const insertIncident = db.prepare(`
    INSERT INTO incidents
    (serverId, severity, status, summary, rootCause, resolutionNotes, createdAt)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insertIncident.run(2, "WYSOKI", "ANALIZA", "Wysokie zużycie pamięci na bazie danych", "Podejrzenie ciężkich raportów okresowych", "Monitorować i przygotować indeksy", "2026-06-17");
  insertIncident.run(4, "SREDNI", "ROZWIAZANY", "Serwer narzędzi developerskich niedostępny", "Planowane wyłączenie po migracji", "Zaktualizowano status i dokumentację", "2026-06-16");
}

db.close();
console.log("Baza SQLite została przygotowana.");

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const serverStats = db
    .prepare(
      `SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'ONLINE' THEN 1 ELSE 0 END) as online,
        SUM(CASE WHEN status = 'OSTRZEZENIE' THEN 1 ELSE 0 END) as warnings,
        SUM(CASE WHEN status = 'OFFLINE' THEN 1 ELSE 0 END) as offline,
        ROUND(AVG(cpuLoad), 0) as avgCpu,
        ROUND(AVG(memoryUsage), 0) as avgMemory
      FROM servers`,
    )
    .get();

  const openIncidents = db
    .prepare("SELECT COUNT(*) as count FROM incidents WHERE status != 'ROZWIAZANY'")
    .get();

  const plannedTasks = db
    .prepare("SELECT COUNT(*) as count FROM maintenance_tasks WHERE status != 'ZAKONCZONE'")
    .get();

  const criticalIncidents = db
    .prepare("SELECT * FROM incidents WHERE severity IN ('WYSOKI', 'KRYTYCZNY') ORDER BY createdAt DESC LIMIT 5")
    .all();

  return NextResponse.json({
    serverStats,
    openIncidents,
    plannedTasks,
    criticalIncidents,
  });
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { parseBodyError } from "@/lib/api";
import { taskSchema } from "@/lib/validation";

export async function GET() {
  const tasks = db
    .prepare(
      `SELECT maintenance_tasks.*, servers.hostname as serverHostname
      FROM maintenance_tasks
      JOIN servers ON servers.id = maintenance_tasks.serverId
      ORDER BY scheduledDate ASC`,
    )
    .all();

  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  try {
    const payload = taskSchema.parse(await request.json());
    const result = db
      .prepare(
        `INSERT INTO maintenance_tasks
        (serverId, title, priority, scheduledDate, status, assignee, notes)
        VALUES (@serverId, @title, @priority, @scheduledDate, @status, @assignee, @notes)`,
      )
      .run(payload);

    return NextResponse.json({ id: result.lastInsertRowid, ...payload }, { status: 201 });
  } catch (error) {
    return parseBodyError(error);
  }
}

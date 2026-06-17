import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonError, parseBodyError, requireAdmin } from "@/lib/api";
import { taskSchema } from "@/lib/validation";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const payload = taskSchema.parse(await request.json());
    const result = db
      .prepare(
        `UPDATE maintenance_tasks SET
        serverId = @serverId,
        title = @title,
        priority = @priority,
        scheduledDate = @scheduledDate,
        status = @status,
        assignee = @assignee,
        notes = @notes
        WHERE id = @id`,
      )
      .run({ id, ...payload });

    if (result.changes === 0) {
      return jsonError("Nie znaleziono zadania", 404);
    }

    return NextResponse.json({ id: Number(id), ...payload });
  } catch (error) {
    return parseBodyError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const adminError = requireAdmin(request);
  if (adminError) return adminError;

  const { id } = await params;
  const result = db.prepare("DELETE FROM maintenance_tasks WHERE id = ?").run(id);

  if (result.changes === 0) {
    return jsonError("Nie znaleziono zadania", 404);
  }

  return NextResponse.json({ ok: true });
}

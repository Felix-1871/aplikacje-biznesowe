import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonError, parseBodyError, requireAdmin } from "@/lib/api";
import { incidentSchema } from "@/lib/validation";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const payload = incidentSchema.parse(await request.json());
    const result = db
      .prepare(
        `UPDATE incidents SET
        serverId = @serverId,
        severity = @severity,
        status = @status,
        summary = @summary,
        rootCause = @rootCause,
        resolutionNotes = @resolutionNotes
        WHERE id = @id`,
      )
      .run({ id, ...payload });

    if (result.changes === 0) {
      return jsonError("Nie znaleziono incydentu", 404);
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
  const result = db.prepare("DELETE FROM incidents WHERE id = ?").run(id);

  if (result.changes === 0) {
    return jsonError("Nie znaleziono incydentu", 404);
  }

  return NextResponse.json({ ok: true });
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { parseBodyError } from "@/lib/api";
import { incidentSchema } from "@/lib/validation";

export async function GET() {
  const incidents = db
    .prepare(
      `SELECT incidents.*, servers.hostname as serverHostname
      FROM incidents
      JOIN servers ON servers.id = incidents.serverId
      ORDER BY createdAt DESC`,
    )
    .all();

  return NextResponse.json(incidents);
}

export async function POST(request: NextRequest) {
  try {
    const payload = incidentSchema.parse(await request.json());
    const result = db
      .prepare(
        `INSERT INTO incidents
        (serverId, severity, status, summary, rootCause, resolutionNotes, createdAt)
        VALUES (@serverId, @severity, @status, @summary, @rootCause, @resolutionNotes, @createdAt)`,
      )
      .run({ ...payload, createdAt: new Date().toISOString().slice(0, 10) });

    return NextResponse.json({ id: result.lastInsertRowid, ...payload }, { status: 201 });
  } catch (error) {
    return parseBodyError(error);
  }
}

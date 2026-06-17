import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonError, parseBodyError } from "@/lib/api";
import { serverSchema } from "@/lib/validation";

export async function GET() {
  const servers = db.prepare("SELECT * FROM servers ORDER BY hostname").all();
  return NextResponse.json(servers);
}

export async function POST(request: NextRequest) {
  try {
    const payload = serverSchema.parse(await request.json());
    const result = db
      .prepare(
        `INSERT INTO servers
        (hostname, ipAddress, osVersion, environment, status, owner, cpuLoad, memoryUsage, notes)
        VALUES (@hostname, @ipAddress, @osVersion, @environment, @status, @owner, @cpuLoad, @memoryUsage, @notes)`,
      )
      .run(payload);

    return NextResponse.json({ id: result.lastInsertRowid, ...payload }, { status: 201 });
  } catch (error) {
    if (String(error).includes("UNIQUE")) {
      return jsonError("Serwer o tej nazwie już istnieje", 409);
    }

    return parseBodyError(error);
  }
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { parseBodyError, requireAdmin } from "@/lib/api";
import { userSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const adminError = requireAdmin(request);
  if (adminError) return adminError;

  const users = db.prepare("SELECT * FROM users ORDER BY role, name").all();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const adminError = requireAdmin(request);
  if (adminError) return adminError;

  try {
    const payload = userSchema.parse(await request.json());
    const result = db
      .prepare("INSERT INTO users (name, email, role) VALUES (@name, @email, @role)")
      .run(payload);

    return NextResponse.json({ id: result.lastInsertRowid, ...payload }, { status: 201 });
  } catch (error) {
    return parseBodyError(error);
  }
}

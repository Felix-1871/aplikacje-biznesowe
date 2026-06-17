import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import type { Role } from "./types";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function parseBodyError(error: unknown) {
  if (error instanceof ZodError) {
    return jsonError(error.issues.map((issue) => issue.message).join(", "), 422);
  }

  return jsonError("Nie udało się przetworzyć żądania", 500);
}

export function getRole(request: NextRequest): Role {
  return request.headers.get("x-demo-role") === "ADMIN" ? "ADMIN" : "OPERATOR";
}

export function requireAdmin(request: NextRequest) {
  if (getRole(request) !== "ADMIN") {
    return jsonError("Tylko administrator może wykonać tę operację", 403);
  }

  return null;
}

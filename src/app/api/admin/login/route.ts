import { NextResponse } from "next/server";
import {
  setAdminSession,
  verifyAdminEmail,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!verifyAdminEmail(email) || !verifyPassword(password)) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  await setAdminSession();
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  clearOtpPendingCookie,
  getOtpPendingCookie,
  setAdminSession,
  verifyOtpHash,
  verifyOtpToken,
} from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const code = String(body.code || "").trim();
  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: "Enter the 6-digit code" }, { status: 400 });
  }

  const token = await getOtpPendingCookie();
  const payload = verifyOtpToken(token);
  if (!payload) {
    return NextResponse.json({ error: "OTP session expired. Please login again." }, { status: 401 });
  }

  const otp = await prisma.adminOtp.findUnique({ where: { id: payload.otpId } });
  if (!otp || otp.usedAt || otp.expiresAt < new Date()) {
    await clearOtpPendingCookie();
    return NextResponse.json({ error: "OTP expired. Please login again." }, { status: 401 });
  }

  const ok = verifyOtpHash(otp.email, code, otp.codeHash);
  if (!ok) {
    return NextResponse.json({ error: "Invalid OTP code" }, { status: 401 });
  }

  await prisma.adminOtp.update({ where: { id: otp.id }, data: { usedAt: new Date() } });
  await clearOtpPendingCookie();
  await setAdminSession();

  return NextResponse.json({ ok: true });
}

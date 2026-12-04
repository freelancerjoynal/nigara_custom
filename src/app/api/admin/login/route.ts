import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendAdminOtpEmail } from "@/lib/mail";
import {
  createOtpCode,
  createOtpToken,
  getAdminEmail,
  hashOtp,
  setOtpPendingCookie,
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

  const code = createOtpCode();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 10);
  const otp = await prisma.adminOtp.create({
    data: {
      email: getAdminEmail() || email,
      codeHash: hashOtp(email, code),
      expiresAt,
    },
  });

  try {
    await sendAdminOtpEmail(email, code);
  } catch (error) {
    console.error("OTP email failed", error);
    await prisma.adminOtp.delete({ where: { id: otp.id } }).catch(() => {});
    return NextResponse.json({ error: "Failed to send OTP email. Check mail settings." }, { status: 500 });
  }

  await setOtpPendingCookie(createOtpToken(otp.id));
  return NextResponse.json({ ok: true, otpRequired: true });
}

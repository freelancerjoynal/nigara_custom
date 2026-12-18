import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { sendContactReplyEmail } from "@/lib/mail";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (auth) return auth;

  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (!subject || !message) {
    return NextResponse.json({ error: "Subject and message are required" }, { status: 400 });
  }

  const contact = await prisma.contactSubmission.findUnique({ where: { id } });
  if (!contact) {
    return NextResponse.json({ error: "Contact submission not found" }, { status: 404 });
  }
  if (!contact.email || !contact.email.includes("@")) {
    return NextResponse.json({ error: "This submission has no valid email address" }, { status: 400 });
  }

  try {
    await sendContactReplyEmail(contact.email, subject, message);
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Failed to send reply" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendContactAutoReply, sendContactNotification } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const business = String(body.business || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();
    const locale = String(body.locale || "").trim() || null;

    if (!name || !business || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const submission = await prisma.contactSubmission.create({
      data: { name, business, email, phone: phone || null, message, locale },
    });

    try {
      await sendContactNotification({ name, business, email, phone, message });
    } catch (mailError) {
      console.error("Contact email failed", mailError);
    }

    try {
      await sendContactAutoReply({ name, business, email, phone, message });
    } catch (mailError) {
      console.error("Contact auto-reply failed", mailError);
    }

    return NextResponse.json({ ok: true, id: submission.id });
  } catch (error) {
    console.error("Contact submit failed", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}

import { Resend } from "resend";

type ContactMail = {
  name: string;
  business: string;
  email: string;
  phone?: string | null;
  message: string;
};

function getResend() {
  const apiKey = process.env.MAIL_API_KEY || process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

function getFrom() {
  return process.env.MAIL_FROM || "Niagara Custom <onboarding@resend.dev>";
}

export async function sendContactNotification(data: ContactMail) {
  const resend = getResend();
  const to = process.env.CONTACT_TO_EMAIL || "contact@niagaracustombd.com";

  if (!resend) {
    console.warn("MAIL_API_KEY is not configured; skipping contact email.");
    return { skipped: true as const };
  }

  const text = [
    "New contact inquiry from Niagara Custom website",
    "",
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    "",
    "Requirements:",
    data.message || "(none)",
  ].join("\n");

  const result = await resend.emails.send({
    from: getFrom(),
    to,
    replyTo: data.email,
    subject: `New inquiry from ${data.name} - ${data.business}`,
    text,
  });

  if (result.error) {
    throw new Error(result.error.message || "Failed to send email");
  }

  return { skipped: false as const };
}

export async function sendContactReplyEmail(to: string, subject: string, body: string) {
  const resend = getResend();
  if (!resend) {
    throw new Error("MAIL_API_KEY is not configured");
  }

  const result = await resend.emails.send({
    from: getFrom(),
    to,
    replyTo: getContactReplyTo(),
    subject,
    text: body,
  });

  if (result.error) {
    throw new Error(result.error.message || "Failed to send reply");
  }
}

function getContactReplyTo() {
  return process.env.MAIL_REPLY_TO || process.env.CONTACT_TO_EMAIL || "contact@niagaracustombd.com";
}

export async function sendAdminOtpEmail(email: string, code: string) {
  const resend = getResend();
  if (!resend) {
    console.warn("MAIL_API_KEY is not configured; cannot send OTP.");
    throw new Error("MAIL_API_KEY is not configured");
  }

  const result = await resend.emails.send({
    from: getFrom(),
    to: email,
    subject: "Your Niagara Custom admin login code",
    text: `Your admin login verification code is: ${code}\n\nThis code will expire in 10 minutes.`,
    html: `<p>Your admin login verification code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p><p>This code will expire in 10 minutes.</p>`,
  });

  if (result.error) {
    throw new Error(result.error.message || "Failed to send OTP email");
  }
}

import nodemailer from "nodemailer";

type ContactMail = {
  name: string;
  business: string;
  email: string;
  phone?: string | null;
  message: string;
};

function getTransport() {
  const host = process.env.MAIL_HOST;
  const port = Number(process.env.MAIL_PORT || 2525);
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    auth: { user, pass },
  });
}

export async function sendContactNotification(data: ContactMail) {
  const transport = getTransport();
  const to = process.env.CONTACT_TO_EMAIL || "contact@niagaracustombd.com";
  const from = process.env.MAIL_FROM || "Niagara Custom <no-reply@niagaracustombd.com>";

  if (!transport) {
    console.warn("Mail transport is not configured; skipping contact email.");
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

  await transport.sendMail({
    from,
    to,
    replyTo: data.email,
    subject: `New inquiry from ${data.name} - ${data.business}`,
    text,
  });

  return { skipped: false as const };
}

export async function sendAdminOtpEmail(email: string, code: string) {
  const transport = getTransport();
  const from = process.env.MAIL_FROM || "Niagara Custom <no-reply@niagaracustombd.com>";
  if (!transport) {
    console.warn("Mail transport is not configured; cannot send OTP.");
    throw new Error("Mail transport is not configured");
  }

  await transport.sendMail({
    from,
    to: email,
    subject: "Your Niagara Custom admin login code",
    text: `Your admin login verification code is: ${code}\n\nThis code will expire in 10 minutes.`,
    html: `<p>Your admin login verification code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p><p>This code will expire in 10 minutes.</p>`,
  });
}

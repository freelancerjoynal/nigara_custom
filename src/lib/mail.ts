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

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactAutoReply(data: ContactMail) {
  const resend = getResend();
  if (!resend) {
    console.warn("MAIL_API_KEY is not configured; skipping contact auto-reply.");
    return { skipped: true as const };
  }

  const name = escapeHtml(data.name || "there");
  const business = escapeHtml(data.business || "your business");
  const message = escapeHtml(data.message || "").replace(/\n/g, "<br />");
  const phone = escapeHtml(process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+8801740813738");
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.niagaracustombd.com").replace(/\/$/, "");
  const logoUrl = `${siteUrl}/pictures/logo-transparent.png`;

  const subject = "We received your message — Niagara Custom Water";
  const text = [
    `Hi ${data.name || "there"},`,
    "",
    "Thank you for contacting Niagara Custom Water.",
    "We have received your inquiry and our team will get back to you soon with a proper response.",
    "",
    `Business: ${data.business}`,
    data.message ? `Your message: ${data.message}` : "",
    "",
    "If you need urgent support, you can also reach us on WhatsApp: +8801740813738",
    "",
    "— Niagara Custom Water",
    "Your bottle. Your brand.",
  ].filter(Boolean).join("\n");

  const html = `
  <div style="margin:0;padding:0;background:#eef5fb;font-family:Arial,Helvetica,sans-serif;color:#102033;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef5fb;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #dbe8f5;box-shadow:0 10px 30px rgba(16,32,51,0.08);">
            <tr>
              <td style="background:linear-gradient(135deg,#071a33 0%,#0d3b66 55%,#145da0 100%);padding:32px 28px;text-align:center;">
                <img src="${logoUrl}" alt="Niagara Custom Water" width="72" style="display:block;margin:0 auto 14px auto;height:auto;" />
                <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f3d48a;font-weight:700;">Niagara Custom Water</div>
                <h1 style="margin:14px 0 8px 0;font-size:30px;line-height:1.2;color:#ffffff;font-weight:700;">Thank you for reaching out</h1>
                <p style="margin:0;font-size:15px;line-height:1.7;color:#d8e9f8;">Your bottle. Your brand.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 28px;">
                <p style="margin:0 0 16px 0;font-size:17px;line-height:1.7;color:#102033;">Hi <strong>${name}</strong>,</p>
                <p style="margin:0 0 16px 0;font-size:15px;line-height:1.8;color:#334a61;">
                  Thank you for contacting <strong>Niagara Custom Water</strong>. We’ve received your inquiry for <strong>${business}</strong>, and our team will get back to you soon with a proper response.
                </p>
                <p style="margin:0 0 22px 0;font-size:15px;line-height:1.8;color:#334a61;">
                  We appreciate your interest and will review your requirements carefully.
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px 0;background:#f7fbff;border:1px solid #dbe8f5;border-radius:14px;">
                  <tr>
                    <td style="padding:18px 18px 8px 18px;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#0d6e8a;font-weight:700;">Your message</td>
                  </tr>
                  <tr>
                    <td style="padding:0 18px 18px 18px;font-size:14px;line-height:1.8;color:#425a70;">
                      ${message || "Thank you for your inquiry. Our team will follow up with you shortly."}
                    </td>
                  </tr>
                </table>

                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px 0;">
                  <tr>
                    <td style="background:#0d6e8a;border-radius:10px;">
                      <a href="${siteUrl}/contact" style="display:inline-block;padding:14px 22px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Visit Niagara Custom Water</a>
                    </td>
                  </tr>
                </table>

                <p style="margin:0;font-size:14px;line-height:1.8;color:#51657a;">
                  Need urgent help? Call/WhatsApp: <a href="https://wa.me/8801740813738" style="color:#0d6e8a;text-decoration:none;font-weight:700;">${phone}</a>
                </p>
              </td>
            </tr>
            <tr>
              <td style="background:#f7fbff;border-top:1px solid #e3edf7;padding:22px 28px;text-align:center;">
                <p style="margin:0 0 6px 0;font-size:13px;color:#5d7186;">Niagara Custom Water</p>
                <p style="margin:0;font-size:12px;line-height:1.7;color:#7a8b9b;">Bangla Motor, Kazi Nazrul Islam Avenue, Dhaka, Bangladesh<br />
                <a href="mailto:contact@niagaracustombd.com" style="color:#0d6e8a;text-decoration:none;">contact@niagaracustombd.com</a></p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </div>`;

  const result = await resend.emails.send({
    from: getFrom(),
    to: data.email,
    replyTo: getContactReplyTo(),
    subject,
    text,
    html,
  });

  if (result.error) {
    throw new Error(result.error.message || "Failed to send auto-reply");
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

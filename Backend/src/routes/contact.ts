import { Router } from "express";
import { emailLayout, sendMail } from "../lib/mail.js";

export const contactRouter = Router();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validSubjects = [
  "General Inquiry",
  "Partnership",
  "Academy",
  "Research Collaboration",
  "Careers",
] as const;

const inbox = () =>
  process.env.CONTACT_INBOX?.trim() || "gethelp.seedqura@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

contactRouter.post("/", async (req, res) => {
  const { name, email, subject, message } = req.body ?? {};
  const fields: string[] = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    fields.push("name");
  }
  if (!email || typeof email !== "string" || !emailRegex.test(email)) {
    fields.push("email");
  }
  if (
    !subject ||
    typeof subject !== "string" ||
    !(validSubjects as readonly string[]).includes(subject)
  ) {
    fields.push("subject");
  }
  if (!message || typeof message !== "string" || message.trim().length < 10) {
    fields.push("message");
  }

  if (fields.length > 0) {
    return res.status(400).json({
      ok: false,
      error: "Validation failed",
      fields,
    });
  }

  const safeName = String(name).trim();
  const safeEmail = String(email).trim().toLowerCase();
  const safeSubject = String(subject);
  const safeMessage = String(message).trim();

  const text = [
    `From: ${safeName} <${safeEmail}>`,
    `Subject: ${safeSubject}`,
    "",
    safeMessage,
  ].join("\n");

  const html = emailLayout({
    eyebrow: "Website contact",
    title: safeSubject,
    preheader: `${safeName}: ${safeMessage.slice(0, 80)}`,
    bodyHtml: `
      <p style="margin:0 0 16px;font-size:15px;line-height:1.55;color:#1c1714;">
        <strong>${escapeHtml(safeName)}</strong>
        &lt;<a href="mailto:${escapeHtml(safeEmail)}" style="color:#1a7a55;">${escapeHtml(safeEmail)}</a>&gt;
      </p>
      <p style="margin:0;padding:16px 18px;background:#f4f2ef;border-radius:10px;font-size:15px;line-height:1.6;color:#1c1714;white-space:pre-wrap;">${escapeHtml(safeMessage)}</p>
    `,
  });

  const result = await sendMail({
    to: inbox(),
    subject: `[Contact] ${safeSubject} — ${safeName}`,
    html,
    text,
    replyTo: safeEmail,
  });

  if (!result.ok) {
    console.error("[contact] mail failed", result.error);
    return res.status(502).json({
      ok: false,
      error: "Unable to send message. Please try again or email us directly.",
    });
  }

  console.log("[contact]", {
    name: safeName,
    email: safeEmail,
    subject: safeSubject,
    skipped: "skipped" in result ? result.skipped : false,
  });

  return res.status(200).json({ ok: true, message: "Message received" });
});

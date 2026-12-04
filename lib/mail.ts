import { Resend } from "resend";

type Attachment = { filename: string; content: Buffer };

type Mail = {
  subject: string;
  replyTo: string;
  rows: [string, string][];
  body?: { label: string; text: string };
  attachments?: Attachment[];
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function renderHtml({ subject, rows, body }: Mail) {
  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e3e0d8;color:#5b6670;width:180px;vertical-align:top">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e3e0d8;color:#262938">${escapeHtml(value || "—")}</td>
        </tr>`,
    )
    .join("");

  const bodyBlock = body
    ? `<h3 style="margin:24px 0 8px;font-size:14px;color:#262938">${escapeHtml(body.label)}</h3>
       <p style="margin:0;white-space:pre-wrap;line-height:1.6;color:#262938">${escapeHtml(body.text)}</p>`
    : "";

  return `<!doctype html>
<html lang="tr"><body style="margin:0;padding:24px;background:#f3f1ec;font-family:Arial,Helvetica,sans-serif;font-size:14px">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border-top:4px solid #e3840a;padding:24px">
    <h2 style="margin:0 0 16px;font-size:18px;color:#262938">${escapeHtml(subject)}</h2>
    <table style="border-collapse:collapse;width:100%">${tableRows}</table>
    ${bodyBlock}
  </div>
</body></html>`;
}

function renderText({ rows, body }: Mail) {
  const lines = rows.map(([label, value]) => `${label}: ${value || "—"}`);
  if (body) lines.push("", `${body.label}:`, body.text);
  return lines.join("\n");
}

export class MailConfigError extends Error {}

export async function sendInternalMail(mail: Mail) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "info@nasvel.com";
  const bcc = process.env.CONTACT_BCC_EMAIL
    ?.split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  if (!apiKey || !from) {
    throw new MailConfigError("RESEND_API_KEY veya CONTACT_FROM_EMAIL tanımlı değil.");
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    bcc: bcc && bcc.length > 0 ? bcc : undefined,
    replyTo: mail.replyTo,
    subject: mail.subject,
    html: renderHtml(mail),
    text: renderText(mail),
    attachments: mail.attachments,
  });

  if (error) {
    throw new Error(`Resend: ${error.name} ${error.message}`);
  }
}

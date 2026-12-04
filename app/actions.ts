"use server";

import { headers } from "next/headers";
import {
  firstErrors,
  messageSchema,
  quoteSchema,
  readFormData,
  type FormResult,
} from "@/lib/forms";
import { quoteServiceOptions, quoteTimelineOptions } from "@/lib/content";
import { MailConfigError, sendInternalMail } from "@/lib/mail";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
const attempts = new Map<string, number[]>();

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function looksAutomated(formData: FormData) {
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("startedAt") ?? 0);
  return honeypot !== "" || !startedAt || Date.now() - startedAt < MIN_FILL_MS;
}

function makeReference() {
  const d = new Date();
  const stamp = [d.getFullYear() % 100, d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("");
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `NSV-${stamp}-${suffix}`;
}

const GENERIC_ERROR =
  "Form şu anda gönderilemedi. Lütfen birkaç dakika sonra tekrar deneyin ya da info@nasvel.com adresine yazın.";

async function guard(formData: FormData): Promise<FormResult | null> {
  if (isRateLimited(await clientIp())) {
    return {
      status: "error",
      message: "Kısa sürede çok fazla gönderim yapıldı. Lütfen biraz sonra tekrar deneyin.",
    };
  }
  if (looksAutomated(formData)) {
    return { status: "success", reference: makeReference() };
  }
  return null;
}

function failure(err: unknown): FormResult {
  if (err instanceof MailConfigError) {
    console.error("[form] e-posta yapılandırması eksik:", err.message);
  } else {
    console.error("[form] gönderim hatası:", err);
  }
  return { status: "error", message: GENERIC_ERROR };
}

export async function submitQuote(formData: FormData): Promise<FormResult> {
  const blocked = await guard(formData);
  if (blocked) return blocked;

  const parsed = quoteSchema.safeParse(readFormData(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Bazı alanları kontrol etmeniz gerekiyor.",
      fieldErrors: firstErrors(parsed.error),
    };
  }

  const q = parsed.data;
  const reference = makeReference();
  const serviceLabels = q.services
    .map((v) => quoteServiceOptions.find((o) => o.value === v)?.label ?? v)
    .join(", ");
  const timelineLabel =
    quoteTimelineOptions.find((o) => o.value === q.timeline)?.label ?? "";

  try {
    const attachments = await Promise.all(
      q.attachments.map(async (file) => ({
        filename: "name" in file ? String(file.name) : "ek",
        content: Buffer.from(await file.arrayBuffer()),
      })),
    );

    await sendInternalMail({
      subject: `Teklif talebi ${reference} · ${q.company} · ${serviceLabels}`,
      replyTo: q.email,
      rows: [
        ["Referans", reference],
        ["Firma", q.company],
        ["Yetkili", q.name],
        ["E-posta", q.email],
        ["Telefon", q.phone],
        ["Hizmet", serviceLabels],
        ["Malzeme / alaşım", q.material],
        ["Numune adedi", q.quantity],
        ["Standart / şartname", q.standard],
        ["Termin", timelineLabel],
        ["Ek dosya", attachments.map((a) => a.filename).join(", ")],
      ],
      body: { label: "İş tanımı", text: q.description },
      attachments,
    });
  } catch (err) {
    return failure(err);
  }

  return { status: "success", reference };
}

export async function submitMessage(formData: FormData): Promise<FormResult> {
  const blocked = await guard(formData);
  if (blocked) return blocked;

  const parsed = messageSchema.safeParse(readFormData(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Bazı alanları kontrol etmeniz gerekiyor.",
      fieldErrors: firstErrors(parsed.error),
    };
  }

  const m = parsed.data;
  const reference = makeReference();

  try {
    await sendInternalMail({
      subject: `Web sitesi mesajı ${reference} · ${m.name}`,
      replyTo: m.email,
      rows: [
        ["Referans", reference],
        ["Ad soyad", m.name],
        ["E-posta", m.email],
        ["Firma", m.company],
      ],
      body: { label: "Mesaj", text: m.message },
    });
  } catch (err) {
    return failure(err);
  }

  return { status: "success", reference };
}

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Ad Soyad çok kısa.").max(120),
  email: z.string().trim().email("Geçerli bir e-posta adresi girin."),
  message: z.string().trim().min(10, "Mesaj çok kısa.").max(5000),
});

// Basit bellek içi hız sınırlama (aynı sunucu örneği içinde).
// Yüksek trafikli üretim ortamları için Upstash/Vercel KV gibi kalıcı bir
// çözüm tercih edin.
const submissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (submissions.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  timestamps.push(now);
  submissions.set(ip, timestamps);
  return timestamps.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Çok fazla istek gönderildi. Lütfen daha sonra tekrar deneyin." },
      { status: 429 }
    );
  }

  const json = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Geçersiz form verisi." },
      { status: 400 }
    );
  }

  const { name, email, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const contactTo = process.env.CONTACT_TO_EMAIL ?? "info@nasvel.com";
  const contactFrom = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !contactFrom) {
    console.error(
      "Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is not configured."
    );
    return NextResponse.json(
      { error: "E-posta servisi yapılandırılmamış. Lütfen daha sonra tekrar deneyin." },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: contactFrom,
      to: contactTo,
      replyTo: email,
      subject: `Web sitesi iletişim formu: ${name}`,
      text: `Ad Soyad: ${name}\nE-posta: ${email}\n\nMesaj:\n${message}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Mesaj gönderilirken bir hata oluştu." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Mesaj gönderilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}

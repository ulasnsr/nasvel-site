"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";
type FieldErrors = { name?: string; email?: string; message?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: { name: string; email: string; message: string }) {
  const errors: FieldErrors = {};
  if (data.name.trim().length < 2) {
    errors.name = "Adınızı girer misiniz.";
  }
  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = "Geçerli bir e-posta adresi girin.";
  }
  if (data.message.trim().length < 10) {
    errors.message = "Mesajınızı biraz daha detaylandırabilir misiniz.";
  }
  return errors;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    const errors = validate(data);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Mesaj gönderilemedi.");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Mesaj gönderilemedi."
      );
    }
  }

  return (
    <section className="bg-navy pt-32 pb-24 text-paper md:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            İletişim
          </h2>
          <p className="mt-4 max-w-xs leading-relaxed text-paper/60">
            İster mevcut bir malzemenin performansını doğrulamak, ister
            üretimde karşılaştığınız bir problemi çözmek, ister yeni bir
            ürün ya da malzeme geliştirmek isteyin — projenizin ihtiyacını
            anlamakla başlıyoruz.
          </p>
          <a
            href="mailto:info@nasvel.com"
            className="mt-6 inline-block text-sm text-amber underline underline-offset-4"
          >
            info@nasvel.com
          </a>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {status === "sent" ? (
            <div
              role="status"
              className="rounded-sm border border-line-dark bg-navy-2/50 p-6"
            >
              <p className="text-paper">Mesajınız iletildi.</p>
              <p className="mt-1 text-sm text-paper/60">
                En kısa sürede size dönüş yapacağız.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm text-paper/70"
                  >
                    Ad Soyad
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "name-error" : undefined
                    }
                    className="w-full border-b border-line-dark bg-transparent py-2 text-paper outline-none focus:border-amber"
                  />
                  {fieldErrors.name && (
                    <p id="name-error" className="mt-1 text-xs text-signal">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-paper/70"
                  >
                    E-posta
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "email-error" : undefined
                    }
                    className="w-full border-b border-line-dark bg-transparent py-2 text-paper outline-none focus:border-amber"
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className="mt-1 text-xs text-signal">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm text-paper/70"
                >
                  Mesaj
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "message-error" : undefined
                  }
                  className="w-full border-b border-line-dark bg-transparent py-2 text-paper outline-none focus:border-amber"
                />
                {fieldErrors.message && (
                  <p id="message-error" className="mt-1 text-xs text-signal">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-signal">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-sm bg-amber px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-paper disabled:opacity-60"
              >
                {status === "sending" ? "Gönderiliyor…" : "Mesajı Gönder"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

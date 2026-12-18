"use client";

import { useEffect, useRef } from "react";
import { submitMessage } from "@/app/actions";
import { messageSchema } from "@/lib/forms";
import { ConsentField, Honeypot, InputField, SubmitButton, TextareaField } from "./form-fields";
import { useValidatedForm } from "./use-validated-form";

export default function MessageForm() {
  const successRef = useRef<HTMLDivElement>(null);
  const { pending, errors, result, onSubmit, fieldEvents, reset } = useValidatedForm({
    schema: messageSchema,
    action: submitMessage,
  });

  useEffect(() => {
    if (result.status === "success") successRef.current?.focus();
  }, [result.status]);

  if (result.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="border-t-4 border-accent bg-white p-8 outline-none">
        <h2 className="text-2xl font-semibold">Mesajınız iletildi.</h2>
        <p className="mt-3 text-steel">
          Referans: <span className="font-mono text-ink">{result.reference}</span>. En kısa
          sürede e-posta ile dönüş yapacağız.
        </p>
        <button type="button" onClick={reset} className="link-underline mt-6 font-medium text-accent-ink">
          Yeni mesaj yaz
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} {...fieldEvents} className="relative space-y-6">
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <InputField name="name" label="Ad soyad" required autoComplete="name" error={errors.name} />
        <InputField name="company" label="Firma" autoComplete="organization" error={errors.company} />
        <InputField
          name="email"
          label="E-posta"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          error={errors.email}
          wrapperClassName="sm:col-span-2"
        />
        <TextareaField
          name="message"
          label="Mesajınız"
          required
          rows={6}
          error={errors.message}
          wrapperClassName="sm:col-span-2"
        />
      </div>
      <ConsentField error={errors.consent} />
      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p role="alert" className="text-sm font-medium text-alert empty:hidden">
          {result.status === "error" ? result.message : ""}
        </p>
        <div className="sm:ml-auto">
          <SubmitButton pending={pending}>Gönder</SubmitButton>
        </div>
      </div>
    </form>
  );
}

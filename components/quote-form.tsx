"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { submitQuote } from "@/app/actions";
import { quoteServiceOptions, quoteTimelineOptions } from "@/lib/content";
import {
  ATTACHMENT_EXTENSIONS,
  ATTACHMENT_MAX_BYTES,
  ATTACHMENT_MAX_FILES,
  quoteSchema,
} from "@/lib/forms";
import { quoteResponsePhrase } from "@/lib/site";
import { ConsentField, Honeypot, InputField, SubmitButton, TextareaField } from "./form-fields";
import { useValidatedForm } from "./use-validated-form";

const accept = ATTACHMENT_EXTENSIONS.map((ext) => `.${ext}`).join(",");

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

function Legend({ step, children }: { step: string; children: string }) {
  return (
    <legend className="mb-6 flex w-full items-center gap-3 border-b border-ink pb-3">
      <span className="kicker text-accent-ink">{step}</span>
      <span className="font-display text-xl font-semibold">{children}</span>
    </legend>
  );
}

export default function QuoteForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [dirty, setDirty] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const { pending, errors, result, onSubmit, fieldEvents, reset } = useValidatedForm({
    schema: quoteSchema,
    action: submitQuote,
    prepare: (formData) => {
      formData.delete("attachments");
      files.forEach((file) => formData.append("attachments", file));
    },
    onSuccess: () => {
      setFiles([]);
      setDirty(false);
    },
  });

  useEffect(() => {
    if (result.status === "success") successRef.current?.focus();
  }, [result.status]);

  // Yarım kalmış talep: sekme kapatılırken ya da sayfadan çıkılırken tarayıcı uyarır
  const unsaved = (dirty || files.length > 0) && result.status !== "success";
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((current) => {
      const merged = [...current];
      for (const file of Array.from(list)) {
        if (!merged.some((f) => f.name === file.name && f.size === file.size)) merged.push(file);
      }
      return merged;
    });
    if (fileInput.current) fileInput.current.value = "";
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  }

  if (result.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-t-4 border-accent bg-white p-8 outline-none md:p-10"
      >
        <p className="kicker text-steel">Talebiniz alındı</p>
        <h2 className="mt-3 text-h2 font-semibold">Teşekkürler, talebiniz bize ulaştı.</h2>
        <p className="mt-4 max-w-lg text-steel">
          Referans numaranız{" "}
          <strong className="font-mono text-ink">{result.reference}</strong>. Talebinizi
          inceleyip {quoteResponsePhrase}hesap ve doğrulama planı ve fiyatla size e-posta ile dönüyoruz.
          Numune gönderirken paketin üzerine bu numarayı yazmanız yeterli.
        </p>
        <button
          type="button"
          onClick={reset}
          className="link-underline mt-8 font-medium text-accent-ink"
        >
          Yeni bir talep gönder
        </button>
      </div>
    );
  }

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      {...fieldEvents}
      onInput={() => setDirty(true)}
      aria-describedby="teklif-form-durum"
      className="relative space-y-14"
    >
      <Honeypot />

      <fieldset>
        <Legend step="1/3">Firma ve iletişim</Legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <InputField
            name="company"
            label="Firma adı"
            required
            autoComplete="organization"
            error={errors.company}
            wrapperClassName="sm:col-span-2"
          />
          <InputField name="name" label="Ad soyad" required autoComplete="name" error={errors.name} />
          <InputField
            name="phone"
            label="Telefon"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="0 5xx xxx xx xx"
            error={errors.phone}
          />
          <InputField
            name="email"
            label="Kurumsal e-posta"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            error={errors.email}
            wrapperClassName="sm:col-span-2"
          />
        </div>
      </fieldset>

      <fieldset>
        <Legend step="2/3">İş tanımı</Legend>

        <fieldset aria-describedby={errors.services ? "alan-services-hata" : undefined}>
          <legend className="mb-3 text-[0.95rem] font-medium">
            Hangi konuda destek istiyorsunuz?
            <span className="text-accent-ink" aria-hidden="true"> *</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {quoteServiceOptions.map((option, index) => (
              <label
                key={option.value}
                className="cursor-pointer border border-line bg-white px-4 py-2.5 text-[0.95rem] transition-colors select-none hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
              >
                <input
                  type="checkbox"
                  name="services"
                  value={option.value}
                  aria-invalid={index === 0 && errors.services ? true : undefined}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </div>
          {errors.services && (
            <p id="alan-services-hata" className="mt-2 text-sm font-medium text-alert">
              {errors.services}
            </p>
          )}
        </fieldset>

        <div className="mt-8 grid gap-6 sm:grid-cols-6">
          <InputField
            name="material"
            label="Malzeme / alaşım"
            placeholder="ör. 42CrMo4, AISI 316L, Al 7075-T6…"
            error={errors.material}
            wrapperClassName="sm:col-span-4"
          />
          <InputField
            name="quantity"
            label="Numune adedi"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            error={errors.quantity}
            wrapperClassName="sm:col-span-2"
          />
          <InputField
            name="standard"
            label="Standart veya şartname"
            placeholder="ör. TS EN ISO 6892-1, müşteri şartnamesi…"
            hint="Bilmiyorsanız boş bırakın, birlikte belirleriz."
            error={errors.standard}
            wrapperClassName="sm:col-span-6"
          />
          <TextareaField
            name="description"
            label="Malzeme, süreç ve hedefiniz"
            required
            placeholder="Hangi malzeme ya da süreç, bugün nasıl yapılıyor, neyi iyileştirmek ya da öğrenmek istiyorsunuz…"
            error={errors.description}
            wrapperClassName="sm:col-span-6"
          />
        </div>

        <fieldset className="mt-8">
          <legend className="mb-3 flex items-baseline gap-3 text-[0.95rem] font-medium">
            Ne zaman sonuçlanması gerekiyor?
            <span className="font-mono text-[0.72rem] text-steel">isteğe bağlı</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {quoteTimelineOptions.map((option) => (
              <label
                key={option.value}
                className="cursor-pointer border border-line bg-white px-4 py-2.5 text-[0.95rem] transition-colors select-none hover:border-ink has-[:checked]:border-accent has-[:checked]:bg-accent/15 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
              >
                <input type="radio" name="timeline" value={option.value} className="sr-only" />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      </fieldset>

      <fieldset>
        <Legend step="3/3">Ekler ve onay</Legend>

        <label
          htmlFor="alan-attachments"
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center gap-2 border border-dashed px-6 py-8 text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
            dragging ? "border-accent bg-accent/10" : "border-ink/30 bg-white hover:border-ink"
          } ${errors.attachments ? "border-alert" : ""}`}
        >
          <span className="font-medium">
            Dosyaları sürükleyin ya da <span className="text-accent-ink underline underline-offset-4">bilgisayarınızdan seçin</span>
          </span>
          <span className="text-sm text-steel">
            Teknik resim, sertifika, ölçüm verisi · PDF, JPG, PNG, DWG, DXF, STEP, XLSX · en fazla{" "}
            {ATTACHMENT_MAX_FILES} dosya, toplam {ATTACHMENT_MAX_BYTES / (1024 * 1024)} MB
          </span>
          <input
            ref={fileInput}
            id="alan-attachments"
            type="file"
            name="attachments"
            multiple
            accept={accept}
            aria-describedby={errors.attachments ? "alan-attachments-hata" : undefined}
            aria-invalid={errors.attachments ? true : undefined}
            className="sr-only"
            onChange={(event) => addFiles(event.currentTarget.files)}
          />
        </label>

        {files.length > 0 && (
          <ul className="mt-3 divide-y divide-line border-y border-line" aria-label="Eklenen dosyalar">
            {files.map((file) => (
              <li key={`${file.name}-${file.size}`} className="flex items-center justify-between gap-4 py-2.5 text-[0.95rem]">
                <span className="min-w-0 truncate">{file.name}</span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="font-mono text-xs text-steel">{formatSize(file.size)}</span>
                  <button
                    type="button"
                    onClick={() => setFiles((current) => current.filter((f) => f !== file))}
                    className="text-sm font-medium text-alert hover:underline"
                    aria-label={`${file.name} dosyasını kaldır`}
                  >
                    Kaldır
                  </button>
                </span>
              </li>
            ))}
            <li className="py-2 text-right font-mono text-xs text-steel">Toplam {formatSize(totalSize)}</li>
          </ul>
        )}
        {errors.attachments && (
          <p id="alan-attachments-hata" className="mt-2 text-sm font-medium text-alert">
            {errors.attachments}
          </p>
        )}

        <div className="mt-8">
          <ConsentField error={errors.consent} />
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p id="teklif-form-durum" role="alert" className="text-sm font-medium text-alert empty:hidden">
          {result.status === "error" ? result.message : ""}
        </p>
        <div className="sm:ml-auto">
          <SubmitButton pending={pending}>Teklif talebini gönder</SubmitButton>
        </div>
      </div>
    </form>
  );
}

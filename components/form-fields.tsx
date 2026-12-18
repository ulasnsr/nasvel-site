import Link from "next/link";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { ArrowIcon } from "@/components/ui";

const controlBase =
  "block w-full border bg-white px-3.5 py-3 text-ink placeholder:text-steel/70 transition-[border-color,box-shadow] duration-150 outline-none focus:border-ink focus:shadow-[0_0_0_3px_rgba(255,138,61,0.35)] aria-[invalid=true]:border-alert";

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint && `${id}-ipucu`, error && `${id}-hata`].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function FieldShell({ id, label, required, hint, error, children, className = "" }: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-[0.95rem] font-medium">
        <span>
          {label}
          {required && (
            <span className="text-accent-ink" aria-hidden="true">
              {" "}*
            </span>
          )}
        </span>
        {!required && <span className="font-mono text-[0.72rem] text-steel">isteğe bağlı</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-ipucu`} className="mt-1.5 text-sm text-steel">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-hata`} className="mt-1.5 text-sm font-medium text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
};

export function InputField({ name, label, hint, error, required, wrapperClassName, className = "", ...rest }: InputFieldProps) {
  const id = `alan-${name}`;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <input
        id={id}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlBase} border-line ${className}`}
        {...rest}
      />
    </FieldShell>
  );
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
};

export function TextareaField({ name, label, hint, error, required, wrapperClassName, className = "", ...rest }: TextareaFieldProps) {
  const id = `alan-${name}`;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <textarea
        id={id}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlBase} min-h-40 resize-y border-line leading-relaxed ${className}`}
        {...rest}
      />
    </FieldShell>
  );
}

export function ConsentField({ error }: { error?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
        <input
          type="checkbox"
          name="consent"
          id="alan-consent"
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "alan-consent-hata" : undefined}
          className="mt-1 size-[1.1rem] shrink-0 accent-accent-ink"
        />
        <span>
          Kişisel verilerimin talebime dönüş yapılması amacıyla işlenmesine ilişkin{" "}
          <Link href="/kvkk" target="_blank" className="link-underline font-medium text-accent-ink">
            aydınlatma metnini
            <span className="sr-only"> (yeni sekmede açılır)</span>
          </Link>{" "}
          okudum.
        </span>
      </label>
      {error && (
        <p id="alan-consent-hata" className="mt-1.5 text-sm font-medium text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Web sitesi
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="group inline-flex items-center gap-3 rounded-[0.375rem] border border-ink/15 bg-accent px-6 py-3.5 font-semibold text-ink transition-[background-color,border-color,transform] duration-150 hover:border-cyan hover:bg-cyan active:translate-y-px disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="block size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
          Gönderiliyor…
        </>
      ) : (
        <>
          {children}
          <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
        </>
      )}
    </button>
  );
}

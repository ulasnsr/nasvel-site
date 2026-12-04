"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import type { z } from "zod";
import { firstErrors, readFormData, type FieldErrors, type FormResult } from "@/lib/forms";

type Options = {
  schema: z.ZodType;
  action: (formData: FormData) => Promise<FormResult>;
  prepare?: (formData: FormData) => void;
  onSuccess?: () => void;
};

function focusFirstInvalid(form: HTMLFormElement, errors: FieldErrors) {
  for (const element of Array.from(form.elements)) {
    const name = (element as HTMLInputElement).name;
    if (name && name in errors) {
      (element as HTMLElement).focus();
      return;
    }
  }
}

export function useValidatedForm({ schema, action, prepare, onSuccess }: Options) {
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<FormResult>({ status: "idle" });
  const startedAt = useRef(0);
  const attempted = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function collect(form: HTMLFormElement) {
    const formData = new FormData(form);
    prepare?.(formData);
    formData.set("startedAt", String(startedAt.current));
    return formData;
  }

  function validate(formData: FormData): FieldErrors {
    const parsed = schema.safeParse(readFormData(formData));
    return parsed.success ? {} : firstErrors(parsed.error);
  }

  function revalidateField(form: HTMLFormElement, name: string) {
    const all = validate(collect(form));
    if (attempted.current) {
      setErrors(all);
      return;
    }
    setErrors((current) => {
      const next = { ...current };
      if (all[name]) next[name] = all[name];
      else delete next[name];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = collect(form);
    const found = validate(formData);
    attempted.current = true;
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setResult({ status: "error", message: "Bazı alanları kontrol etmeniz gerekiyor." });
      focusFirstInvalid(form, found);
      return;
    }

    startTransition(async () => {
      let response: FormResult;
      try {
        response = await action(formData);
      } catch {
        response = {
          status: "error",
          message: "Bağlantı sırasında bir sorun oluştu. Lütfen tekrar deneyin.",
        };
      }
      setResult(response);
      if (response.status === "error" && response.fieldErrors) {
        setErrors(response.fieldErrors);
        focusFirstInvalid(form, response.fieldErrors);
      }
      if (response.status === "success") {
        form.reset();
        attempted.current = false;
        setErrors({});
        onSuccess?.();
      }
    });
  }

  const fieldEvents = {
    onBlur: (event: FormEvent<HTMLFormElement>) => {
      const target = event.target as HTMLInputElement;
      if (target.name && target.type !== "checkbox" && target.type !== "file") {
        revalidateField(event.currentTarget, target.name);
      }
    },
    onChange: (event: FormEvent<HTMLFormElement>) => {
      const target = event.target as HTMLInputElement;
      if (!target.name) return;
      if (attempted.current || errors[target.name]) {
        revalidateField(event.currentTarget, target.name);
      }
    },
  };

  function reset() {
    setResult({ status: "idle" });
    startedAt.current = Date.now();
  }

  return { pending, errors, result, onSubmit, fieldEvents, reset };
}

import { z } from "zod";
import { quoteServiceOptions, quoteTimelineOptions } from "./content";

export const ATTACHMENT_MAX_FILES = 3;
export const ATTACHMENT_MAX_BYTES = 10 * 1024 * 1024;
export const ATTACHMENT_EXTENSIONS = [
  "pdf",
  "jpg",
  "jpeg",
  "png",
  "dwg",
  "dxf",
  "step",
  "stp",
  "xlsx",
] as const;

const serviceValues = quoteServiceOptions.map((o) => o.value) as [
  string,
  ...string[],
];
const timelineValues = quoteTimelineOptions.map((o) => o.value) as [
  string,
  ...string[],
];

const phonePattern = /^\+?[0-9\s()-]{10,20}$/;

const requiredText = (min: number, max: number, tooShort: string) =>
  z.string().trim().min(min, tooShort).max(max, "Bu alan çok uzun.");

const optionalText = (max: number) =>
  z.string().trim().max(max, "Bu alan çok uzun.").optional().default("");

const attachments = z
  .array(z.instanceof(Blob))
  .transform((files) => files.filter((f) => f.size > 0))
  .pipe(
    z
      .array(z.instanceof(Blob))
      .max(ATTACHMENT_MAX_FILES, `En fazla ${ATTACHMENT_MAX_FILES} dosya ekleyebilirsiniz.`)
      .refine(
        (files) => files.reduce((sum, f) => sum + f.size, 0) <= ATTACHMENT_MAX_BYTES,
        "Dosyaların toplam boyutu 10 MB'ı geçmemeli.",
      )
      .refine(
        (files) =>
          files.every((f) => {
            const name = "name" in f ? String(f.name) : "";
            const ext = name.split(".").pop()?.toLowerCase() ?? "";
            return (ATTACHMENT_EXTENSIONS as readonly string[]).includes(ext);
          }),
        "Desteklenen dosya türleri: PDF, JPG, PNG, DWG, DXF, STEP, XLSX.",
      ),
  );

export const quoteSchema = z.object({
  company: requiredText(2, 160, "Firma adını yazın."),
  name: requiredText(3, 120, "Adınızı ve soyadınızı yazın."),
  email: z.email("Geçerli bir e-posta adresi yazın.").trim().max(160),
  phone: z
    .string()
    .trim()
    .regex(phonePattern, "Telefon numarasını alan koduyla birlikte yazın."),
  services: z
    .array(z.enum(serviceValues))
    .min(1, "En az bir hizmet seçin."),
  material: optionalText(160),
  quantity: z
    .string()
    .trim()
    .regex(/^\d{0,4}$/, "Numune adedini sayı olarak yazın.")
    .optional()
    .default(""),
  standard: optionalText(160),
  description: requiredText(
    20,
    4000,
    "Parçayı ve ihtiyacınızı birkaç cümleyle anlatın (en az 20 karakter).",
  ),
  timeline: z.enum(timelineValues).optional().or(z.literal("")).default(""),
  attachments,
  consent: z.literal("on", "Devam etmek için aydınlatma metnini onaylayın."),
});

export const messageSchema = z.object({
  name: requiredText(3, 120, "Adınızı ve soyadınızı yazın."),
  email: z.email("Geçerli bir e-posta adresi yazın.").trim().max(160),
  company: optionalText(160),
  message: requiredText(10, 4000, "Mesajınız en az 10 karakter olmalı."),
  consent: z.literal("on", "Devam etmek için aydınlatma metnini onaylayın."),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
export type FieldErrors = Record<string, string>;

export type FormResult =
  | { status: "idle" }
  | { status: "success"; reference: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors };

const multiFields = new Set(["services", "attachments"]);

export function readFormData(formData: FormData) {
  const data: Record<string, unknown> = {};
  for (const key of new Set(formData.keys())) {
    if (key.startsWith("$ACTION")) continue;
    data[key] = multiFields.has(key) ? formData.getAll(key) : formData.get(key);
  }
  if (!("services" in data)) data.services = [];
  if (!("attachments" in data)) data.attachments = [];
  return data;
}

export function firstErrors(error: z.ZodError): FieldErrors {
  const result: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in result)) result[key] = issue.message;
  }
  return result;
}

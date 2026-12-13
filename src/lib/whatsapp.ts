import { business } from "@/content/business";

const DIGITS = /^62\d{8,13}$/;

/** Bentuk URL wa.me dari nomor terkonfirmasi + pesan berkonteks. Null bila nomor tidak valid. */
export function waLink(message: string, number: string = business.whatsapp): string | null {
  if (!DIGITS.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message.trim())}`;
}

/** Isi placeholder {kunci} pada template pesan. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

/** Susun pesan form order: hanya baris yang terisi. */
export function buildOrderMessage(intro: string, rows: readonly (readonly [label: string, value: string])[], outro: string): string {
  const lines = rows.filter(([, value]) => value.trim() !== "").map(([label, value]) => `${label}: ${value.trim()}`);
  return [intro, "", ...lines, "", outro].join("\n");
}

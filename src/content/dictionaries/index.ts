import { en } from "./en";
import { id, type Dict } from "./id";

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

const dictionaries: Record<Locale, Dict> = { id, en };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

/** Format angka sesuai locale tanpa mengubah nilainya. */
export const formatNumber = (locale: Locale, value: number, options?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US", options).format(value);

export type { Dict };

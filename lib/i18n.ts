import nl from "@/messages/nl.json";
import en from "@/messages/en.json";

export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

/** Every translation key. Dutch is the reference file; scripts/check-i18n.mjs keeps English in sync. */
export type MessageKey = keyof typeof nl;
export type Dict = Record<string, string>;

const dicts: Record<Locale, Dict> = { nl, en };

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function getDict(locale: string): Dict {
  return dicts[isLocale(locale) ? locale : defaultLocale];
}

/** Translate a key, with {placeholders}. Falls back to Dutch, then to the key itself. */
export function makeT(dict: Dict) {
  return (key: MessageKey | (string & {}), vars?: Record<string, string | number>) => {
    let s = dict[key] ?? (nl as Dict)[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Site pages, in navigation order. "" is the home page. Add a page here and it appears in header and footer. */
export const pages = [
  { slug: "", key: "nav.home" },
  { slug: "how-it-works", key: "nav.how" },
  { slug: "about", key: "nav.about" },
  { slug: "faq", key: "nav.faq" },
  { slug: "contact", key: "nav.contact" },
] as const satisfies readonly { slug: string; key: MessageKey }[];

export function href(locale: Locale, slug = "", hash = "") {
  return `/${locale}/${slug ? slug + "/" : ""}${hash}`;
}

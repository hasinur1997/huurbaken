import type { Metadata } from "next";
import { getDict, makeT, locales } from "@/lib/i18n";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://huurbaken.example";

export function pageMeta(locale: string, titleKey: string, slug = ""): Metadata {
  const t = makeT(getDict(locale));
  const path = (l: string) => `/${l}/${slug ? slug + "/" : ""}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: t(titleKey),
    description: t("meta.desc"),
    alternates: {
      canonical: path(locale),
      languages: Object.fromEntries(locales.map((l) => [l, path(l)])),
    },
    openGraph: { title: t(titleKey), description: t("meta.desc"), siteName: "Huurbaken", locale: locale === "nl" ? "nl_NL" : "en_GB", type: "website" },
  };
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { pages, href, basePath, type Locale, type Dict, makeT } from "@/lib/i18n";

export default function Header({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  const pathname = usePathname() || `/${locale}/`;
  const [open, setOpen] = useState(false);
  // Current page slug, e.g. "/en/faq/" -> "faq"
  const slug = pathname.replace(/^\/(nl|en)\/?/, "").replace(/\/$/, "");

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    try { localStorage.setItem("hb-lang", locale); } catch {}
  }, [locale]);

  return (
    <header className="site-header">
      <a className="skip" href="#main">{t("nav.skip")}</a>
      <div className="wrap nav">
        <Link className="brand" href={href(locale)} aria-label="Huurbaken home">
          <img className="logo-light" src={`${basePath}/logo-white.svg`} alt="Huurbaken" width={159} height={39} />
          <img className="logo-dark" src={`${basePath}/logo.svg`} alt="" aria-hidden="true" width={159} height={39} />
        </Link>
        <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={t("nav.menu")} onClick={() => setOpen(!open)}>
          <span />
        </button>
        <ul className={`menu${open ? " open" : ""}`} id="menu">
          {pages.map((p) => (
            <li key={p.slug}>
              <Link href={href(locale, p.slug)} aria-current={p.slug === slug ? "page" : undefined}>{t(p.key)}</Link>
            </li>
          ))}
          <li className="menu-cta"><Link className="btn btn-primary" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link></li>
        </ul>
        <div className="lang" role="group" aria-label={t("nav.lang")}>
          {(["nl", "en"] as const).map((l) => (
            <Link key={l} href={href(l, slug)} lang={l} hrefLang={l} aria-current={l === locale ? "true" : undefined} className="lang-btn">
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <Link className="btn btn-primary nav-cta" href={href(locale, "contact", "#offer")}>{t("nav.cta")}</Link>
      </div>
    </header>
  );
}

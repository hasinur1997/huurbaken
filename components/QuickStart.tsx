"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { makeT, href, type Dict, type Locale } from "@/lib/i18n";
import { PROPERTY_TYPES, MAX_LENGTH } from "@/lib/leads/schema";
import { QUICK_START_EVENT, type QuickStartDetail } from "@/components/LeadForm";

/* Hero quick-start: property type + postcode, then hands over to the full lead form
   (same page when the form is present, otherwise the contact page with the values in the URL). */
export default function QuickStart({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  const router = useRouter();
  const [type, setType] = useState<string>(PROPERTY_TYPES[0].id);
  const [zip, setZip] = useState("");

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const detail: QuickStartDetail = { type, zip: zip.trim() };
    const target = document.getElementById("offer");
    if (target) {
      window.dispatchEvent(new CustomEvent<QuickStartDetail>(QUICK_START_EVENT, { detail }));
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`${href(locale, "contact")}?${new URLSearchParams({ type, zip: zip.trim() })}#offer`);
    }
  };

  return (
    <form className="quick" onSubmit={go} noValidate aria-label={t("quick.go")}>
      <div className="quick-head">
        <b>{t("quick.title")}</b>
        <ul className="chips-trust">
          <li>{t("hero.c1")}</li><li>{t("hero.c2")}</li><li>{t("hero.c3")}</li>
        </ul>
      </div>
      <div className="quick-row">
        <label className="qf"><span>{t("form.type")}</span>
          <select name="type" value={type} onChange={(e) => setType(e.target.value)}>
            {PROPERTY_TYPES.map((o) => <option key={o.id} value={o.id}>{t(o.label)}</option>)}
          </select>
        </label>
        <label className="qf"><span>{t("form.zip")}</span>
          <input name="zip" type="text" autoComplete="postal-code" maxLength={MAX_LENGTH.zip} placeholder={t("quick.zipph")} value={zip} onChange={(e) => setZip(e.target.value)} />
        </label>
        <button className="btn btn-primary" type="submit">
          <span>{t("quick.go")}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <p className="quick-note">{t("quick.note")}</p>
    </form>
  );
}

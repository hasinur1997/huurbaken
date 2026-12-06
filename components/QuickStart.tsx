"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { makeT, href, type Dict, type Locale } from "@/lib/i18n";

/* Hero quick-start: picks property type + postcode, then hands over to the full lead form. */
export default function QuickStart({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  const router = useRouter();
  const [type, setType] = useState("form.t1");
  const [zip, setZip] = useState("");

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const target = document.getElementById("offer");
    if (target) {
      window.dispatchEvent(new CustomEvent("hb:quick", { detail: { type, zip: zip.trim() } }));
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      const q = new URLSearchParams({ type, zip: zip.trim() });
      router.push(href(locale, "contact") + "?" + q.toString() + "#offer");
    }
  };

  return (
    <form className="quick" onSubmit={go} noValidate>
      <div className="quick-row">
        <label className="qf"><span>{t("form.type")}</span>
          <select name="type" value={type} onChange={(e) => setType(e.target.value)}>
            {["form.t1", "form.t2", "form.t3", "form.t4"].map((k) => <option key={k} value={k}>{t(k)}</option>)}
          </select>
        </label>
        <label className="qf"><span>{t("form.zip")}</span>
          <input name="zip" type="text" autoComplete="postal-code" placeholder={t("quick.zipph")} value={zip} onChange={(e) => setZip(e.target.value)} />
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

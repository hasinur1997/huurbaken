"use client";
import { useEffect, useRef, useState } from "react";
import { makeT, href, type Dict, type Locale } from "@/lib/i18n";
import Link from "next/link";

/* Optional backend: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) and leads are POSTed as JSON.
   Without it, the site runs in demo mode and keeps leads in the visitor's browser (localStorage "hb-leads"). */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

type Data = Record<string, string>;
type Errors = Record<string, string>;
const TYPES = ["form.t1", "form.t2", "form.t3", "form.t4"];
const ROLES = ["form.role1", "form.role2", "form.role3"];
const TIMES = ["form.b1", "form.b2", "form.b3"];

const STEP_FIELDS: string[][] = [
  ["propertyType", "street", "zip", "city", "units", "rented"],
  ["role", "timing"],
  ["name", "email", "phone", "consent"],
];

function validate(field: string, v: string): string | null {
  const s = (v || "").trim();
  switch (field) {
    case "consent": return s === "yes" ? null : "form.reqConsent";
    case "email": return !s ? "form.req" : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? null : "form.reqEmail";
    case "phone": return !s ? "form.req" : /^[+()\d\s-]{7,20}$/.test(s) ? null : "form.reqPhone";
    case "zip": return !s ? "form.req" : /^[0-9A-Za-z ]{4,8}$/.test(s) ? null : "form.reqZip";
    case "units": return +s >= 1 && +s <= 999 ? null : "form.reqUnits";
    default: return s ? null : "form.req";
  }
}

export default function LeadForm({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>({ units: "1" });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ name: string; ref: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Prefill from the quick-start box (?type=&zip= on the contact page, or an in-page event on home)
  useEffect(() => {
    const apply = (type?: string | null, zip?: string | null) => {
      setData((d) => ({ ...d, ...(type && TYPES.includes(type) ? { propertyType: type } : {}), ...(zip ? { zip: zip.slice(0, 10) } : {}) }));
    };
    const q = new URLSearchParams(window.location.search);
    if (q.get("type") || q.get("zip")) apply(q.get("type"), q.get("zip"));
    const onQuick = (e: Event) => {
      const d = (e as CustomEvent).detail || {};
      apply(d.type, d.zip);
      setTimeout(() => (formRef.current?.querySelector("#street") as HTMLInputElement | null)?.focus({ preventScroll: true }), 450);
    };
    window.addEventListener("hb:quick", onQuick);
    return () => window.removeEventListener("hb:quick", onQuick);
  }, []);

  const set = (k: string, v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => { const n = { ...e }; delete n[k]; return n; });
  };

  const checkStep = (n: number) => {
    const errs: Errors = {};
    for (const f of STEP_FIELDS[n - 1]) {
      const e = validate(f, data[f] || "");
      if (e) errs[f] = e;
    }
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
    }
    return !first;
  };

  const next = () => { if (checkStep(step)) { setStep(step + 1); formRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }); } };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) return next();
    if (!checkStep(3)) return;
    setSending(true);
    const reference = "HB-" + Date.now().toString(36).toUpperCase().slice(-6);
    const payload = { ...data, propertyType: t(data.propertyType || ""), role: t(data.role || ""), bestTime: data.bestTime ? t(data.bestTime) : "", lang: locale, reference, submittedAt: new Date().toISOString() };
    try {
      if (ENDPOINT) await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
      else await new Promise((r) => setTimeout(r, 500));
    } catch { /* keep the lead locally even if the network call fails */ }
    try {
      const list = JSON.parse(localStorage.getItem("hb-leads") || "[]");
      list.push(payload);
      localStorage.setItem("hb-leads", JSON.stringify(list));
    } catch {}
    setSending(false);
    setDone({ name: (data.name || "").trim().split(" ")[0], ref: reference });
  };

  const reset = () => { setData({ units: "1" }); setErrors({}); setStep(1); setDone(null); };

  const err = (k: string) => errors[k] ? <p className="err" role="alert" style={{ display: "block" }}>{t(errors[k])}</p> : null;
  const cls = (k: string) => `field${errors[k] ? " bad" : ""}`;
  const chips = (name: string, keys: string[]) => (
    <div className={`group${errors[name] ? " bad" : ""}`} role="radiogroup">
      <div className="chips">
        {keys.map((k) => (
          <label className="chip" key={k}>
            <input type="radio" name={name} value={k} checked={data[name] === k} onChange={() => set(name, k)} />
            <span>{t(k)}</span>
          </label>
        ))}
      </div>
      {err(name)}
    </div>
  );
  const consent = t("form.consent").split(/\[\[|\]\]/);

  return (
    <form ref={formRef} className={`lead-form${done ? " is-done" : ""}`} id="lead-form" noValidate onSubmit={submit}>
      <h3>{t("form.h")}</h3>
      <p className="step-label" aria-live="polite">{t("form.step", { n: step })}</p>
      <div className="progress" aria-hidden="true">{[1, 2, 3].map((i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>

      {!done && (
        <div className="steps">
          {step === 1 && (
            <fieldset className="fs on">
              <legend>{t("form.l1")}</legend>
              <div><span className="label">{t("form.type")}</span>{chips("propertyType", TYPES)}</div>
              <div className={cls("street")}><label htmlFor="street">{t("form.street")}</label><input id="street" name="street" autoComplete="street-address" value={data.street || ""} onChange={(e) => set("street", e.target.value)} />{err("street")}</div>
              <div className="row2">
                <div className={cls("zip")}><label htmlFor="zip">{t("form.zip")}</label><input id="zip" name="zip" autoComplete="postal-code" value={data.zip || ""} onChange={(e) => set("zip", e.target.value)} />{err("zip")}</div>
                <div className={cls("city")}><label htmlFor="city">{t("form.city")}</label><input id="city" name="city" autoComplete="address-level2" value={data.city || ""} onChange={(e) => set("city", e.target.value)} />{err("city")}</div>
              </div>
              <div className="row2">
                <div className={cls("units")}><label htmlFor="units">{t("form.units")}</label><input id="units" name="units" type="number" min={1} max={999} inputMode="numeric" value={data.units || ""} onChange={(e) => set("units", e.target.value)} />{err("units")}</div>
                <div className={cls("rented")}><label htmlFor="rented">{t("form.rented")}</label>
                  <select id="rented" name="rented" value={data.rented || ""} onChange={(e) => set("rented", e.target.value)}>
                    <option value="">{t("form.pick")}</option><option value="full">{t("form.r1")}</option><option value="partial">{t("form.r2")}</option><option value="vacant">{t("form.r3")}</option>
                  </select>{err("rented")}</div>
              </div>
            </fieldset>
          )}
          {step === 2 && (
            <fieldset className="fs on">
              <legend>{t("form.l2")}</legend>
              <div><span className="label">{t("form.role")}</span>{chips("role", ROLES)}</div>
              <div className={cls("timing")}><label htmlFor="timing">{t("form.when")}</label>
                <select id="timing" name="timing" value={data.timing || ""} onChange={(e) => set("timing", e.target.value)}>
                  <option value="">{t("form.pick")}</option><option value="asap">{t("form.w1")}</option><option value="3m">{t("form.w2")}</option><option value="6m">{t("form.w3")}</option><option value="exploring">{t("form.w4")}</option>
                </select>{err("timing")}</div>
              <div className="field"><label htmlFor="message">{t("form.msg")}</label><textarea id="message" name="message" placeholder={t("form.msgph")} value={data.message || ""} onChange={(e) => set("message", e.target.value)} /></div>
            </fieldset>
          )}
          {step === 3 && (
            <fieldset className="fs on">
              <legend>{t("form.l3")}</legend>
              <div className={cls("name")}><label htmlFor="name">{t("form.name")}</label><input id="name" name="name" autoComplete="name" value={data.name || ""} onChange={(e) => set("name", e.target.value)} />{err("name")}</div>
              <div className="row2">
                <div className={cls("email")}><label htmlFor="email">{t("form.email")}</label><input id="email" name="email" type="email" autoComplete="email" value={data.email || ""} onChange={(e) => set("email", e.target.value)} />{err("email")}</div>
                <div className={cls("phone")}><label htmlFor="phone">{t("form.phone")}</label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone || ""} onChange={(e) => set("phone", e.target.value)} />{err("phone")}</div>
              </div>
              <div><span className="label">{t("form.best")}</span>{chips("bestTime", TIMES)}</div>
              <div className={`group${errors.consent ? " bad" : ""}`}>
                <label className="consent">
                  <input type="checkbox" name="consent" checked={data.consent === "yes"} onChange={(e) => set("consent", e.target.checked ? "yes" : "")} />
                  <span>{consent[0]}<Link href={href(locale, "privacy")}>{consent[1]}</Link>{consent[2]}</span>
                </label>
                {err("consent")}
              </div>
            </fieldset>
          )}
          <div className="form-nav">
            {step > 1 && <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>{t("form.back")}</button>}
            {step < 3 && <button type="button" className="btn btn-primary" onClick={next}>{t("form.next")}</button>}
            {step === 3 && <button type="submit" className="btn btn-primary js-send" disabled={sending}>{sending ? t("form.sending") : t("form.send")}</button>}
          </div>
          <p className="note">{ENDPOINT ? "" : t("form.test")}</p>
        </div>
      )}

      {done && (
        <div className="done on" tabIndex={-1} aria-live="polite">
          <div className="tick"><svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          <h3 className="done-title">{t("form.doneT", { name: done.name })}</h3>
          <p>{t("form.done")}</p>
          <p>{t("form.ref")}: <span className="ref">{done.ref}</span></p>
          <button type="button" className="btn btn-ghost" onClick={reset}>{t("form.again")}</button>
        </div>
      )}
    </form>
  );
}

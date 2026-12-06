"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { makeT, href, type Dict, type Locale } from "@/lib/i18n";
import {
  PROPERTY_TYPES, RENTAL_STATUS, ROLES, TIMINGS, CALL_TIMES, MAX_LENGTH, STEPS,
  validateStep, isPropertyType, sanitize,
  type FieldId, type LeadData, type ErrorKey, type Option,
} from "@/lib/leads/schema";
import { createLeadSink, makeReference } from "@/lib/leads/sinks";

export const QUICK_START_EVENT = "hb:quick";
export type QuickStartDetail = { type?: string; zip?: string };

type Errors = Partial<Record<FieldId, ErrorKey>>;

/** Three-step lead form. Rules live in lib/leads/schema, delivery in lib/leads/sinks; this file is UI only. */
export default function LeadForm({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = makeT(dict);
  const uid = useId();
  const sink = useMemo(() => createLeadSink(), []);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<LeadData>({ units: "1" });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [done, setDone] = useState<{ name: string; ref: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const total = STEPS.length;

  // Prefill from the hero quick-start: ?type=&zip= on the contact page, or an in-page event on home.
  useEffect(() => {
    const prefill = ({ type, zip }: QuickStartDetail) =>
      setData((d) => ({
        ...d,
        ...(type && isPropertyType(type) ? { propertyType: type } : {}),
        ...(zip ? { zip: zip.trim().slice(0, MAX_LENGTH.zip) } : {}),
      }));
    const q = new URLSearchParams(window.location.search);
    if (q.has("type") || q.has("zip")) prefill({ type: q.get("type") ?? undefined, zip: q.get("zip") ?? undefined });

    const onQuick = (e: Event) => {
      prefill((e as CustomEvent<QuickStartDetail>).detail ?? {});
      setStep(1);
      window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>('[name="street"]')?.focus({ preventScroll: true }), 450);
    };
    window.addEventListener(QUICK_START_EVENT, onQuick);
    return () => window.removeEventListener(QUICK_START_EVENT, onQuick);
  }, []);

  useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

  const set = (k: FieldId, v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const n = { ...e };
      delete n[k];
      return n;
    });
  };

  const checkStep = (n: number) => {
    const errs = validateStep(n, data);
    setErrors(errs);
    const first = STEPS[n - 1].find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };

  const next = () => {
    if (!checkStep(step)) return;
    setStep(step + 1);
    formRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < total) return next();
    if (!checkStep(total) || sending) return;
    setSending(true);
    setSendFailed(false);
    const reference = makeReference();
    try {
      await sink.submit({ ...sanitize(data), reference, lang: locale, submittedAt: new Date().toISOString() });
      setDone({ name: (data.name || "").trim().split(/\s+/)[0], ref: reference });
    } catch {
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  const reset = () => { setData({ units: "1" }); setErrors({}); setStep(1); setDone(null); setSendFailed(false); };

  // ----- small render helpers (plain functions, so inputs keep focus between renders) -----
  const errId = (k: FieldId) => `${uid}-${k}-err`;
  const a11y = (k: FieldId) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? errId(k) : undefined });
  const err = (k: FieldId) => errors[k] ? <p id={errId(k)} className="err" role="alert" style={{ display: "block" }}>{t(errors[k]!)}</p> : null;
  const cls = (k: FieldId) => `field${errors[k] ? " bad" : ""}`;

  const input = (k: FieldId, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={cls(k)}>
      <label htmlFor={`${uid}-${k}`}>{t(label)}</label>
      <input id={`${uid}-${k}`} name={k} value={data[k] ?? ""} maxLength={MAX_LENGTH[k]} onChange={(e) => set(k, e.target.value)} {...a11y(k)} {...props} />
      {err(k)}
    </div>
  );

  const select = (k: FieldId, label: string, opts: readonly Option[]) => (
    <div className={cls(k)}>
      <label htmlFor={`${uid}-${k}`}>{t(label)}</label>
      <select id={`${uid}-${k}`} name={k} value={data[k] ?? ""} onChange={(e) => set(k, e.target.value)} {...a11y(k)}>
        <option value="">{t("form.pick")}</option>
        {opts.map((o) => <option key={o.id} value={o.id}>{t(o.label)}</option>)}
      </select>
      {err(k)}
    </div>
  );

  const chips = (k: FieldId, label: string, opts: readonly Option[]) => (
    <div className={`group${errors[k] ? " bad" : ""}`}>
      <span className="label" id={`${uid}-${k}-label`}>{t(label)}</span>
      <div className="chips" role="radiogroup" aria-labelledby={`${uid}-${k}-label`} {...a11y(k)}>
        {opts.map((o) => (
          <label className="chip" key={o.id}>
            <input type="radio" name={k} value={o.id} checked={data[k] === o.id} onChange={() => set(k, o.id)} />
            <span>{t(o.label)}</span>
          </label>
        ))}
      </div>
      {err(k)}
    </div>
  );

  const [before, linkText, after] = t("form.consent").split(/\[\[|\]\]/);

  return (
    <form ref={formRef} className={`lead-form${done ? " is-done" : ""}`} noValidate onSubmit={submit} aria-label={t("form.h")}>
      <h3>{t("form.h")}</h3>
      <p className="step-label" aria-live="polite">{t("form.step", { n: step })}</p>
      <div className="progress" aria-hidden="true">{STEPS.map((_, i) => <i key={i} className={i < step ? "on" : ""} />)}</div>

      {!done && (
        <div className="steps">
          {step === 1 && (
            <fieldset className="fs on">
              <legend>{t("form.l1")}</legend>
              {chips("propertyType", "form.type", PROPERTY_TYPES)}
              {input("street", "form.street", { autoComplete: "street-address" })}
              <div className="row2">
                {input("zip", "form.zip", { autoComplete: "postal-code" })}
                {input("city", "form.city", { autoComplete: "address-level2" })}
              </div>
              <div className="row2">
                {input("units", "form.units", { type: "number", min: 1, max: 999, inputMode: "numeric" })}
                {select("rented", "form.rented", RENTAL_STATUS)}
              </div>
            </fieldset>
          )}
          {step === 2 && (
            <fieldset className="fs on">
              <legend>{t("form.l2")}</legend>
              {chips("role", "form.role", ROLES)}
              {select("timing", "form.when", TIMINGS)}
              <div className="field">
                <label htmlFor={`${uid}-message`}>{t("form.msg")}</label>
                <textarea id={`${uid}-message`} name="message" maxLength={MAX_LENGTH.message} placeholder={t("form.msgph")} value={data.message ?? ""} onChange={(e) => set("message", e.target.value)} />
              </div>
            </fieldset>
          )}
          {step === 3 && (
            <fieldset className="fs on">
              <legend>{t("form.l3")}</legend>
              {input("name", "form.name", { autoComplete: "name" })}
              <div className="row2">
                {input("email", "form.email", { type: "email", autoComplete: "email" })}
                {input("phone", "form.phone", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
              </div>
              {chips("bestTime", "form.best", CALL_TIMES)}
              <div className={`group${errors.consent ? " bad" : ""}`}>
                <label className="consent">
                  <input type="checkbox" name="consent" checked={data.consent === "yes"} onChange={(e) => set("consent", e.target.checked ? "yes" : "")} {...a11y("consent")} />
                  <span>{before}<Link href={href(locale, "privacy")}>{linkText}</Link>{after}</span>
                </label>
                {err("consent")}
              </div>
            </fieldset>
          )}

          {sendFailed && <p className="err" role="alert" style={{ display: "block" }}>{t("form.sendError")}</p>}

          <div className="form-nav">
            {step > 1 && <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>{t("form.back")}</button>}
            {step < total && <button type="button" className="btn btn-primary" onClick={next}>{t("form.next")}</button>}
            {step === total && (
              <button type="submit" className="btn btn-primary js-send" disabled={sending} aria-busy={sending}>
                {sending ? t("form.sending") : t("form.send")}
              </button>
            )}
          </div>
          {sink.name === "local" && <p className="note">{t("form.test")}</p>}
        </div>
      )}

      {done && (
        <div className="done on" tabIndex={-1} ref={doneRef} aria-live="polite">
          <div className="tick" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          <h3 className="done-title">{t("form.doneT", { name: done.name })}</h3>
          <p>{t("form.done")}</p>
          <p>{t("form.ref")}: <span className="ref">{done.ref}</span></p>
          <button type="button" className="btn btn-ghost" onClick={reset}>{t("form.again")}</button>
        </div>
      )}
    </form>
  );
}

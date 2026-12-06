/**
 * Lead form schema: the single source of truth for fields, options, steps and validation.
 * Pure TypeScript with no React or browser APIs, so it is unit-testable and reusable
 * (for example by a future server-side handler that re-validates submissions).
 *
 * Option values are stable ids. Labels are i18n keys, so copy can change
 * without breaking stored or submitted data.
 */

export type Option = { readonly id: string; readonly label: string };

export const PROPERTY_TYPES = [
  { id: "rented-home", label: "form.t1" },
  { id: "apartment-building", label: "form.t2" },
  { id: "mixed-use", label: "form.t3" },
  { id: "portfolio", label: "form.t4" },
] as const satisfies readonly Option[];

export const RENTAL_STATUS = [
  { id: "full", label: "form.r1" },
  { id: "partial", label: "form.r2" },
  { id: "vacant", label: "form.r3" },
] as const satisfies readonly Option[];

export const ROLES = [
  { id: "owner", label: "form.role1" },
  { id: "co-owner-or-heir", label: "form.role2" },
  { id: "agent-or-manager", label: "form.role3" },
] as const satisfies readonly Option[];

export const TIMINGS = [
  { id: "asap", label: "form.w1" },
  { id: "3m", label: "form.w2" },
  { id: "6m", label: "form.w3" },
  { id: "exploring", label: "form.w4" },
] as const satisfies readonly Option[];

export const CALL_TIMES = [
  { id: "morning", label: "form.b1" },
  { id: "afternoon", label: "form.b2" },
  { id: "evening", label: "form.b3" },
] as const satisfies readonly Option[];

export type FieldId =
  | "propertyType" | "street" | "zip" | "city" | "units" | "rented"
  | "role" | "timing" | "message"
  | "name" | "email" | "phone" | "bestTime" | "consent";

export type LeadData = Partial<Record<FieldId, string>>;
/** An i18n key describing why a value is invalid. */
export type ErrorKey = "form.req" | "form.reqEmail" | "form.reqPhone" | "form.reqZip" | "form.reqUnits" | "form.reqConsent";

export const MAX_LENGTH: Partial<Record<FieldId, number>> = {
  street: 120, zip: 10, city: 80, name: 100, email: 254, phone: 20, message: 2000,
};

const isOneOf = (opts: readonly Option[]) => (v: string) => opts.some((o) => o.id === v);

type Rule = (value: string) => ErrorKey | null;
const required: Rule = (v) => (v.trim() ? null : "form.req");
const oneOf = (opts: readonly Option[]): Rule => (v) => (isOneOf(opts)(v) ? null : "form.req");
const pattern = (re: RegExp, key: ErrorKey): Rule => (v) => (!v.trim() ? "form.req" : re.test(v.trim()) ? null : key);

/** Validation rules per required field. Fields without a rule are optional. */
export const RULES: Partial<Record<FieldId, Rule>> = {
  propertyType: oneOf(PROPERTY_TYPES),
  street: required,
  zip: pattern(/^[0-9A-Za-z ]{4,8}$/, "form.reqZip"),
  city: required,
  units: (v) => (/^\d{1,3}$/.test(v.trim()) && +v >= 1 && +v <= 999 ? null : "form.reqUnits"),
  rented: oneOf(RENTAL_STATUS),
  role: oneOf(ROLES),
  timing: oneOf(TIMINGS),
  name: required,
  email: pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "form.reqEmail"),
  phone: pattern(/^\+?[\d\s()-]{7,20}$/, "form.reqPhone"),
  consent: (v) => (v === "yes" ? null : "form.reqConsent"),
};

/** The fields each step validates, in order. */
export const STEPS: readonly (readonly FieldId[])[] = [
  ["propertyType", "street", "zip", "city", "units", "rented"],
  ["role", "timing"],
  ["name", "email", "phone", "consent"],
];

export function validateField(field: FieldId, value: string | undefined): ErrorKey | null {
  const rule = RULES[field];
  return rule ? rule(value ?? "") : null;
}

export function validateStep(step: number, data: LeadData): Partial<Record<FieldId, ErrorKey>> {
  const errors: Partial<Record<FieldId, ErrorKey>> = {};
  for (const f of STEPS[step - 1] ?? []) {
    const e = validateField(f, data[f]);
    if (e) errors[f] = e;
  }
  return errors;
}

export const isPropertyType = isOneOf(PROPERTY_TYPES);

/** Trims every value and cuts it to its maximum length. */
export function sanitize(data: LeadData): LeadData {
  const out: LeadData = {};
  for (const [k, v] of Object.entries(data) as [FieldId, string][]) {
    const max = MAX_LENGTH[k] ?? 200;
    out[k] = String(v).trim().slice(0, max);
  }
  return out;
}

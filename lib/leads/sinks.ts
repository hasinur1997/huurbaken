/**
 * Where a submitted lead goes. The form depends on the LeadSink interface, not on a concrete
 * transport (dependency inversion), so a new destination (CRM, email API, serverless function)
 * is one new class plus one line in createLeadSink().
 */
import type { LeadData } from "./schema";

export type Lead = LeadData & { reference: string; lang: string; submittedAt: string };

export interface LeadSink {
  readonly name: string;
  submit(lead: Lead): Promise<void>;
}

/** Sends the lead as JSON to an HTTPS endpoint (e.g. Formspree). Throws on a non-2xx answer. */
export class HttpLeadSink implements LeadSink {
  readonly name = "http";
  private readonly endpoint: string;
  private readonly timeoutMs: number;
  constructor(endpoint: string, timeoutMs = 10_000) {
    this.endpoint = endpoint;
    this.timeoutMs = timeoutMs;
  }
  async submit(lead: Lead): Promise<void> {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), this.timeoutMs);
    try {
      const res = await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(lead),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error(`Lead endpoint answered ${res.status}`);
    } finally {
      clearTimeout(timer);
    }
  }
}

/** Demo mode: keeps the most recent leads in this browser only. */
export class LocalStorageLeadSink implements LeadSink {
  readonly name = "local";
  private readonly key: string;
  private readonly keep: number;
  constructor(key = "hb-leads", keep = 20) {
    this.key = key;
    this.keep = keep;
  }
  async submit(lead: Lead): Promise<void> {
    try {
      const list: Lead[] = JSON.parse(localStorage.getItem(this.key) || "[]");
      list.push(lead);
      localStorage.setItem(this.key, JSON.stringify(list.slice(-this.keep)));
    } catch {
      /* storage can be full or blocked (private mode); demo mode must not fail the visitor */
    }
  }
}

/** Picks the sink from configuration. Only HTTPS endpoints are accepted. */
export function createLeadSink(endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || ""): LeadSink {
  if (endpoint && /^https:\/\//i.test(endpoint)) return new HttpLeadSink(endpoint);
  return new LocalStorageLeadSink();
}

export function makeReference(now = Date.now()): string {
  const rand = Math.floor(Math.random() * 36 ** 3).toString(36).padStart(3, "0");
  return `HB-${now.toString(36).toUpperCase().slice(-5)}${rand.toUpperCase()}`;
}

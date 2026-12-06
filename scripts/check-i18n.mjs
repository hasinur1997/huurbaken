// Fails the build if Dutch and English translations drift apart (missing keys or {placeholders}).
import { readFileSync } from "node:fs";
const load = (l) => JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
const nl = load("nl"), en = load("en");
const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
const problems = [];
for (const k of Object.keys(nl)) {
  if (!(k in en)) problems.push(`missing in en: ${k}`);
  else if (vars(nl[k]) !== vars(en[k])) problems.push(`placeholder mismatch: ${k}`);
  else if (!en[k].trim() && nl[k].trim()) problems.push(`empty in en: ${k}`);
}
for (const k of Object.keys(en)) if (!(k in nl)) problems.push(`missing in nl: ${k}`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`i18n ok: ${Object.keys(nl).length} keys in nl and en`);

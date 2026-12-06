// Unit tests for the lead form rules. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateField, validateStep, sanitize, isPropertyType, STEPS } from "../lib/leads/schema.ts";
import { createLeadSink, makeReference } from "../lib/leads/sinks.ts";

test("required fields reject blank input", () => {
  assert.equal(validateField("street", "   "), "form.req");
  assert.equal(validateField("street", "Hoofdstraat 1"), null);
});

test("email, phone and postcode formats", () => {
  assert.equal(validateField("email", "jan@example.com"), null);
  assert.equal(validateField("email", "jan@example"), "form.reqEmail");
  assert.equal(validateField("phone", "+31 6 1234 5678"), null);
  assert.equal(validateField("phone", "call me"), "form.reqPhone");
  assert.equal(validateField("zip", "1011 AB"), null);
  assert.equal(validateField("zip", "10115"), null);
  assert.equal(validateField("zip", "<script>"), "form.reqZip");
});

test("units must be a whole number from 1 to 999", () => {
  for (const ok of ["1", "12", "999"]) assert.equal(validateField("units", ok), null);
  for (const bad of ["0", "1000", "1.5", "-2", "1e2", ""]) assert.equal(validateField("units", bad), "form.reqUnits");
});

test("option fields only accept known ids", () => {
  assert.equal(validateField("propertyType", "portfolio"), null);
  assert.equal(validateField("propertyType", "castle"), "form.req");
  assert.equal(isPropertyType("mixed-use"), true);
  assert.equal(isPropertyType("form.t1"), false);
});

test("consent must be given", () => {
  assert.equal(validateField("consent", ""), "form.reqConsent");
  assert.equal(validateField("consent", "yes"), null);
});

test("optional fields have no rule", () => {
  assert.equal(validateField("message", ""), null);
  assert.equal(validateField("bestTime", ""), null);
});

test("validateStep reports every invalid field of a step", () => {
  const errs = validateStep(1, { units: "1" });
  assert.deepEqual(Object.keys(errs).sort(), ["city", "propertyType", "rented", "street", "zip"]);
  assert.equal(STEPS.length, 3);
});

test("sanitize trims and caps length", () => {
  const out = sanitize({ name: "  Jan  ", message: "x".repeat(5000) });
  assert.equal(out.name, "Jan");
  assert.equal(out.message?.length, 2000);
});

test("only https endpoints switch to the HTTP sink", () => {
  assert.equal(createLeadSink("").name, "local");
  assert.equal(createLeadSink("http://insecure.example").name, "local");
  assert.equal(createLeadSink("https://formspree.io/f/abc").name, "http");
});

test("references are short and unique", () => {
  const a = makeReference(), b = makeReference();
  assert.match(a, /^HB-[0-9A-Z]{8}$/);
  assert.notEqual(a, b);
});

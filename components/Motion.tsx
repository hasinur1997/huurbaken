"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive-enhancement motion layer.
 * - Content is fully visible without JS; this component only adds classes.
 * - Honors prefers-reduced-motion (does nothing).
 * - Re-runs on client-side navigation.
 */
const REVEAL =
  ".sec-head, .card, .flow li, .factors li, .stats > div, .compare-wrap, .compare, .faq-list details, .cta-band, .lead-form, .page-head .wrap > *, .about-art, .prose > *";

function countUp(el: HTMLElement) {
  const original = el.textContent ?? "";
  const nums = [...original.matchAll(/\d+/g)].filter((m) => Number(m[0]) >= 10);
  if (!nums.length) return;
  const start = performance.now();
  const dur = 1100;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    let out = "";
    let last = 0;
    for (const m of nums) {
      out += original.slice(last, m.index) + Math.round(Number(m[0]) * e);
      last = (m.index ?? 0) + m[0].length;
    }
    el.textContent = out + original.slice(last);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = original;
  };
  requestAnimationFrame(tick);
}

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      return () => window.removeEventListener("scroll", onScroll);
    }
    root.classList.add("motion");

    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (el) => !el.closest(".hero2") && !el.classList.contains("rv"),
    );
    els.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.setProperty("--rv-d", `${Math.min(idx, 6) * 80}ms`);
      el.classList.add("rv");
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("in");
          if (el.matches(".stats > div")) {
            const dt = el.querySelector<HTMLElement>("dt");
            if (dt) countUp(dt);
          }
          if (el.matches(".flow li:first-child")) el.parentElement?.classList.add("in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}

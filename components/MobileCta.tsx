"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/* Sticky "request an offer" button on phones. Shown after the hero, hidden while the lead form
   is on screen. IntersectionObserver instead of a scroll listener: no work on every scroll frame. */
export default function MobileCta({ to, label }: { to: string; label: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero2, .page-head");
    const form = document.getElementById("offer");
    const heroObs = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" });
    const formObs = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting));
    if (hero) heroObs.observe(hero); else setPastHero(true);
    if (form) formObs.observe(form);
    return () => { heroObs.disconnect(); formObs.disconnect(); };
  }, []);

  const show = pastHero && !formVisible;
  return <Link className={`btn btn-primary mcta${show ? " show" : ""}`} href={to} aria-hidden={!show} tabIndex={show ? 0 : -1}>{label}</Link>;
}

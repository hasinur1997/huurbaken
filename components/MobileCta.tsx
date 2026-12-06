"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/* Sticky "request an offer" button on phones; hides while the lead form is on screen. */
export default function MobileCta({ to, label }: { to: string; label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const f = document.getElementById("offer");
      const r = f?.getBoundingClientRect();
      const atForm = !!r && r.top < window.innerHeight && r.bottom > 0;
      setShow(window.scrollY > 520 && !atForm);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <Link className={`btn btn-primary mcta${show ? " show" : ""}`} href={to}>{label}</Link>;
}

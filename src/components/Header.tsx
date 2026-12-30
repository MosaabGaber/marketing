"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-navy-deep">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" aria-label="Growth Lab، أول الصفحة" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-mist transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
          <a href="#booking" className="btn btn-primary !min-h-11 !px-5">
            احجز استشارة
          </a>
        </nav>
        <button
          type="button"
          className="-me-2 grid size-12 cursor-pointer place-items-center text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "اقفل القائمة" : "افتح القائمة"}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="قائمة الموبايل"
        hidden={!open}
        className="border-t border-white/10 bg-navy-deep pb-5 lg:hidden"
      >
        <div className="wrap flex flex-col">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 text-lg text-white"
            >
              {l.label}
            </a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} className="btn btn-primary mt-5">
            احجز استشارة مجانية
          </a>
        </div>
      </nav>
    </header>
  );
}

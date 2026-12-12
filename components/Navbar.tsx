"use client";

import { useState } from "react";

const LINKS = [
  { href: "#pricing", label: "Hosting" },
  { href: "#features", label: "Why here" },
  { href: "#panel", label: "Control panel" },
  { href: "#domain", label: "Domains" },
];

export function PlotMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="33" height="33" fill="#243fd6" stroke="#16211d" strokeWidth="3" />
      <path d="M10 10h16M10 18h16M10 26h10" stroke="#ffffff" strokeWidth="2.4" />
      <circle cx="25" cy="24" r="4.5" fill="#ffc531" stroke="#16211d" strokeWidth="2" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-ink bg-paper">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Hostinger redesign — home">
          <PlotMark />
          <span className="font-display text-xl font-extrabold tracking-tight">Hostinger</span>
        </a>

        <button
          type="button"
          className="rounded-sm border-2 border-ink p-2 hover:bg-signal md:hidden"
          aria-expanded={open}
          aria-controls="primary-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
            {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <ul id="primary-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b-2 border-ink bg-paper p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:p-0`}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block rounded-sm px-3 py-2 font-semibold hover:bg-signal">
                {link.label}
              </a>
            </li>
          ))}
          <li className="md:ml-3">
            <a href="#pricing" onClick={() => setOpen(false)} className="block rounded-sm bg-ink px-4 py-2 text-center font-bold text-paper hover:bg-cobalt">
              See plans
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

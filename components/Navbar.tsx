"use client";

import { useState } from "react";

const LINKS = [
  { href: "#pricing", label: "Hosting" },
  { href: "#features", label: "VPS & features" },
  { href: "#panel", label: "Control panel" },
  { href: "#domain", label: "Domain" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-violet-100 bg-white/95 shadow-sm backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a href="#top" className="flex items-center gap-2" aria-label="Hostinger redesign — home">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-lg bg-[#673de6] text-lg font-black text-white"
          >
            H
          </span>
          <span className="text-xl font-extrabold tracking-tight text-[#673de6]">Hostinger</span>
          <span className="hidden rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#4b1fc4] sm:inline">
            concept redesign
          </span>
        </a>

        <button
          type="button"
          className="rounded-md p-2 text-slate-700 hover:bg-violet-50 md:hidden"
          aria-expanded={open}
          aria-controls="primary-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <ul id="primary-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-violet-100 bg-white p-4 shadow-lg md:static md:flex md:flex-row md:items-center md:border-0 md:p-0 md:shadow-none`}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 font-semibold text-slate-700 hover:bg-violet-50 hover:text-[#673de6]"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="md:ml-3">
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="block rounded-lg bg-[#673de6] px-4 py-2 text-center font-bold text-white hover:bg-[#4b1fc4]"
            >
              Get started
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

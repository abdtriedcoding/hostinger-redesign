"use client";

import { useState, type ReactNode } from "react";
import DashboardMock from "./DashboardMock";

function LegendMark({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center border-2 border-ink bg-sheet">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#243fd6" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        {children}
      </svg>
    </span>
  );
}

const FEATURES: Array<{ title: string; body: string; note: string; mark: ReactNode }> = [
  {
    title: "PHP speed boost",
    body: "LiteSpeed caching keeps pages fast when traffic spikes, without a plugin scavenger hunt.",
    note: "median load 0.42s",
    mark: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" fill="#ffc531" stroke="#16211d" />,
  },
  {
    title: "One-click installs",
    body: "WordPress and 400+ scripts installed from the panel, then kept patched automatically.",
    note: "live in about 5 minutes",
    mark: <><path d="M12 3v10" /><path d="M7 9l5 5 5-5" /><path d="M4 17v3h16v-3" /></>,
  },
  {
    title: "Backups you can restore yourself",
    body: "Daily snapshots on Business plans. One click to roll back, no ticket required.",
    note: "up to 30 days of history",
    mark: <><path d="M20 12a8 8 0 1 1-2.34-5.66" /><path d="M20 3v5h-5" /></>,
  },
  {
    title: "Support at odd hours",
    body: "Hosting experts on live chat around the clock. The 2am launch-day spike counts as office hours.",
    note: "24/7/365",
    mark: <><path d="M4 12a8 8 0 0 1 16 0" /><rect x="3" y="12" width="4" height="6" /><rect x="17" y="12" width="4" height="6" /></>,
  },
  {
    title: "Room to grow into a VPS",
    body: "Start on shared hosting and scale up without moving your site to a new provider.",
    note: "no migration when you outgrow shared",
    mark: <><path d="M4 20 10 10l4 6 6-12" /><path d="M3 21h18" /></>,
  },
  {
    title: "An uptime promise with teeth",
    body: "99.9% uptime, backed by a service credit if we miss. Your shop stays open for business.",
    note: "99.9% guaranteed",
    mark: <><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="border-y-2 border-ink bg-mist py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <div>
          <h2 id="features-heading" className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Reading the legend
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-ink-soft">
            Every map needs a legend. These are the marks that show up on every plan —
            the symbols mean the same thing wherever you&apos;re standing.
          </p>
          <a href="#panel" className="mt-6 inline-block rounded-sm border-2 border-ink bg-sheet px-5 py-3 font-bold hover:bg-signal">
            Inspect the control panel
          </a>
        </div>
        <ul className="divide-y-2 divide-ink border-y-2 border-ink bg-sheet">
          {FEATURES.map((f) => (
            <li key={f.title} className="flex gap-4 px-5 py-5 sm:items-center">
              <LegendMark>{f.mark}</LegendMark>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-bold">{f.title}</h3>
                <p className="mt-1 leading-relaxed text-ink-soft">{f.body}</p>
              </div>
              <p className="hidden shrink-0 font-mono text-xs text-ink-soft md:block">{f.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const INCLUDED = ["Free SSL", "LiteSpeed cache plugin", "One-click WordPress installation", "DDoS protection", "Usage monitoring and statistics", "SSH access"];

export function Panel() {
  return (
    <section id="panel" aria-labelledby="panel-heading" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.45fr] lg:px-8">
        <div>
          <h2 id="panel-heading" className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            The caretaker&apos;s office
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            hPanel is where the everyday work happens: files, domains, mail, backups.
            Built to be obvious for a first site, and to get out of the way for experts —
            SSH, Git deployment and cron included.
          </p>
          <h3 className="mt-7 font-display text-lg font-bold">Fitted as standard</h3>
          <ul className="mt-3 space-y-2 font-medium">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="grid h-6 w-6 place-items-center border-2 border-ink bg-signal text-xs font-black">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a href="#pricing" className="mt-8 inline-block rounded-sm bg-ink px-6 py-3.5 font-bold text-paper shadow-[5px_5px_0_#243fd6] hover:bg-cobalt hover:text-white">
            Start now
          </a>
        </div>
        <DashboardMock />
      </div>
    </section>
  );
}

const STOPS = [
  { stat: "5 min", title: "Easy to set up", body: "From signup to a live page in about the time it takes to make tea. Everything is labelled where it lives." },
  { stat: "0.42s", title: "Lightning-fast web", body: "Global data centres, NVMe storage and CDN caching in front of every plan, not just the expensive one." },
  { stat: "1-click", title: "WordPress, made easy", body: "Automatic installation with LiteSpeed caching and optimisation doing the quiet work behind it." },
  { stat: "24/7", title: "Support at odd hours", body: "Experts on live chat who can actually fix things, at 2pm or 2am, holidays included." },
  { stat: "∞", title: "From micro to large-scale", body: "Shared today, VPS when you need it. Same address, bigger plot, no moving vans." },
];

export function Journey() {
  return (
    <section aria-labelledby="journey-heading" className="border-y-2 border-ink bg-sheet py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="journey-heading" className="max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          The route from signup to scale
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          Five stops, in the order you&apos;ll meet them. The 2022 original told this story with five
          autoplaying videos; all five files now 404, so the route is drawn instead.
        </p>
        <ol className="relative mt-12 grid gap-10 md:grid-cols-5 md:gap-6">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden border-t-[3px] border-dashed border-ink/50 md:block" />
          {STOPS.map((stop) => (
            <li key={stop.title} className="relative pl-10 md:pl-0 md:pt-8">
              <span aria-hidden="true" className="absolute left-0 top-0 h-4 w-4 rounded-full border-[3px] border-ink bg-signal md:top-0" />
              <p className="font-display text-4xl font-extrabold text-cobalt">{stop.stat}</p>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug">{stop.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stop.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    quote: "Migrated three client sites on a Friday night. DNS, SSL and backups were handled by the panel — I only had to make coffee.",
    name: "Maya R.",
    role: "Freelance web designer",
  },
  {
    quote: "Support answered at 2am during a launch-day spike and had my cache rules fixed in ten minutes. That is the whole review.",
    name: "Daniel K.",
    role: "Runs a WooCommerce store",
  },
  {
    quote: "As a first-time site owner I expected a learning curve. One-click WordPress plus the checklist wizard meant I was live the same evening.",
    name: "Priya S.",
    role: "Blogger, thecuriouskitchen.example",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];
  const go = (delta: number) => setIndex((i) => (i + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <section id="testimonials-heading" aria-labelledby="testimonials-title" className="border-b-2 border-ink bg-wash py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 id="testimonials-title" className="font-display text-4xl font-extrabold tracking-tight">Reports from the plots</h2>
        <div aria-live="polite" className="mt-8 border-l-8 border-cobalt bg-sheet px-6 py-7 sm:px-9">
          <p aria-hidden="true" className="font-display text-lg text-cobalt">★★★★★</p>
          <blockquote>
            <p className="mt-3 font-display text-2xl font-medium leading-snug sm:text-[28px]">“{current.quote}”</p>
            <footer className="mt-5">
              <p className="font-bold">{current.name}</p>
              <p className="text-sm text-ink-soft">{current.role}</p>
            </footer>
          </blockquote>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-sm border-2 border-ink bg-sheet px-4 py-2.5 font-bold hover:bg-signal">
            Previous
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="rounded-sm border-2 border-ink bg-sheet px-4 py-2.5 font-bold hover:bg-signal">
            Next
          </button>
          <span className="font-mono text-sm text-ink-soft" aria-label={`Testimonial ${index + 1} of ${TESTIMONIALS.length}`}>
            {index + 1} / {TESTIMONIALS.length}
          </span>
          <span className="ml-auto flex gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-4 w-4 border-2 border-ink ${i === index ? "bg-cobalt" : "bg-sheet hover:bg-signal"}`}
              />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}

function GuaranteeStamp() {
  return (
    <svg viewBox="0 0 200 200" className="stamp h-44 w-44 shrink-0 sm:h-52 sm:w-52" role="img" aria-label="Stamp reading 30 days money-back guarantee">
      <defs>
        <path id="stamp-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="#243fd6" strokeWidth="4" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="#243fd6" strokeWidth="2.5" strokeDasharray="6 5" />
      <text fill="#243fd6" fontSize="17.5" fontWeight="700" fontFamily="var(--font-plex-mono), monospace" letterSpacing="2">
        <textPath href="#stamp-circle">30-DAY MONEY-BACK GUARANTEE • HOSTINGER •</textPath>
      </text>
      <text x="100" y="94" textAnchor="middle" fill="#16211d" fontSize="30" fontWeight="800" fontFamily="var(--font-display), sans-serif">30 days</text>
      <text x="100" y="122" textAnchor="middle" fill="#16211d" fontSize="15" fontFamily="var(--font-plex-mono), monospace">no questions</text>
    </svg>
  );
}

export function Guarantee() {
  return (
    <section id="guarantee" aria-labelledby="guarantee-heading" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:gap-14">
        <GuaranteeStamp />
        <div>
          <h2 id="guarantee-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            30 days money-back guarantee
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            We&apos;ll refund your payment if you&apos;re not 100% satisfied with Hostinger.
            No hassle, no risk. (The original called this section “Guranty.js” — the stamp
            has been re-inked.)
          </p>
          <a href="#pricing" className="mt-7 inline-block rounded-sm bg-ink px-6 py-3.5 font-bold text-paper shadow-[5px_5px_0_#243fd6] hover:bg-cobalt hover:text-white">
            Get instant access
          </a>
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  ["Is this the real Hostinger?", "No. This is a concept redesign built for a codefest-style exercise and then rebuilt as a modern demo. It is not affiliated with Hostinger, takes no payments, and registers no domains."],
  ["Can I really search domain availability?", "The search runs against a deterministic demo checker on the server (/api/domain) and labels its source honestly as demo-seed. Wire a registrar API key server-side to make it live."],
  ["What happened to the videos?", "All five original videos were hot-linked from assets.hostinger.com and now return 404. They are replaced by the route of stops above — nothing autoplays, nothing is missing."],
  ["Does my pricing choice stick?", "Yes — monthly vs yearly, recent domain searches and the checkout choice persist in localStorage on this device. Nothing leaves your browser."],
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-heading" className="border-t-2 border-ink bg-sheet py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 id="faq-heading" className="font-display text-4xl font-extrabold tracking-tight">Small print, read aloud</h2>
        <div className="mt-8 border-2 border-ink">
          {FAQS.map(([question, answer], i) => {
            const isOpen = open === i;
            return (
              <div key={question} className={i > 0 ? "border-t-2 border-ink" : ""}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 bg-sheet px-5 py-4 text-left font-display text-lg font-bold hover:bg-paper"
                  >
                    {question}
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center border-2 border-ink bg-signal font-black">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} className="bg-paper px-5 py-4 leading-relaxed text-ink-soft">
                    {answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

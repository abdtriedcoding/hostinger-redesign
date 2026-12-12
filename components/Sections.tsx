"use client";

import { useState, type ReactNode } from "react";
import DashboardMock from "./DashboardMock";

export function AllInOne() {
  return (
    <section aria-labelledby="allinone-heading" className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 id="allinone-heading" className="border-b-4 border-[#673de6] pb-2 text-3xl font-extrabold text-[#1d1d2b] sm:text-4xl">
            All-in-one web hosting
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            We prepared the best plan to start — adjust as you grow. Our custom-built
            algorithm suggests upgrades based on real usage, not sales pressure.
          </p>
          <ul className="mt-5 space-y-2.5 font-medium text-slate-700">
            {["Free domain + SSL to launch today", "One-click WordPress installer", "Daily backups, restore in a click"].map((item) => (
              <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-emerald-600">✓</span>{item}</li>
            ))}
          </ul>
          <a href="#pricing" className="mt-7 inline-block rounded-xl bg-[#e93d82] px-6 py-3.5 font-bold text-white hover:bg-[#d12f70]">
            Get started
          </a>
        </div>
        <DashboardMock compact />
      </div>
    </section>
  );
}

const FEATURES = [
  ["PHP speed boost", "LiteSpeed caching keeps pages fast under load — no plugin wrangling required."],
  ["Auto script installer", "Install WordPress and 400+ apps with one click, then keep them patched automatically."],
  ["E-commerce optimization", "Checkout-ready hosting tuned for WooCommerce stores and growing catalogs."],
  ["Automated backups", "Daily snapshots you can restore yourself, without opening a support ticket."],
  ["24/7/365 tech support", "Real hosting experts on live chat around the clock, holidays included."],
  ["99.9% uptime guarantee", "Backed by a service credit if we miss — your store stays open for business."],
] as const;

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="bg-[#1d1d2b] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="text-center text-3xl font-extrabold sm:text-4xl">Our services include</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([title, body]) => (
            <article key={title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-lg bg-[#673de6] text-lg font-black">✓</span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-300">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ControlPanel() {
  return (
    <section id="panel" aria-labelledby="panel-heading" className="bg-[#1d1d2b] pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-10">
          <h2 id="panel-heading" className="text-3xl font-extrabold text-white">
            User-friendly control panel
          </h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            hPanel stays out of your way for everyday tasks and gets out of the way entirely for experts.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {[
              ["Ease of use", "Built for people launching their first site — DNS, email and files without the manual."],
              ["Powerful", "SSH, Git deployment and cron for developers who want the full toolbox."],
              ["WordPress optimized", "Better SEO, retention and conversions with our custom WP stack and LiteSpeed cache."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const ROWS: Array<{ title: string; body: string; stat: string; statLabel: string }> = [
  { title: "Easy to set up", body: "Getting your website live is as simple as a click of a button. Everything you need — provided in a clear way.", stat: "5 min", statLabel: "from signup to live site" },
  { title: "Lightning-fast web", body: "Global data centers, NVMe storage and CDN caching in front of every plan, not just the expensive ones.", stat: "2M+", statLabel: "customers hosted worldwide" },
  { title: "WordPress made easy", body: "Automatic 1-click installation. The backend is powered by LiteSpeed caching and advanced optimization so sites stay fast, reliable and secure.", stat: "1-click", statLabel: "WordPress installation" },
  { title: "24/7 support", body: "Our team of experts will solve technical issues to get your website up and running — anytime, day or night.", stat: "24/7", statLabel: "live chat, 365 days a year" },
  { title: "From micro to large-scale", body: "Start on shared hosting and scale to VPS without migrating your site to a new provider.", stat: "∞", statLabel: "room to grow when you are" },
];

export function FeatureRows() {
  return (
    <section aria-label="Highlights" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        {ROWS.map((row, i) => (
          <div key={row.title} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div>
              <h2 className="text-3xl font-extrabold text-[#1d1d2b]">
                <span className="border-b-4 border-[#e93d82] pb-1">{row.title}</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">{row.body}</p>
              <a href="#pricing" className="mt-6 inline-block font-bold text-[#673de6] underline-offset-4 hover:underline">
                Learn more about plans →
              </a>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-[#673de6] to-[#e93d82] p-8 text-center text-white shadow-xl shadow-violet-200">
              <p className="text-5xl font-black">{row.stat}</p>
              <p className="mt-2 font-medium text-violet-100">{row.statLabel}</p>
              <p className="mt-4 text-sm text-violet-100/80">
                Formerly an autoplaying video block (Vedio{i + 1}.js) — its files now 404, so the
                point is made with a stat card that always renders.
              </p>
            </div>
          </div>
        ))}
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
    <section aria-labelledby="testimonials-heading" className="bg-[#f2effe] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="testimonials-heading" className="text-3xl font-extrabold text-[#1d1d2b] sm:text-4xl">
          Loved by site owners
        </h2>
        <div aria-live="polite" className="mt-8 min-h-44">
          <p aria-hidden="true" className="text-xl text-amber-500">★★★★★</p>
          <blockquote className="mt-4">
            <p className="text-xl font-medium leading-relaxed text-[#1d1d2b] sm:text-2xl">“{current.quote}”</p>
            <footer className="mt-5">
              <p className="font-extrabold text-[#be185d]">{current.name}</p>
              <p className="text-sm text-slate-500">{current.role}</p>
            </footer>
          </blockquote>
        </div>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="h-11 w-11 rounded-full border-2 border-[#673de6] font-black text-[#673de6] hover:bg-[#673de6] hover:text-white">
            ‹
          </button>
          <span className="text-sm font-semibold text-slate-500" aria-label={`Testimonial ${index + 1} of ${TESTIMONIALS.length}`}>
            {index + 1} / {TESTIMONIALS.length}
          </span>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="h-11 w-11 rounded-full border-2 border-[#673de6] font-black text-[#673de6] hover:bg-[#673de6] hover:text-white">
            ›
          </button>
        </div>
        <div className="mt-4 flex justify-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial from ${t.name}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-[#673de6]" : "w-2.5 bg-violet-300 hover:bg-violet-400"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Guarantee() {
  return (
    <section id="guarantee" aria-labelledby="guarantee-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div aria-hidden="true" className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#673de6] text-3xl text-white">🛡</div>
        <h2 id="guarantee-heading" className="mt-6 text-3xl font-extrabold text-[#1d1d2b] sm:text-4xl">
          <span className="border-b-4 border-[#e93d82] pb-1">30 days</span> money-back guarantee
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
          We&apos;ll refund your payment if you&apos;re not 100% satisfied. No hassle, no risk —
          formerly the misspelled <code>Guranty.js</code>, now a section with a working anchor link.
        </p>
        <a href="#pricing" className="mt-8 inline-block rounded-lg bg-[#673de6] px-6 py-3.5 font-bold text-white hover:bg-[#4b1fc4]">
          Get instant access
        </a>
      </div>
    </section>
  );
}

const FAQS = [
  ["Is this the real Hostinger?", "No. This is a concept redesign built for a codefest-style exercise and then rebuilt as a modern demo. It is not affiliated with Hostinger, takes no payments, and registers no domains."],
  ["Can I really search domain availability?", "The search runs against a deterministic demo checker on the server (/api/domain) and labels its source honestly as demo-seed. Wire a registrar API key server-side to make it live."],
  ["What happened to the videos?", "All five original videos were hot-linked from assets.hostinger.com and now return 404. They are replaced by stat cards that always render, with no autoplay and no bandwidth surprise."],
  ["Does my pricing choice stick?", "Yes — monthly vs yearly, recent domain searches and the checkout choice persist in localStorage on this device. Nothing leaves your browser."],
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-heading" className="pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 id="faq-heading" className="text-center text-3xl font-extrabold text-[#1d1d2b]">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {FAQS.map(([question, answer], i) => {
            const isOpen = open === i;
            return (
              <div key={question} className="overflow-hidden rounded-xl border border-slate-200">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 bg-white px-5 py-4 text-left font-bold text-[#1d1d2b] hover:bg-violet-50"
                  >
                    {question}
                    <span aria-hidden="true" className="text-[#673de6]">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <p id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} className="bg-violet-50/60 px-5 py-4 leading-relaxed text-slate-600">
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

export function IncludedList({ children }: { children?: ReactNode }) {
  const items = ["Free SSL", "LiteSpeed cache plugin", "One-click WordPress installation", "DDoS protection", "Usage monitoring and statistics", "SSH access"];
  return (
    <section aria-labelledby="join-heading" className="bg-[#1d1d2b] py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 id="join-heading" className="text-3xl font-extrabold sm:text-4xl">Are you ready to join?</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-2 font-medium">
                <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-xs font-black">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a href="#pricing" className="mt-8 inline-block rounded-lg bg-[#e93d82] px-6 py-3.5 font-bold text-white hover:bg-[#d12f70]">
            Start now
          </a>
          {children}
        </div>
        <DashboardMock />
      </div>
    </section>
  );
}

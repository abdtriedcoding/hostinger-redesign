"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import type { DomainResult } from "@/lib/domain";
import { formatINR } from "@/lib/plans";

/**
 * Hero concept: your domain is a plot on a map.
 * Searching moves the pin to a parcel; results read as registry entries.
 * The map is drawn in SVG (no external assets), the pin position is state.
 */

const RECENT_KEY = "hostinger-redesign:recent-domains";
const EVENT = "hostinger-redesign:recent-changed";

function subscribeToRecent(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}
function recentSnapshot(): string | null {
  try { return window.localStorage.getItem(RECENT_KEY); } catch { return null; }
}

/** Parcel centres in percent of the map (800×500 viewBox). */
const PARCELS = [
  { x: 19, y: 26, ref: "B2" },
  { x: 38, y: 22, ref: "C2" },
  { x: 57, y: 30, ref: "D3" },
  { x: 76, y: 24, ref: "E2" },
  { x: 30, y: 58, ref: "B5" },
  { x: 68, y: 62, ref: "E5" },
];

function hashOf(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (Math.imul(h, 31) + text.charCodeAt(i)) >>> 0;
  return h;
}

/** Decorative survey map: blocks, a river, a park, roads in the gaps. */
function PlotMap({ pinIndex, pinKey }: { pinIndex: number; pinKey: number }) {
  const parcel = PARCELS[pinIndex];
  const blocks = useMemo(() => {
    const cols = [2.5, 17.5, 32.5, 47.5, 62.5, 77.5];
    const rows = [4, 17, 30, 43, 56, 69, 82];
    const out: Array<{ x: number; y: number; w: number; h: number; kind: number }> = [];
    rows.forEach((y, r) => {
      cols.forEach((x, c) => {
        if (r === 3 && c === 4) return; // the park
        if (r === 6 && (c === 1 || c === 2 || c === 5)) return; // river bends through
        out.push({ x, y, w: 12.5, h: 10.5, kind: (r * 7 + c * 3) % 5 });
      });
    });
    return out;
  }, []);

  const fillFor = (kind: number) =>
    ["#ffffff", "#eef1e4", "#e3e9d8", "#f6f3e8", "#eaf0fb"][kind];

  return (
    <svg viewBox="0 0 800 500" className="block h-auto w-full" aria-hidden="true" focusable="false">
      <rect width="800" height="500" fill="#cfd9f2" />
      {blocks.map((b, i) => (
        <rect key={i} x={(b.x / 100) * 800} y={(b.y / 100) * 500} width={(b.w / 100) * 800} height={(b.h / 100) * 500} fill={fillFor(b.kind)} stroke="#16211d" strokeWidth="1.6" />
      ))}
      {/* park */}
      <rect x="62.5%" y="43%" width="100" height="53" fill="#8fbf7a" stroke="#16211d" strokeWidth="1.6" />
      <circle cx="515" cy="235" r="9" fill="#5d9464" />
      <circle cx="545" cy="252" r="7" fill="#5d9464" />
      <circle cx="528" cy="262" r="6" fill="#5d9464" />
      {/* river along the bottom */}
      <path d="M0 468 C 140 442, 250 486, 390 462 S 640 430, 800 458 L800 500 L0 500 Z" fill="#243fd6" opacity="0.85" />
      <text x="18" y="492" fill="#ffffff" fontSize="15" fontFamily="var(--font-plex-mono), monospace">River-less ditch (demo hydrology)</text>
      <text x="505" y="228" fill="#16211d" fontSize="14" fontFamily="var(--font-plex-mono), monospace">the park</text>
      <text x="24" y="108" fill="#16211d" fontSize="14" fontFamily="var(--font-plex-mono), monospace" opacity="0.65">High Street</text>
      <text x="660" y="368" fill="#16211d" fontSize="14" fontFamily="var(--font-plex-mono), monospace" opacity="0.65">Mill Lane</text>
      {/* the pin */}
      <g key={pinKey} className="pin-move" style={{ transform: `translate(${parcel.x * 8}px, ${parcel.y * 5}px)` }}>
        <g className="pin-drop">
          <polygon points="-9,-16 9,-16 0,2" fill="#ffc531" stroke="#16211d" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="0" cy="-28" r="17" fill="#ffc531" stroke="#16211d" strokeWidth="3" />
          <circle cx="0" cy="-28" r="6" fill="#16211d" />
        </g>
      </g>
    </svg>
  );
}

export default function PlotHero() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<DomainResult[]>([]);
  const [source, setSource] = useState<string | null>(null);
  const [pinIndex, setPinIndex] = useState(2);
  const [pinKey, setPinKey] = useState(0);
  const recentRaw = useSyncExternalStore(subscribeToRecent, recentSnapshot, () => null);
  const recent = useMemo<string[]>(() => {
    if (!recentRaw) return [];
    try {
      const parsed: unknown = JSON.parse(recentRaw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
    } catch { return []; }
  }, [recentRaw]);

  const parcel = PARCELS[pinIndex];
  const pinLabel =
    status === "loading"
      ? "Surveying parcels…"
      : status === "done" && results.length > 0
        ? (results.find((r) => r.available)?.domain ?? `${results[0].domain.split(".")[0]} — every parcel taken in this demo`)
        : status === "error"
          ? "Pin stays put — fix the name and search again"
          : `Plot ${parcel.ref} — unclaimed`;

  function saveRecent(name: string) {
    const clean = name.trim().toLowerCase();
    const next = [clean, ...recent.filter((r) => r !== clean)].slice(0, 5);
    try { window.localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT));
  }

  async function search(name: string) {
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch(`/api/domain?q=${encodeURIComponent(name)}`);
      const data = (await res.json()) as { results?: DomainResult[]; source?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "That domain name does not look valid. Try letters, numbers and hyphens.");
        setResults([]);
        return;
      }
      setResults(data.results ?? []);
      setSource(data.source ?? "demo-seed");
      setStatus("done");
      setPinIndex(hashOf(name.trim().toLowerCase()) % PARCELS.length);
      setPinKey((k) => k + 1);
      saveRecent(name);
    } catch {
      setStatus("error");
      setError("Domain search is unreachable right now. Your input is safe — please try again in a moment.");
      setResults([]);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void search(value);
  }

  return (
    <section id="top" aria-labelledby="hero-heading" className="border-b-2 border-ink bg-paper pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1 id="hero-heading" className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Put your name on the map.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Hosting, domains and email for people who want a fixed address online.
              Pick a name, watch it get plotted, and start building. Plans begin at{" "}
              <span className="font-mono font-semibold text-ink">₹149/mo</span> billed yearly,
              with a free domain and SSL in the first year.
            </p>
            <p className="mt-4 text-sm font-medium text-ink-soft" aria-label="Rated 4.5 out of 5 stars">
              <span aria-hidden="true" className="text-cobalt">★★★★☆</span> 4.5/5 from customer reviews
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#pricing" className="rounded-sm bg-ink px-6 py-3.5 font-bold text-paper shadow-[5px_5px_0_#243fd6] transition-transform hover:-translate-y-0.5">
                See hosting plans
              </a>
              <a href="#domain" className="rounded-sm border-2 border-ink bg-sheet px-6 py-3.5 font-bold hover:bg-signal">
                Search a domain name
              </a>
            </div>

            <section id="domain" aria-label="Domain search" className="mt-10">
              <h2 className="font-display text-2xl font-bold">Claim your plot</h2>
              <p className="mt-2 text-ink-soft">
                Type the name you want. The pin moves, the registry answers, and you can try another parcel if yours is taken.
              </p>
              <form onSubmit={onSubmit} className="mt-4" noValidate>
                <label htmlFor="domain-name" className="sr-only">
                  Domain name you want to search for
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="domain-name"
                    name="domain"
                    type="text"
                    autoComplete="off"
                    placeholder="e.g. mybakery"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    aria-invalid={status === "error"}
                    aria-describedby={error ? "domain-error" : undefined}
                    className="w-full flex-1 rounded-sm border-2 border-ink bg-sheet px-4 py-3 text-base placeholder:text-ink-soft/60"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="rounded-sm bg-cobalt px-6 py-3 font-bold text-white hover:bg-cobalt-deep disabled:cursor-wait disabled:opacity-60"
                  >
                    {status === "loading" ? "Searching…" : "Search now"}
                  </button>
                </div>
              </form>

              {recent.length > 0 && (
                <p className="mt-3 text-sm text-ink-soft">
                  Recent:{" "}
                  {recent.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => { setValue(name); void search(name); }}
                      className="mx-1 rounded-sm border border-ink/40 bg-sheet px-2 py-0.5 font-mono text-[13px] font-semibold hover:bg-signal"
                    >
                      {name}
                    </button>
                  ))}
                </p>
              )}

              <div aria-live="polite" className="mt-4">
                {status === "error" && error && (
                  <p id="domain-error" role="alert" className="rounded-sm border-2 border-ink bg-signal px-4 py-3 font-semibold text-ink">
                    {error}
                  </p>
                )}
                {status === "loading" && (
                  <div className="grid gap-2.5 sm:grid-cols-2" aria-label="Loading domain results">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="skeleton h-16 rounded-sm border-2 border-ink/30" />
                    ))}
                  </div>
                )}
                {status === "done" && results.length > 0 && (
                  <>
                    <ul className="divide-y divide-ink/15 border-y-2 border-ink bg-sheet">
                      {results.map((r) => (
                        <li key={r.domain} className="flex items-center justify-between gap-3 px-4 py-3">
                          <div>
                            <p className="font-mono font-semibold">{r.domain}</p>
                            <p className="text-xs text-ink-soft">
                              {r.available ? `${formatINR(r.priceINR)} per year` : "Already registered"}
                              {r.premium ? " · premium plot" : ""}
                            </p>
                          </div>
                          {r.available ? (
                            <a href="#pricing" className="shrink-0 rounded-sm bg-ink px-3 py-1.5 text-sm font-bold text-signal hover:bg-cobalt hover:text-white">
                              Claim plot
                            </a>
                          ) : (
                            <span className="shrink-0 -rotate-3 rounded-sm border-2 border-dashed border-ink/40 px-2 py-1 font-display text-xs font-bold uppercase text-ink/50" aria-label={`${r.domain} is taken in this demo`}>
                              Taken
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-ink-soft">
                      Availability source: <strong className="text-ink">{source}</strong> — deterministic demo data,
                      not a live registrar lookup. The 2022 original submitted to <code>#</code> and never answered.
                    </p>
                  </>
                )}
              </div>
              <p className="mt-4 text-sm text-ink-soft">Your search stays in your browser. We don&apos;t share it with anyone.</p>
            </section>
          </div>

          <div className="relative overflow-hidden rounded-sm border-2 border-ink bg-wash shadow-[10px_10px_0_#16211d]">
            <PlotMap pinIndex={pinIndex} pinKey={pinKey} />
            <div
              data-testid="plot-pin-label"
              className="absolute max-w-[70%] rounded-sm border-2 border-ink bg-signal px-3 py-1.5 font-mono text-[13px] font-semibold shadow-[4px_4px_0_#16211d]"
              style={{ left: `${Math.min(parcel.x + 3, 62)}%`, top: `${Math.max(parcel.y - 14, 2)}%` }}
            >
              {pinLabel}
            </div>
            <p className="border-t-2 border-ink bg-sheet px-4 py-2.5 font-mono text-xs text-ink-soft">
              Fig. 1 — The web, plotted. Every parcel is a name somebody could claim.
            </p>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-t-2 border-ink pt-7 lg:grid-cols-4">
          {[
            ["2M+", "customers with an address"],
            ["99.9%", "uptime guarantee"],
            ["0.42s", "median page load"],
            ["24/7/365", "support, including Sundays"],
          ].map(([value, label]) => (
            <div key={label}>
              <dd className="font-display text-3xl font-extrabold sm:text-4xl">{value}</dd>
              <dt className="mt-1 text-sm text-ink-soft">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

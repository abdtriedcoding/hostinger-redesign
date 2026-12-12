"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import type { DomainResult } from "@/lib/domain";
import { formatINR } from "@/lib/plans";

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

export default function DomainSearch() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<DomainResult[]>([]);
  const [source, setSource] = useState<string | null>(null);
  const recentRaw = useSyncExternalStore(subscribeToRecent, recentSnapshot, () => null);
  const recent = useMemo<string[]>(() => {
    if (!recentRaw) return [];
    try {
      const parsed: unknown = JSON.parse(recentRaw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
    } catch { return []; }
  }, [recentRaw]);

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
      const data = (await res.json()) as {
        results?: DomainResult[];
        source?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "That domain name does not look valid. Try letters, numbers and hyphens.");
        setResults([]);
        return;
      }
      setResults(data.results ?? []);
      setSource(data.source ?? "demo-seed");
      setStatus("done");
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
    <section id="domain" aria-labelledby="domain-heading" className="bg-[#1d1d2b] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 id="domain-heading" className="text-3xl font-extrabold text-white sm:text-4xl">
          Find the perfect domain name
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">
          Enter a domain name and pick an extension — .com, .in, .online, .live, .store, .info and more.
        </p>

        <form onSubmit={onSubmit} className="mx-auto mt-8 max-w-xl" noValidate>
          <label htmlFor="domain-name" className="sr-only">
            Domain name you want to search for
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="domain-name"
              name="domain"
              type="text"
              autoComplete="off"
              placeholder="Type the name of the domain you wish to have"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-invalid={status === "error"}
              aria-describedby={error ? "domain-error" : undefined}
              className="w-full flex-1 rounded-lg px-4 py-3.5 text-base text-[#1d1d2b] placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-lg bg-[#e93d82] px-6 py-3.5 font-bold text-white hover:bg-[#d12f70] disabled:cursor-wait disabled:opacity-60"
            >
              {status === "loading" ? "Searching…" : "Search now"}
            </button>
          </div>
        </form>

        {recent.length > 0 && (
          <p className="mt-4 text-sm text-slate-400">
            Recent:{" "}
            {recent.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => { setValue(name); void search(name); }}
                className="mx-1 rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-white hover:bg-white/25"
              >
                {name}
              </button>
            ))}
          </p>
        )}

        <div aria-live="polite" className="mt-6">
          {status === "error" && error && (
            <p id="domain-error" role="alert" className="mx-auto max-w-xl rounded-lg bg-rose-500/15 px-4 py-3 font-medium text-rose-200">
              {error}
            </p>
          )}

          {status === "loading" && (
            <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2" aria-label="Loading domain results">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-20 rounded-xl" />
              ))}
            </div>
          )}

          {status === "done" && results.length > 0 && (
            <>
              <ul className="mx-auto grid max-w-2xl gap-3 text-left sm:grid-cols-2">
                {results.map((r) => (
                  <li
                    key={r.domain}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3.5"
                  >
                    <div>
                      <p className="font-bold text-[#1d1d2b]">{r.domain}</p>
                      <p className="text-xs font-medium text-slate-500">
                        {r.available ? `${formatINR(r.priceINR)}/year` : "Already taken"}
                        {r.premium ? " · premium name" : ""}
                      </p>
                    </div>
                    {r.available ? (
                      <a href="#pricing" className="shrink-0 rounded-lg bg-[#673de6] px-3 py-2 text-sm font-bold text-white hover:bg-[#4b1fc4]">
                        Claim
                      </a>
                    ) : (
                      <span className="shrink-0 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-400" aria-label={`${r.domain} is taken in this demo`}>
                        Taken
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-400">
                Availability source: <strong className="text-slate-200">{source}</strong> — deterministic demo data,
                not a live registrar lookup. The 2022 original submitted to <code>#</code> and never answered.
              </p>
            </>
          )}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
          <span aria-hidden="true">🔒</span> Your search stays in your browser. We don&apos;t share it with anyone.
        </p>
      </div>
    </section>
  );
}

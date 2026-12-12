"use client";

import { useState, useSyncExternalStore } from "react";
import { PLANS, formatINR, priceFor, type BillingPeriod, type Plan } from "@/lib/plans";
import CheckoutDialog from "./CheckoutDialog";

const STORAGE_KEY = "hostinger-redesign:billing";
const EVENT = "hostinger-redesign:billing-changed";

function subscribeToBilling(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}
function billingSnapshot(): BillingPeriod {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "monthly" ? "monthly" : "yearly";
  } catch {
    return "yearly";
  }
}
function useBillingPeriod(): [BillingPeriod, (next: BillingPeriod) => void] {
  const period = useSyncExternalStore(subscribeToBilling, billingSnapshot, () => "yearly" as BillingPeriod);
  function changePeriod(next: BillingPeriod) {
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT));
  }
  return [period, changePeriod];
}

const ROWS: Array<{ label: string; values: [boolean, boolean] }> = [
  { label: "Websites", values: [true, true] },
  { label: "Free domain, first year", values: [true, true] },
  { label: "Free SSL certificate", values: [true, true] },
  { label: "Backups", values: [true, true] },
  { label: "LiteSpeed caching", values: [false, true] },
  { label: "Automated scaling suggestions", values: [false, true] },
  { label: "Priority support", values: [false, true] },
];
const ROW_DETAIL: Record<string, [string, string]> = {
  Websites: ["1 website", "Unlimited websites"],
  Backups: ["Weekly", "Daily"],
  "Free domain, first year": ["Included", "Included"],
  "Free SSL certificate": ["Included", "Included"],
  "LiteSpeed caching": ["Standard cache", "Full acceleration"],
  "Automated scaling suggestions": ["—", "Included"],
  "Priority support": ["Standard support", "Priority queue"],
};

export default function Pricing() {
  const [period, changePeriod] = useBillingPeriod();
  const [selected, setSelected] = useState<Plan | null>(null);

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 id="pricing-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              The registry ledger
            </h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Two entries, written plainly. Flip the switch and the figures change —
              in the 2022 original the switch was wired to nothing.
            </p>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className={`font-semibold ${period === "monthly" ? "text-ink" : "text-ink-soft/70"}`}>Monthly</span>
              <button
                type="button"
                role="switch"
                aria-checked={period === "yearly"}
                aria-label="Bill yearly instead of monthly"
                onClick={() => changePeriod(period === "yearly" ? "monthly" : "yearly")}
                className="relative h-8 w-[60px] shrink-0 rounded-full border-2 border-ink bg-sheet"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[3px] h-[22px] w-[22px] rounded-full border-2 border-ink transition-all ${period === "yearly" ? "left-[31px] bg-signal" : "left-[3px] bg-ink"}`}
                />
              </button>
              <span className={`font-semibold ${period === "yearly" ? "text-ink" : "text-ink-soft/70"}`}>
                Yearly <span className="font-mono text-xs font-semibold text-cobalt">save up to 47%</span>
              </span>
            </div>
            <p className="mt-2 text-right text-sm text-ink-soft" aria-live="polite">
              Showing <strong className="text-ink">{period}</strong> prices. Your choice is remembered on this device.
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-x-auto border-2 border-ink bg-sheet shadow-[10px_10px_0_#16211d]">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">Comparison of Personal and Business hosting plans</caption>
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="px-5 py-5 align-bottom font-mono text-xs font-semibold text-ink-soft">
                  Registry entry
                </th>
                {PLANS.map((plan) => (
                  <th key={plan.id} scope="col" className={`relative px-5 py-5 align-top ${plan.highlighted ? "bg-signal/45" : ""}`}>
                    {plan.highlighted && (
                      <span className="absolute right-4 top-4 -rotate-6 rounded-sm border-2 border-dashed border-ink px-2 py-0.5 font-display text-[11px] font-bold uppercase">
                        Most claimed
                      </span>
                    )}
                    <span className="font-display text-2xl font-extrabold" id={`plan-${plan.id}`}>{plan.name}</span>
                    <span className="mt-1 block text-sm font-normal text-ink-soft">{plan.tagline}</span>
                    <span className="mt-4 flex items-end gap-1.5">
                      <span aria-hidden="true" className="pb-2 font-mono text-lg">₹</span>
                      <span className="font-display text-5xl font-extrabold leading-none" data-testid={`price-${plan.id}`}>
                        {priceFor(plan, period)}
                      </span>
                      <span className="pb-1 font-mono text-sm text-ink-soft">/month</span>
                    </span>
                    <span className="mt-1 block font-mono text-xs text-ink-soft">
                      {period === "yearly"
                        ? `${formatINR(priceFor(plan, period) * 12)} billed today for year one`
                        : `${formatINR(priceFor(plan, period))} billed today`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(plan)}
                      aria-haspopup="dialog"
                      className={`mt-5 w-full rounded-sm border-2 border-ink py-3 font-bold ${plan.highlighted ? "bg-ink text-signal hover:bg-cobalt hover:text-white" : "bg-sheet hover:bg-signal"}`}
                    >
                      Start 14-day free trial
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.label} className={i % 2 ? "bg-paper/70" : "bg-sheet"}>
                  <th scope="row" className="px-5 py-3.5 font-semibold">{row.label}</th>
                  {row.values.map((included, col) => (
                    <td key={col} className={`px-5 py-3.5 ${col === 1 ? "bg-signal/25" : ""}`}>
                      {included ? (
                        <span className="flex items-center gap-2">
                          <span aria-hidden="true" className="font-display font-black text-cobalt">✓</span>
                          <span>{ROW_DETAIL[row.label][col]}</span>
                        </span>
                      ) : (
                        <span className="text-ink-soft">
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Not included in {PLANS[col].name}: </span>
                          {ROW_DETAIL[row.label][col]}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 font-mono text-xs text-ink-soft">
          Entry terms: 30-day money-back guarantee · cancel anytime · prices in INR, taxes may apply at a real checkout.
        </p>
      </div>

      {selected && (
        <CheckoutDialog plan={selected} period={period} onPeriodChange={changePeriod} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}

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

/** Persisted billing period via useSyncExternalStore (SSR-safe, no effect setState). */
function useBillingPeriod(): [BillingPeriod, (next: BillingPeriod) => void] {
  const period = useSyncExternalStore(subscribeToBilling, billingSnapshot, () => "yearly" as BillingPeriod);
  function changePeriod(next: BillingPeriod) {
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT));
  }
  return [period, changePeriod];
}

export default function Pricing() {
  const [period, changePeriod] = useBillingPeriod();
  const [selected, setSelected] = useState<Plan | null>(null);

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-gradient-to-b from-white to-[#f2effe] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pricing-heading" className="text-3xl font-extrabold text-[#1d1d2b] sm:text-4xl">
            Best web hosting plans
          </h2>
          <p className="mt-3 text-slate-600">
            Simple pricing that actually toggles — unlike the 2022 original, where the switch was decorative.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span className={`font-semibold ${period === "monthly" ? "text-[#1d1d2b]" : "text-slate-400"}`}>Monthly</span>
          <button
            type="button"
            role="switch"
            aria-checked={period === "yearly"}
            aria-label="Bill yearly instead of monthly"
            onClick={() => changePeriod(period === "yearly" ? "monthly" : "yearly")}
            className={`relative h-7 w-13 shrink-0 rounded-full transition-colors ${period === "yearly" ? "bg-[#673de6]" : "bg-slate-300"}`}
            style={{ width: 52 }}
          >
            <span
              aria-hidden="true"
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${period === "yearly" ? "left-6" : "left-0.5"}`}
            />
          </button>
          <span className={`font-semibold ${period === "yearly" ? "text-[#1d1d2b]" : "text-slate-400"}`}>
            Yearly <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">save up to 47%</span>
          </span>
        </div>
        <p className="mt-2 text-center text-sm text-slate-500" aria-live="polite">
          Showing <strong>{period}</strong> prices{period === "yearly" ? " — per month, billed for 12 months" : " — per month, cancel anytime"}.
          Your choice is remembered on this device.
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              aria-labelledby={`plan-${plan.id}`}
              className={`relative rounded-2xl border-2 p-6 sm:p-8 ${plan.highlighted ? "border-[#673de6] bg-white shadow-2xl shadow-violet-200/70" : "border-slate-200 bg-white"}`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-[#e93d82] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}
              <h3 id={`plan-${plan.id}`} className="text-xl font-extrabold text-[#1d1d2b]">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{plan.tagline}</p>
              <p className="mt-5 flex items-end gap-1">
                <span aria-hidden="true" className="text-xl font-bold">₹</span>
                <span className="text-6xl font-extrabold tracking-tight" data-testid={`price-${plan.id}`}>
                  {priceFor(plan, period)}
                </span>
                <span className="pb-1.5 text-slate-500">/ month</span>
              </p>
              <p className="text-sm text-slate-400">
                {period === "yearly"
                  ? `${formatINR(priceFor(plan, period) * 12)} billed today for the first year`
                  : `${formatINR(priceFor(plan, period))} billed today`}
              </p>
              <button
                type="button"
                onClick={() => setSelected(plan)}
                className={`mt-6 w-full rounded-full border-2 py-3 font-bold transition-colors ${plan.highlighted ? "border-transparent bg-gradient-to-r from-[#673de6] to-[#e93d82] text-white hover:opacity-90" : "border-[#673de6] text-[#4b1fc4] hover:bg-[#673de6] hover:text-white"}`}
                aria-haspopup="dialog"
              >
                Start 14-day free trial
              </button>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature.label} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className={feature.included ? "font-black text-emerald-600" : "font-black text-slate-300"}>
                      {feature.included ? "✓" : "✕"}
                    </span>
                    {feature.included ? (
                      <span className="font-medium text-slate-700">{feature.label}</span>
                    ) : (
                      <>
                        <span className="text-slate-400 line-through">{feature.label}</span>
                        <span className="sr-only">(not included in {plan.name})</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <CheckoutDialog
          plan={selected}
          period={period}
          onPeriodChange={changePeriod}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

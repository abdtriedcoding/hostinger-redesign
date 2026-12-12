"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatINR, priceFor, type BillingPeriod, type Plan } from "@/lib/plans";

const MONTHS = { monthly: 1, yearly: 12 } as const;

export default function CheckoutDialog({
  plan,
  period,
  onClose,
  onPeriodChange,
}: {
  plan: Plan;
  period: BillingPeriod;
  onClose: () => void;
  onPeriodChange: (p: BillingPeriod) => void;
}) {
  const emailRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    emailRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address so we could send your account details in a real checkout.");
      emailRef.current?.focus();
      return;
    }
    setError(null);
    setReference(`DEMO-${plan.id.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`);
  }

  const total = priceFor(plan, period) * MONTHS[period];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 sm:items-center" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="checkout-title" className="text-2xl font-extrabold text-[#1d1d2b]">
              {plan.name} plan
            </h2>
            <p className="text-sm text-slate-500">Demo checkout — no payment is taken.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close checkout dialog" className="rounded-md p-2 text-slate-500 hover:bg-slate-100">
            ✕
          </button>
        </div>

        {reference ? (
          <div className="mt-6" role="status">
            <p className="rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-800">
              ✓ You&apos;re on the list, {email.trim()}!
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Plan</dt><dd className="font-bold">{plan.name}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Billing</dt><dd className="font-bold">{period === "yearly" ? "Yearly (12 months)" : "Monthly"}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Demo total</dt><dd className="font-bold">{formatINR(total)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Reference</dt><dd className="font-bold">{reference}</dd></div>
            </dl>
            <p className="mt-4 text-xs text-slate-400">
              This is a concept redesign. A production checkout would create the account, register the
              domain and charge the card server-side.
            </p>
            <button type="button" onClick={onClose} className="mt-5 w-full rounded-lg bg-[#673de6] py-3 font-bold text-white hover:bg-[#4b1fc4]">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5">
            <fieldset>
              <legend className="text-sm font-bold text-slate-700">Billing period</legend>
              <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Billing period">
                {(["monthly", "yearly"] as BillingPeriod[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="radio"
                    aria-checked={period === p}
                    onClick={() => onPeriodChange(p)}
                    className={`rounded-lg border-2 px-3 py-2.5 text-sm font-bold ${period === p ? "border-[#673de6] bg-violet-50 text-[#4b1fc4]" : "border-slate-200 text-slate-600 hover:border-violet-200"}`}
                  >
                    {p === "monthly" ? "Monthly" : "Yearly"} · {formatINR(priceFor(plan, p))}/mo
                  </button>
                ))}
              </div>
            </fieldset>

            <p className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-4">
              <span className="text-sm font-medium text-slate-500">Total due today (demo)</span>
              <span className="text-xl font-extrabold text-[#1d1d2b]">{formatINR(total)}</span>
            </p>

            <label htmlFor="checkout-email" className="mt-4 block text-sm font-bold text-slate-700">
              Email address
            </label>
            <input
              ref={emailRef}
              id="checkout-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "checkout-error" : undefined}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-lg border-2 border-slate-200 px-3.5 py-3 text-base focus:border-[#673de6]"
            />
            {error && (
              <p id="checkout-error" role="alert" className="mt-2 text-sm font-medium text-rose-600">
                {error}
              </p>
            )}

            <button type="submit" className="mt-5 w-full rounded-lg bg-[#e93d82] py-3.5 font-bold text-white hover:bg-[#d12f70]">
              Start 14-day free trial
            </button>
            <p className="mt-3 text-center text-xs text-slate-400">30-day money-back guarantee · cancel anytime</p>
          </form>
        )}
      </div>
    </div>
  );
}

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
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-4 sm:items-center" role="presentation" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="w-full max-w-md border-2 border-ink bg-sheet p-6 shadow-[10px_10px_0_#ffc531]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="checkout-title" className="font-display text-2xl font-extrabold">
              {plan.name} plan
            </h2>
            <p className="text-sm text-ink-soft">Demo checkout — no payment is taken.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close checkout dialog" className="rounded-sm border-2 border-ink px-2 py-1 font-bold hover:bg-signal">
            ✕
          </button>
        </div>

        {reference ? (
          <div className="mt-6" role="status">
            <p className="border-2 border-ink bg-signal px-4 py-3 font-bold">
              You&apos;re on the list, {email.trim()}.
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between border-b border-dashed border-ink/30 pb-2"><dt className="text-ink-soft">Plan</dt><dd className="font-bold">{plan.name}</dd></div>
              <div className="flex justify-between border-b border-dashed border-ink/30 pb-2"><dt className="text-ink-soft">Billing</dt><dd className="font-bold">{period === "yearly" ? "Yearly (12 months)" : "Monthly"}</dd></div>
              <div className="flex justify-between border-b border-dashed border-ink/30 pb-2"><dt className="text-ink-soft">Demo total</dt><dd className="font-mono font-bold">{formatINR(total)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-soft">Reference</dt><dd className="font-mono font-bold">{reference}</dd></div>
            </dl>
            <p className="mt-4 text-xs text-ink-soft">
              This is a concept redesign. A production checkout would create the account, register the
              domain and charge the card server-side.
            </p>
            <button type="button" onClick={onClose} className="mt-5 w-full rounded-sm bg-ink py-3 font-bold text-paper hover:bg-cobalt">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5">
            <fieldset>
              <legend className="text-sm font-bold">Billing period</legend>
              <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Billing period">
                {(["monthly", "yearly"] as BillingPeriod[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="radio"
                    aria-checked={period === p}
                    onClick={() => onPeriodChange(p)}
                    className={`rounded-sm border-2 border-ink px-3 py-2.5 text-sm font-bold ${period === p ? "bg-signal" : "bg-sheet hover:bg-paper"}`}
                  >
                    {p === "monthly" ? "Monthly" : "Yearly"} · <span className="font-mono">{formatINR(priceFor(plan, p))}/mo</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <p className="mt-4 flex items-baseline justify-between border-t-2 border-ink pt-4">
              <span className="text-sm font-medium text-ink-soft">Total due today (demo)</span>
              <span className="font-mono text-xl font-bold">{formatINR(total)}</span>
            </p>

            <label htmlFor="checkout-email" className="mt-4 block text-sm font-bold">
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
              className="mt-1.5 w-full rounded-sm border-2 border-ink px-3.5 py-3 text-base"
            />
            {error && (
              <p id="checkout-error" role="alert" className="mt-2 text-sm font-bold text-red-800">
                {error}
              </p>
            )}

            <button type="submit" className="mt-5 w-full rounded-sm bg-cobalt py-3.5 font-bold text-white hover:bg-cobalt-deep">
              Start 14-day free trial
            </button>
            <p className="mt-3 text-center text-xs text-ink-soft">30-day money-back guarantee · cancel anytime</p>
          </form>
        )}
      </div>
    </div>
  );
}

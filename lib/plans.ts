export type BillingPeriod = "monthly" | "yearly";

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthlyINR: number;
  yearlyMonthlyINR: number; // per-month price when billed yearly
  features: Array<{ label: string; included: boolean }>;
  highlighted?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "personal",
    name: "Personal",
    tagline: "For a first website, blog or portfolio.",
    monthlyINR: 279,
    yearlyMonthlyINR: 149,
    features: [
      { label: "1 website", included: true },
      { label: "Free domain for the first year", included: true },
      { label: "Weekly backups", included: true },
      { label: "Free SSL certificate", included: true },
      { label: "Standard support", included: true },
      { label: "Priority support", included: false },
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For growing stores and traffic-heavy sites.",
    monthlyINR: 449,
    yearlyMonthlyINR: 249,
    highlighted: true,
    features: [
      { label: "Unlimited websites", included: true },
      { label: "Free domain for the first year", included: true },
      { label: "Daily backups", included: true },
      { label: "Free SSL + LiteSpeed caching", included: true },
      { label: "Automated scaling suggestions", included: true },
      { label: "Priority support", included: true },
    ],
  },
];

export function priceFor(plan: Plan, period: BillingPeriod): number {
  return period === "yearly" ? plan.yearlyMonthlyINR : plan.monthlyINR;
}

export function formatINR(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

import { NextResponse } from "next/server";
import { PLANS } from "@/lib/plans";

/**
 * Legacy compatibility: the 2022 template shipped /api/hello returning
 * `{ name: "John Doe" }`. Keep the field so old callers don't break, and add
 * useful data alongside it.
 */
export function GET() {
  return NextResponse.json({
    name: "John Doe",
    service: "hostinger-redesign",
    plans: PLANS.map((p) => p.name),
    endpoints: ["/api/plans", "/api/domain?q=example"],
  });
}

import { NextResponse } from "next/server";
import { checkDomain, normalizeDomainName, validateDomainName } from "@/lib/domain";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("q") ?? "";
  const name = normalizeDomainName(raw);
  const validationError = validateDomainName(name);

  if (validationError) {
    return NextResponse.json(
      { error: validationError, query: name },
      { status: 400 },
    );
  }

  const source = process.env.DOMAIN_REGISTRAR_API_KEY
    ? "registrar (configured key present — still using demo-seed logic in this rebuild)"
    : "demo-seed";

  return NextResponse.json({
    query: name,
    source,
    disclaimer: "Deterministic demo availability, not a live registrar lookup.",
    results: checkDomain(name),
  });
}

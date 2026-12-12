/**
 * Deterministic demo domain checker.
 *
 * The 2022 original submitted its domain form to `action="#"` and never
 * answered. This rebuild answers honestly: the same name always yields the
 * same result (seeded hash), the UI and API label it "demo-seed", and no
 * real registrar lookup or payment happens. Swap `checkDomain` for a real
 * registrar API call server-side when a key is available.
 */

export interface DomainResult {
  domain: string;
  extension: string;
  available: boolean;
  priceINR: number;
  premium: boolean;
}

export const EXTENSIONS: Array<{ ext: string; priceINR: number }> = [
  { ext: ".com", priceINR: 999 },
  { ext: ".in", priceINR: 499 },
  { ext: ".online", priceINR: 299 },
  { ext: ".store", priceINR: 349 },
  { ext: ".live", priceINR: 449 },
  { ext: ".info", priceINR: 399 },
];

const RESERVED = new Set([
  "hostinger",
  "google",
  "facebook",
  "amazon",
  "apple",
  "microsoft",
  "localhost",
  "admin",
  "login",
  "support",
]);

export function normalizeDomainName(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\.[a-z]{2,}$/, "")
    .replace(/[^a-z0-9-]/g, "");
}

export function validateDomainName(name: string): string | null {
  if (name.length < 2) return "Enter at least 2 characters (letters, numbers or hyphens).";
  if (name.length > 63) return "Domain names can be at most 63 characters.";
  if (!/^[a-z0-9-]+$/.test(name)) return "Use only letters, numbers and hyphens.";
  if (name.startsWith("-") || name.endsWith("-")) return "A domain cannot start or end with a hyphen.";
  return null;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function checkDomain(rawName: string): DomainResult[] {
  const name = normalizeDomainName(rawName);
  const premium = name.length <= 4;
  const reserved = RESERVED.has(name);
  return EXTENSIONS.map(({ ext, priceINR }, index) => {
    const taken = reserved || hashString(`${name}${ext}`) % 4 === index % 4;
    const base = premium ? priceINR * 6 : priceINR;
    return {
      domain: `${name}${ext}`,
      extension: ext,
      available: !taken,
      priceINR: base,
      premium: premium && !taken,
    };
  });
}

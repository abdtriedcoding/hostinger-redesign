import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hostinger redesign — put your name on the map",
  description:
    "A concept hosting landing page rebuilt from scratch: claim a domain on the plot map, compare Personal and Business plans in a registry ledger, inspect the blueprint control panel, and read the fine print. Demo only — no payments, no real registrations.",
  openGraph: {
    title: "Put your name on the map — Hostinger redesign",
    description:
      "Hosting plans from ₹149/mo billed yearly, free domain + SSL, and a 30-day money-back guarantee. Concept rebuild — not affiliated with Hostinger.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${archivo.variable} ${plexMono.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hostinger redesign — web hosting that puts your site in motion",
  description:
    "A modern, accessible rebuild of a 2022 Hostinger concept landing page: hosting plans with a working monthly/yearly toggle, live demo domain search, a control-panel preview, testimonials and a 30-day money-back guarantee.",
  openGraph: {
    title: "Hostinger redesign — savings to set your website in motion",
    description:
      "Hosting plans from ₹149/mo billed yearly, free domain + SSL, LiteSpeed speed and 24/7 support. Concept rebuild — not affiliated with Hostinger.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

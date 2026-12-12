import { PlotMark } from "./Navbar";

const COLUMNS: Array<{ title: string; links: Array<[string, string]> }> = [
  {
    title: "Hosting",
    links: [
      ["Web hosting plans", "#pricing"],
      ["Why here", "#features"],
      ["Control panel", "#panel"],
      ["Money-back guarantee", "#guarantee"],
    ],
  },
  {
    title: "Domain",
    links: [
      ["Domain name search", "#domain"],
      ["Pricing", "#pricing"],
      ["Claim a plot", "#domain"],
      ["Small print", "#faq-heading"],
    ],
  },
  {
    title: "Information",
    links: [
      ["The route to scale", "#panel"],
      ["Reports from the plots", "#testimonials-title"],
      ["Payment methods", "#pricing"],
      ["FAQ", "#faq-heading"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About this redesign", "#top"],
      ["The map, again", "#top"],
      ["Features legend", "#features"],
      ["See plans", "#pricing"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2.5">
              <PlotMark />
              <span className="font-display text-xl font-extrabold">Hostinger</span>
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-paper/70">
              A concept redesign of a web hosting landing page, drawn as a map of plots
              you can claim. Not affiliated with Hostinger International.
            </p>
            <a href="#domain" className="mt-6 inline-block rounded-sm bg-signal px-5 py-3 font-bold text-ink hover:bg-paper">
              Chat to a human (demo)
            </a>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={`Footer — ${column.title}`}>
              <h2 className="font-display font-bold">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-paper/75 hover:text-signal hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-paper/25 py-6 text-sm text-paper/60 sm:flex-row">
          <p>
            Concept redesign by <strong className="text-signal">Abdullah</strong> — originally 2022, redrawn 2026.
          </p>
          <p>Demo only: no payments, no domain registrations, no real accounts.</p>
        </div>
      </div>
      <p aria-hidden="true" className="pointer-events-none -mb-[0.23em] select-none text-center font-display text-[19vw] font-extrabold leading-none text-paper/10">
        Hostinger
      </p>
    </footer>
  );
}

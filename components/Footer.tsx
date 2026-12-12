const COLUMNS: Array<{ title: string; links: Array<[string, string]> }> = [
  {
    title: "Hosting",
    links: [
      ["Web hosting plans", "#pricing"],
      ["VPS & features", "#features"],
      ["Control panel", "#panel"],
      ["Money-back guarantee", "#guarantee"],
    ],
  },
  {
    title: "Domain",
    links: [
      ["Domain name search", "#domain"],
      ["Pricing", "#pricing"],
      ["Claim a name", "#domain"],
      ["FAQ", "#faq-heading"],
    ],
  },
  {
    title: "Information",
    links: [
      ["Migrate to us", "#features"],
      ["Testimonials", "#testimonials-heading"],
      ["Payment methods", "#pricing"],
      ["FAQ", "#faq-heading"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About this redesign", "#top"],
      ["Control panel tour", "#panel"],
      ["Highlights", "#features"],
      ["Get started", "#pricing"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-violet-100 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2">
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-lg bg-[#673de6] text-lg font-black text-white">H</span>
              <span className="text-xl font-extrabold text-[#673de6]">Hostinger</span>
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-slate-600">
              A concept redesign of a web hosting landing page — rebuilt in Next.js 16 with
              TypeScript and Tailwind CSS v4. Not affiliated with Hostinger International.
            </p>
            <a href="#domain" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#673de6] px-5 py-3 font-semibold text-white hover:bg-[#4b1fc4]">
              <span aria-hidden="true">💬</span> Start live chat (demo)
            </a>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={`Footer — ${column.title}`}>
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#1d1d2b]">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="font-medium text-[#be185d] hover:text-[#673de6] hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <hr className="my-10 border-slate-200" />
        <div className="flex flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>
            Concept redesign by <strong className="text-[#be185d]">Abdullah</strong> — originally 2022, rebuilt 2026.
          </p>
          <p>Demo only: no payments, no domain registrations, no real accounts.</p>
        </div>
      </div>
    </footer>
  );
}

import DashboardMock from "./DashboardMock";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="overflow-hidden bg-gradient-to-b from-[#f2effe] via-white to-white pt-24 sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24">
        <div className="rise">
          <p className="font-bold uppercase tracking-widest text-[#be185d]">hostinger.example</p>
          <h1 id="hero-heading" className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-[#1d1d2b] sm:text-5xl">
            Savings to set your <span className="text-[#e93d82]">website</span> in motion
          </h1>
          <p className="mt-5">
            <span className="align-top text-2xl font-bold text-[#1d1d2b]">₹</span>
            <span className="text-6xl font-extrabold tracking-tight text-[#1d1d2b]">149.00</span>
            <span className="ml-1 text-lg font-semibold text-slate-500">/mo</span>
            <span className="ml-3 rounded-full bg-[#673de6] px-2.5 py-1 align-middle text-xs font-bold text-white">billed yearly</span>
          </p>
          <p className="mt-2 text-sm font-medium text-slate-500" aria-label="Rated 4.5 out of 5 stars">
            <span aria-hidden="true" className="text-amber-500">★★★★☆</span> 4.5/5 from customer reviews
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            Get things moving with a free domain, lifetime SSL and DDoS protection included
            with a four-year subscription — now with a working domain search, honest pricing
            toggle and accessible checkout preview below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" className="inline-flex items-center gap-2 rounded-lg bg-[#673de6] px-6 py-3.5 font-bold text-white shadow-lg shadow-violet-200 hover:bg-[#4b1fc4]">
              <span aria-hidden="true">⚡</span> Get started
            </a>
            <a href="#domain" className="inline-flex items-center rounded-lg border-2 border-[#673de6] bg-white px-6 py-3.5 font-bold text-[#673de6] hover:bg-violet-50">
              Find your domain
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-slate-600">
            {["30-day money-back guarantee", "Free SSL included", "24/7 support"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="text-emerald-600">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rise">
          <DashboardMock />
          <p className="mt-3 text-center text-xs text-slate-400">
            Control-panel preview built with CSS — replaces the original&apos;s dead hot-linked screenshot.
          </p>
        </div>
      </div>

      <div className="border-y border-violet-100 bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            ["2M+", "customers worldwide"],
            ["99.9%", "uptime guarantee"],
            ["0.42s", "median load time"],
            ["24/7/365", "expert support"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="order-2 text-sm font-medium text-slate-500">{label}</dt>
              <dd className="order-1 text-3xl font-extrabold text-[#673de6]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

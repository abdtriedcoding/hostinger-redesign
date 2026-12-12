/**
 * DOM/CSS control-panel mock. Replaces the original's hot-linked dashboard
 * screenshot (cdn.rareblocks.xyz — DNS no longer resolves) and autoplay
 * videos (assets.hostinger.com — 404) with something that always renders.
 */
export default function DashboardMock({ compact = false }: { compact?: boolean }) {
  const bars = [38, 55, 42, 68, 52, 80, 64, 92];
  return (
    <div
      role="img"
      aria-label="Illustration of the hosting control panel showing website traffic rising, an SSL certificate active, and one-click WordPress installed."
      className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-2xl shadow-violet-200/60"
    >
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-500">
          hpanel.example.com — my-first-website
        </span>
      </div>
      <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-[110px_1fr] sm:grid-cols-[150px_1fr]"}`}>
        <div className="hidden border-r border-slate-100 bg-[#1d1d2b] p-3 text-[11px] font-semibold text-slate-300 sm:block" aria-hidden="true">
          <p className="mb-3 px-1 text-white">hPanel</p>
          {["Dashboard", "Websites", "Domains", "SSL", "Backups", "Settings"].map((item, i) => (
            <p key={item} className={`rounded px-2 py-1.5 ${i === 0 ? "bg-[#673de6] text-white" : ""}`}>
              {item}
            </p>
          ))}
        </div>
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold text-[#1d1d2b]">Your website is live</p>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              SSL active · 99.9% uptime
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[
              ["0.42s", "Load time"],
              ["18,240", "Visits / mo"],
              ["100%", "Speed score"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl bg-violet-50 px-2 py-3">
                <p className="text-base font-extrabold text-[#673de6] sm:text-lg">{value}</p>
                <p className="text-[11px] font-medium text-slate-500">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4" aria-hidden="true">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">Visitors — last 8 weeks</p>
            <div className="flex h-20 items-end gap-1.5 sm:h-24">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="bar-grow flex-1 rounded-t bg-gradient-to-t from-[#673de6] to-[#e93d82]"
                  style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }}
                />
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
            {["WordPress installed", "Daily backup on", "CDN enabled"].map((chip) => (
              <span key={chip} className="rounded-full border border-violet-100 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                ✓ {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

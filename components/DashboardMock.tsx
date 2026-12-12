/**
 * Control panel drawn as a blueprint sheet: cobalt ground, white linework,
 * surveyor annotations. Replaces the original's dead hot-linked screenshot
 * (cdn.rareblocks.xyz) and the first rebuild's SaaS dashboard card alike.
 */
export default function DashboardMock() {
  const bars = [38, 55, 42, 68, 52, 80, 64, 92];
  return (
    <figure className="border-2 border-ink bg-cobalt text-white shadow-[10px_10px_0_#16211d]">
      <div className="flex items-center justify-between border-b border-white/40 px-5 py-3" aria-hidden="true">
        <span className="font-mono text-xs">hpanel.example.com / my-first-website</span>
        <span className="font-mono text-xs opacity-80">Sheet A-101</span>
      </div>
      <div
        role="img"
        aria-label="Blueprint of the hosting control panel showing website traffic rising over eight weeks, an active SSL certificate, and one-click WordPress installed."
        className="grid sm:grid-cols-[170px_1fr]"
      >
        <div className="hidden border-r border-dashed border-white/50 p-4 font-mono text-[12px] leading-loose sm:block" aria-hidden="true">
          <p className="mb-2 font-semibold">hPanel</p>
          {["Dashboard", "Websites", "Domains", "SSL", "Backups", "Settings"].map((item, i) => (
            <p key={item} className={i === 0 ? "bg-signal px-2 font-semibold text-ink" : "px-2 opacity-85"}>
              {item}
            </p>
          ))}
        </div>
        <div className="p-5">
          <p className="flex flex-wrap items-center gap-2 font-display text-lg font-bold">
            Your website is live
            <span className="rounded-sm bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">SSL active</span>
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ["0.42s", "load time"],
              ["18,240", "visits / month"],
              ["100%", "speed score"],
            ].map(([value, label]) => (
              <div key={label} className="border border-white/50 p-3 text-center">
                <p className="font-mono text-base font-semibold sm:text-lg">{value}</p>
                <p className="text-[11px] opacity-80">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-5" aria-hidden="true">
            <p className="mb-2 font-mono text-[11px] opacity-80">visitors, last 8 weeks — drawn to scale, roughly</p>
            <div className="flex h-20 items-end gap-1.5 sm:h-24">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="bar-grow flex-1 bg-signal"
                  style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-dashed border-white/50 px-5 py-3 font-mono text-xs opacity-90">
        Annotations: WordPress installed · daily backup on · CDN enabled · do not fold, spindle, or migrate carelessly.
      </figcaption>
    </figure>
  );
}

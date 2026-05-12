export function MarqueeSection() {
  const items = 'NEXUS — WEAR THE FUTURE — SS2026 — QUANTUM SERIES — LIMITED EDITION — ';
  const repeated = items.repeat(4);

  return (
    <section className="overflow-hidden border-y border-border py-6">
      {/* Row 1 — scrolls left */}
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee-left flex shrink-0">
          <span className="font-editorial text-display-md font-light text-chrome/20 px-4">
            {repeated}
          </span>
          <span className="font-editorial text-display-md font-light text-chrome/20 px-4">
            {repeated}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 h-px bg-gradient-to-r from-transparent via-electric/20 to-transparent" />

      {/* Row 2 — scrolls right */}
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee-right flex shrink-0">
          <span className="font-mono text-label text-neon/30 px-4">
            {repeated}
          </span>
          <span className="font-mono text-label text-neon/30 px-4">
            {repeated}
          </span>
        </div>
      </div>
    </section>
  );
}

const ITEMS = [
  "Import",
  "Export",
  "Sourcing",
  "Inspection",
  "Documentation",
  "Logistics",
  "Delivery",
  "Drive Beyond Borders",
];

/**
 * Infinite champagne marquee divider under the hero. Pure CSS animation
 * (collapsed by the global reduced-motion rule); the duplicate run is
 * aria-hidden so assistive tech hears the sequence once.
 */
export function MarqueeBand() {
  const run = (
    <span aria-hidden="true" className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="mx-6 font-display text-lg italic tracking-wide text-champagne-light sm:text-xl">
            {item}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-champagne/70" />
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden border-b border-champagne/20 bg-obsidian py-4" aria-label={ITEMS.join(", ")}>
      <div className="animate-marquee flex w-max">
        <span className="flex shrink-0 items-center">
          {ITEMS.map((item) => (
            <span key={item} className="flex items-center">
              <span className="mx-6 font-display text-lg italic tracking-wide text-champagne-light sm:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-champagne/70" aria-hidden="true" />
            </span>
          ))}
        </span>
        {run}
      </div>
    </div>
  );
}

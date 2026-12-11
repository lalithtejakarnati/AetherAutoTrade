import Link from "next/link";

/**
 * Process — import/export steps (server component).
 * Step counts and sequence only: no promised durations or timelines, since
 * shipping and customs times depend on the route. That is stated plainly
 * in the section rather than hidden in fine print.
 */
const PROCESS_STEPS = [
  {
    number: "01",
    title: "Tell us what you're moving",
    text: "Buying abroad or selling into another market — share the vehicle (or what you're looking for), the origin and destination, and your budget range. We confirm what's involved for that specific move.",
  },
  {
    number: "02",
    title: "Source, check, and agree the numbers",
    text: "We identify the vehicle through international channels, arrange condition and documentation checks, and agree an itemised price covering the vehicle, transport and local charges.",
  },
  {
    number: "03",
    title: "Paperwork, shipping and customs",
    text: "Export and import documentation is prepared for both markets, duties and taxes for the destination are confirmed before dispatch, and transport is booked with insurance arranged.",
  },
  {
    number: "04",
    title: "Arrival and handover",
    text: "On arrival we guide you through registration requirements and hand over the vehicle with its document pack — title, shipping and compliance papers together in one place.",
  },
] as const;

export function ProcessTimeline() {
  return (
    <section className="section section-ivory" aria-labelledby="process-heading">
      <div className="container-aether">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Intro column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32" data-reveal>
              <span className="block h-px w-16 bg-[#C6A15B]" aria-hidden="true" />
              <p className="mt-5 font-body text-xs font-medium uppercase tracking-[0.35em] text-[#7c5a28]">
                How it works
              </p>
              <h2
                id="process-heading"
                className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight text-obsidian md:text-5xl"
              >
                Four steps from
                <br />
                enquiry to
                <br />
                <span className="text-[#7c5a28]">keys in hand</span>
              </h2>
              <p className="mt-7 max-w-sm font-body leading-relaxed text-on-light-muted">
                One managed process whether you are importing or exporting,
                with a single point of contact throughout.
              </p>
              <p className="mt-5 max-w-sm border-l-2 border-[#C6A15B] pl-4 font-body text-sm leading-relaxed text-on-light-muted">
                Timings depend on route, port schedules and customs processing.
                Before you commit, we outline the expected timeline for your
                specific move — we don&apos;t quote generic days.
              </p>
              <p className="mt-7">
                <Link
                  href="#services"
                  className="group inline-flex items-center gap-2 font-body text-sm font-medium uppercase tracking-[0.2em] text-obsidian"
                >
                  Import &amp; export in detail
                  <span
                    className="inline-block transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              </p>
            </div>
          </div>

          {/* Steps on a vertical rail with oversized numerals */}
          <ol id="process-steps" className="relative lg:col-span-8">
            <span
              className="absolute bottom-2 left-[27px] top-2 w-px bg-obsidian/15 sm:left-[39px]"
              aria-hidden="true"
            />
            <span
              id="process-progress"
              className="absolute bottom-2 left-[27px] top-2 w-px origin-top bg-[#C6A15B] sm:left-[39px]"
              style={{ transform: "scaleY(0)" }}
              aria-hidden="true"
            />
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="group relative flex gap-6 py-8 first:pt-1 sm:gap-10">
                <span
                  className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/60 bg-white font-display text-base text-obsidian transition-colors duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B]/10 sm:h-20 sm:w-20 sm:text-xl"
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <div className="max-w-xl pt-1 sm:pt-4">
                  <h3 className="font-display text-2xl font-medium text-obsidian md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-body leading-relaxed text-on-light-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-obsidian/10 pt-10 sm:flex-row sm:items-center">
          <p className="font-display text-xl text-obsidian md:text-2xl">
            Ready when you are — tell us about the vehicle.
          </p>
          <Link href="#contact" className="btn btn-primary inline-flex items-center gap-2">
            Start an enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}

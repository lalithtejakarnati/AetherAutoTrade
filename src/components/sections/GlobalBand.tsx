import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";

/**
 * Cinematic cross-border band. Communicates international reach in
 * general terms only — no offices, partners or operating locations are
 * claimed (none are verified).
 */
export function GlobalBand() {
  return (
    <section aria-labelledby="global-heading" className="relative overflow-hidden bg-obsidian">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={publicAsset("/images/hero/hero-car.jpg")}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right opacity-50"
        />
        <span className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,12,14,0.94)_0%,rgba(11,12,14,0.55)_55%,rgba(11,12,14,0.75)_100%)]" />
      </div>
      <div className="container-aether relative py-28 sm:py-36" data-reveal>
        <span className="mb-6 block h-px w-16 bg-champagne" aria-hidden="true" />
        <p className="eyebrow text-champagne-light">Across borders</p>
        <h2
          id="global-heading"
          className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1.02] text-warm-ivory"
        >
          One market is never
          <br />
          the whole story.
        </h2>
        <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-warm-ivory/80">
          The right vehicle is rarely in the same country as the right buyer.
          We coordinate the search, the paperwork and the journey between
          them — market by market, vehicle by vehicle, with the terms agreed
          before anything moves.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#services" className="btn btn-primary inline-flex items-center justify-center">
            Explore our services
          </a>
          <a href="#contact" className="btn btn-secondary inline-flex items-center justify-center">
            Start an enquiry
          </a>
        </div>
      </div>
    </section>
  );
}

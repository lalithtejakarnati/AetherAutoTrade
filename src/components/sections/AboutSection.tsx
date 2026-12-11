import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";
import { companyConfig, companyHours } from "@/data/company";

const values = [
  {
    title: "Terms before commitment",
    copy: "What is paid, when, and what happens if plans change are agreed in writing before a vehicle moves — never assumed from a website.",
  },
  {
    title: "Honest timelines",
    copy: "Sourcing, shipping and customs each take the time they take. We outline realistic expectations for your specific route instead of quoting fixed dates.",
  },
  {
    title: "No invented credentials",
    copy: "This demonstration site makes no claims about licences, partnerships or track record. Real credentials will be shown when they can be verified.",
  },
  {
    title: "Market by market",
    copy: "Every import and export is different. We explain the checks, paperwork and costs that apply to your vehicle and destination, openly and in plain language.",
  },
];

/**
 * About Aether Auto Trade — positioning and working principles only.
 * Deliberately contains no founding date, headcount, locations, customer
 * numbers, awards or testimonials (none are verified).
 */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section section-ivory">
      <div className="container-aether">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-champagne-strong">About Aether Auto Trade</p>
            <h2 id="about-heading" className="mt-4">
              Trade, explained honestly.
            </h2>
            <p className="mt-6 font-body text-lg leading-relaxed text-graphite/90">
              Aether Auto Trade connects buyers and sellers with vehicles
              across international markets — from everyday essentials to
              extraordinary automobiles. We coordinate sourcing, inspections,
              documentation and logistics so a vehicle can move between
              countries with the paperwork understood at every step.
            </p>
            <p className="mt-4 font-body text-base leading-relaxed text-graphite/80">
              This site is a demonstration of how we present vehicles and
              services. The cars shown are sample entries, clearly labelled;
              the enquiry form records enquiries in server configuration
              rather than emailing them today, and says so plainly when you
              submit. We would rather understate than overstate.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-obsidian" data-reveal>
            <Image
              src={publicAsset("/images/vehicles/toyota-land-cruiser-2024.jpg")}
              alt="Photograph of a Toyota Land Cruiser 300 SUV"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="scale-[1.15] object-cover"
              data-parallax
            />
            <p className="absolute bottom-3 right-4 font-body text-[11px] uppercase tracking-widest text-warm-ivory/85">
              Demonstration example
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-px border border-graphite/15 bg-graphite/15 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {values.map((value) => (
            <li key={value.title} className="bg-warm-ivory p-6 sm:p-8">
              <h3 className="font-display text-2xl font-medium text-obsidian">
                {value.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-graphite/85">
                {value.copy}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-graphite/15 pt-6 font-body text-sm text-graphite/90">
          <span className="font-semibold uppercase tracking-widest text-champagne-strong">
            Demonstration contact details
          </span>
          <a href={`mailto:${companyConfig.email}`} className="underline-offset-4 hover:underline">
            {companyConfig.email}
          </a>
          <a
            href={`tel:+${companyConfig.whatsappNumber.replace(/\D/g, "")}`}
            className="underline-offset-4 hover:underline"
          >
            {companyConfig.whatsappNumber}
          </a>
          <span>{companyConfig.location}</span>
          <span>{companyHours}</span>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { Vehicle } from "@/types";
import {
  DEMONSTRATION_BADGE_LABEL,
  DEMONSTRATION_IMAGE_NOTE,
  vehicleCategories,
} from "@/data/vehicles";
import { scaleInVariants } from "@/lib/motion";

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}

/**
 * Editorial demonstration vehicle card. The whole card is not a link:
 * the photograph and the explicit "View details" control open the
 * detail overlay (button semantics, aria-haspopup="dialog"). No price,
 * mileage, availability or location is shown — every entry is a sample.
 */
export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  const categoryLabel =
    vehicleCategories.find((c) => c.slug === vehicle.category)?.label ??
    vehicle.category;
  const vehicleName = `${vehicle.year} ${vehicle.manufacturer} ${vehicle.model}`;
  const titleId = `vehicle-card-title-${vehicle.id}`;

  const specs: { label: string; value: string }[] = [
    { label: "Year", value: vehicle.year.toString() },
    { label: "Fuel", value: vehicle.fuelType },
    { label: "Gearbox", value: vehicle.transmission },
  ];

  return (
    <motion.article
      className="card group relative flex h-full flex-col overflow-hidden"
      initial="hidden"
      whileInView="visible"
      variants={scaleInVariants}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <button
        type="button"
        onClick={() => onSelect(vehicle)}
        aria-haspopup="dialog"
        aria-label={`View details for ${vehicleName}`}
        className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-inset"
      >
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/60 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full border border-champagne/50 bg-obsidian/85 px-3 py-1 font-body text-xs font-semibold uppercase tracking-wide text-champagne backdrop-blur-sm">
          {DEMONSTRATION_BADGE_LABEL}
        </span>
        <span className="absolute bottom-3 left-4 z-10 font-body text-[11px] font-medium uppercase tracking-widest text-warm-ivory/95">
          {categoryLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-2 flex flex-wrap items-baseline gap-x-3 font-body text-xs">
          <span className="font-semibold uppercase tracking-widest text-[#6e5636]">
            {vehicle.manufacturer}
          </span>
          <span className="uppercase tracking-wide text-graphite/70">
            {vehicle.origin}
          </span>
        </p>

        <h3
          id={titleId}
          className="mb-3 font-display text-2xl font-medium leading-snug text-obsidian"
        >
          {vehicleName}
        </h3>

        <dl className="mb-4 grid grid-cols-3 gap-3 border-y border-graphite/15 py-3">
          {specs.map((spec) => (
            <div key={spec.label} className="min-w-0">
              <dt className="font-body text-[11px] font-medium uppercase tracking-widest text-graphite/70">
                {spec.label}
              </dt>
              <dd
                className="truncate font-body text-sm font-medium text-obsidian"
                title={spec.value}
              >
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mb-4 font-body text-sm leading-relaxed text-graphite/80 line-clamp-2">
          {vehicle.description}
        </p>

        <p className="mb-5 border-l-2 border-champagne pl-3 font-body text-xs leading-relaxed text-graphite/75">
          Sample demonstration entry — not available for purchase.{" "}
          {DEMONSTRATION_IMAGE_NOTE}
        </p>

        <div className="mt-auto border-t border-graphite/15 pt-4">
          <button
            type="button"
            onClick={() => onSelect(vehicle)}
            aria-haspopup="dialog"
            aria-labelledby={titleId}
            className="inline-flex items-center gap-1 font-body text-sm font-semibold text-[#6e5636] transition-transform duration-300 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-strong"
          >
            View details
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

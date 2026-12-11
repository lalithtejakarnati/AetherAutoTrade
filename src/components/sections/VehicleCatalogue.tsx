"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Vehicle } from "@/types";
import { allVehicles, vehicleCategories } from "@/data/vehicles";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { VehicleOverlay } from "@/components/vehicle/VehicleOverlay";
import { AnimatePresence } from "motion/react";

type SortKey = "featured" | "year-desc" | "year-asc" | "name";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured order" },
  { value: "year-desc", label: "Newest models first" },
  { value: "year-asc", label: "Oldest models first" },
  { value: "name", label: "Name A–Z" },
];

export function VehicleCatalogue() {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [selected, setSelected] = useState<Vehicle | null>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const rows = allVehicles.filter((vehicle) => {
      if (category !== "all" && vehicle.category !== category) return false;
      if (!needle) return true;
      const haystack =
        `${vehicle.manufacturer} ${vehicle.model} ${vehicle.category} ${vehicle.fuelType}`.toLowerCase();
      return needle.split(/\s+/).every((token) => haystack.includes(token));
    });
    switch (sort) {
      case "year-desc":
        return [...rows].sort((a, b) => b.year - a.year);
      case "year-asc":
        return [...rows].sort((a, b) => a.year - b.year);
      case "name":
        return [...rows].sort((a, b) =>
          `${a.manufacturer} ${a.model}`.localeCompare(`${b.manufacturer} ${b.model}`),
        );
      default:
        return rows;
    }
  }, [category, query, sort]);

  const countFor = (slug: string) =>
    slug === "all"
      ? allVehicles.length
      : allVehicles.filter((v) => v.category === slug).length;

  return (
    <section id="vehicles" aria-labelledby="vehicles-heading" className="section section-ivory">
      <div className="container-aether">
        <p className="eyebrow text-champagne-strong">Demonstration collection</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6" data-reveal>
          <h2 id="vehicles-heading" className="max-w-2xl">
            Vehicles, presented honestly.
          </h2>
          <p className="max-w-md font-body text-base leading-relaxed text-graphite/85">
            A sample collection to show how Aether Auto Trade presents the
            vehicles we source internationally. Every entry is labelled —
            none is offered for sale, and no price or availability is shown.
          </p>
        </div>

        {/* Category tiles — select a category to filter the collection */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3" aria-label="Vehicle categories">
          {vehicleCategories.map((cat) => {
            const active = category === cat.slug;
            return (
              <li key={cat.slug}>
                <button
                  type="button"
                  onClick={() => setCategory(active ? "all" : cat.slug)}
                  aria-pressed={active}
                  className={`group relative block aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-strong ${
                    active ? "ring-2 ring-champagne-strong ring-offset-2" : ""
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" aria-hidden="true" />
                  <span className="absolute inset-x-0 bottom-0 p-4">
                    <span className="block font-display text-lg font-medium text-warm-ivory sm:text-2xl">
                      {cat.label}
                    </span>
                    <span className="mt-1 block font-body text-[10px] uppercase leading-relaxed tracking-wider text-warm-ivory/75 sm:text-xs sm:tracking-widest">
                      {cat.tagline} · {countFor(cat.slug)}{" "}
                      {countFor(cat.slug) === 1 ? "example" : "examples"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Filter controls */}
        <div className="mt-10 flex flex-col gap-4 border-y border-graphite/15 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <CategoryPill
              label="All vehicles"
              active={category === "all"}
              onClick={() => setCategory("all")}
            />
            {vehicleCategories.map((cat) => (
              <CategoryPill
                key={cat.slug}
                label={cat.label}
                active={category === cat.slug}
                onClick={() => setCategory(cat.slug)}
              />
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="vehicle-search">
              Search vehicles
            </label>
            <input
              id="vehicle-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search make or model…"
              className="input w-full sm:w-56"
            />
            <label className="sr-only" htmlFor="vehicle-sort">
              Sort vehicles
            </label>
            <select
              id="vehicle-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="input w-full sm:w-52"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p aria-live="polite" className="mt-6 font-body text-sm text-graphite/75">
          Showing {filtered.length} of {allVehicles.length} demonstration vehicles
          {category !== "all"
            ? ` in ${vehicleCategories.find((c) => c.slug === category)?.label ?? category}`
            : ""}
          .
        </p>

        {filtered.length > 0 ? (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((vehicle) => (
              <li key={vehicle.id}>
                <VehicleCard vehicle={vehicle} onSelect={setSelected} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 border border-dashed border-graphite/30 bg-white/60 p-10 text-center">
            <h3 className="font-display text-2xl font-medium text-obsidian">No demonstration vehicles match</h3>
            <p className="mx-auto mt-3 max-w-md font-body text-sm leading-relaxed text-graphite/80">
              Try a different search term, or tell us what you are looking for —
              the models above are examples, and our sourcing covers far more.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
              className="btn btn-editorial mt-6 text-sm"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <VehicleOverlay
            key={selected.id}
            vehicle={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function CategoryPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 font-body text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-strong ${
        active
          ? "border-obsidian bg-obsidian font-semibold text-warm-ivory"
          : "border-graphite/30 bg-transparent font-medium text-graphite hover:border-graphite/60"
      }`}
    >
      {label}
    </button>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { motion } from "motion/react";
import { backdropVariants, modalVariants } from "@/lib/motion";
import type { Vehicle } from "@/types";
import {
  DEMONSTRATION_BADGE_LABEL,
  DEMONSTRATION_IMAGE_NOTE,
  DEMONSTRATION_LISTING_NOTE,
  vehicleCategories,
} from "@/data/vehicles";

interface VehicleOverlayProps {
  vehicle: Vehicle;
  onClose: () => void;
}

/**
 * Full-screen vehicle detail overlay (replaces the /vehicles/[id] page).
 * Focus trap, Escape/backdrop close, body scroll-lock and focus restore
 * follow the mobile-navigation precedent in Navigation.tsx.
 */
export function VehicleOverlay({ vehicle, onClose }: VehicleOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus?.();
    };
  }, [onClose]);

  const categoryLabel =
    vehicleCategories.find((c) => c.slug === vehicle.category)?.label ??
    vehicle.category;
  const vehicleName = `${vehicle.manufacturer} ${vehicle.model}`;
  const titleId = `vehicle-overlay-title-${vehicle.id}`;

  const specRows: { label: string; value: string }[] = [
    { label: "Model year", value: vehicle.year.toString() },
    { label: "Category", value: categoryLabel },
    { label: "Fuel", value: vehicle.fuelType },
    { label: "Gearbox", value: vehicle.transmission },
    { label: "Drive", value: vehicle.drivetrain },
    { label: "Engine", value: vehicle.power },
    { label: "Origin", value: vehicle.origin },
  ];

  const handleEnquire = () => {
    window.dispatchEvent(
      new CustomEvent("aether:enquire-vehicle", {
        detail: { vehicleName: `${vehicle.year} ${vehicleName}` },
      }),
    );
    onClose();
  };

  return (
    <motion.div
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[500] flex items-end justify-center bg-obsidian/80 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-warm-ivory shadow-2xl sm:rounded-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian/80 text-warm-ivory backdrop-blur-sm transition-colors hover:bg-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-light"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-[16/9] overflow-hidden bg-obsidian">
          <Image
            src={vehicle.image}
            alt={vehicle.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-champagne/50 bg-obsidian/85 px-3 py-1 font-body text-xs font-semibold uppercase tracking-wide text-champagne backdrop-blur-sm">
            {DEMONSTRATION_BADGE_LABEL}
          </span>
        </div>

        <div className="p-6 sm:p-10">
          <p className="mb-2 font-body text-xs font-semibold uppercase tracking-widest text-champagne-strong">
            {vehicle.manufacturer} · {categoryLabel}
          </p>
          <h2
            id={titleId}
            className="font-display text-4xl font-medium leading-tight text-obsidian sm:text-5xl"
          >
            {vehicleName}
          </h2>

          <p className="mt-5 border-l-2 border-champagne pl-4 font-body text-sm leading-relaxed text-graphite/85">
            {DEMONSTRATION_LISTING_NOTE} {DEMONSTRATION_IMAGE_NOTE}
          </p>

          <p className="mt-6 font-body text-base leading-relaxed text-graphite/90">
            {vehicle.description}
          </p>

          <h3 className="mt-8 font-display text-2xl font-medium text-obsidian">
            About this model
          </h3>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
            {specRows.map((row) => (
              <div key={row.label} className="border-t border-graphite/15 pt-3">
                <dt className="font-body text-[11px] font-medium uppercase tracking-widest text-graphite/70">
                  {row.label}
                </dt>
                <dd className="mt-1 font-body text-sm font-medium text-obsidian">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 font-display text-2xl font-medium text-obsidian">
            Highlights
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {vehicle.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2 font-body text-sm leading-relaxed text-graphite/90"
              >
                <span aria-hidden="true" className="mt-[9px] h-1 w-4 shrink-0 bg-champagne" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 border-t border-graphite/15 pt-6 sm:flex-row sm:items-center">
            <a
              href="#contact"
              onClick={handleEnquire}
              className="btn btn-primary inline-flex items-center justify-center"
            >
              Enquire about this model
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-editorial inline-flex items-center justify-center text-sm"
            >
              Back to vehicles
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

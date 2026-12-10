"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Truck, Shield } from "lucide-react";
import type { Vehicle } from "@/types";
import { vehicleCategories } from "@/data/vehicles";
import { scaleInVariants } from "@/lib/motion";

interface VehicleCardProps {
  vehicle: Vehicle;
  variant?: "featured" | "grid";
  priority?: boolean;
}

export function VehicleCard({
  vehicle,
  variant = "grid",
  priority = false,
}: VehicleCardProps) {
  const statusColors: Record<Vehicle["status"], string> = {
    Available: "text-green-400",
    "In Transit": "text-champagne",
    Reserved: "text-amber-400",
  };

  const statusBg: Record<Vehicle["status"], string> = {
    Available: "bg-green-400/10",
    "In Transit": "bg-champagne/10",
    Reserved: "bg-amber-400/10",
  };

  return (
    <motion.article
      className={`card group relative overflow-hidden ${
        variant === "featured" ? "flex flex-col h-full" : ""
      }`}
      initial="hidden"
      whileInView="visible"
      variants={scaleInVariants}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ y: -4, boxShadow: "var(--shadow-glow)" }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Link
        href={`/vehicles/${vehicle.id}`}
        className="block relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory rounded-lg overflow-hidden"
        aria-labelledby={`vehicle-card-title-${vehicle.id}`}
      >
        <div className="aspect-[4/3] relative overflow-hidden">
          <motion.div
            className="absolute inset-0 transition-transform duration-700 ease-out"
            whileHover={{ scale: 1.03 }}
          >
            <Image
              src={vehicle.image}
              alt={vehicle.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              priority={priority}
            />
          </motion.div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent"
            aria-hidden="true"
          />

          {/* Status badge */}
          <div className="absolute top-4 left-4 z-10">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-body ${statusColors[vehicle.status]} ${statusBg[vehicle.status]} border border-current/20`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"
                  aria-hidden="true"
                ></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-current" aria-hidden="true"></span>
              </span>
              {vehicle.status}
            </span>
          </div>

          {/* Demo badge */}
          {vehicle.isDemo && (
            <div className="absolute top-4 right-4 z-10">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-body text-champagne bg-champagne/10 border border-champagne/20">
                Demonstration
              </span>
            </div>
          )}
        </div>

        <div className="p-5 relative z-10 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-body text-xs uppercase tracking-widest text-champagne font-medium">
              {vehicleCategories.find((c) => c.slug === vehicle.category)?.label ?? vehicle.category}
            </span>
            <span className="font-body text-xs text-muted-grey uppercase tracking-wide">
              {vehicle.origin}
            </span>
          </div>

          <h3
            id={`vehicle-card-title-${vehicle.id}`}
            className="font-display text-xl md:text-2xl font-medium text-obsidian mb-1 group-hover:text-champagne transition-colors"
          >
            {vehicle.year} {vehicle.manufacturer} {vehicle.model}
          </h3>

          <div className="flex items-center gap-4 text-sm font-body text-muted-grey mb-3">
            <span className="flex items-center gap-1">
              <Truck className="h-4 w-4" aria-hidden="true" />
              {vehicle.fuelType}
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4" aria-hidden="true" />
              {vehicle.transmission}
            </span>
          </div>

          <p className="font-body text-muted-grey line-clamp-2 mb-4 flex-1">
            {vehicle.description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 mb-4 border-t border-border pt-4" role="list" aria-label="Key highlights">
            {vehicle.highlights.slice(0, 3).map((highlight, i) => (
              <li key={i} className="flex items-start gap-2 text-sm font-body text-muted-grey">
                <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-champagne" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <span className="font-display text-xl font-medium text-champagne">
              {vehicle.power}
            </span>
            <motion.div
              className="inline-flex items-center gap-1 text-champagne font-body text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              whileHover={{ x: 4 }}
            >
              <span>Explore</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
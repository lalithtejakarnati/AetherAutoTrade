"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { featuredVehicles } from "@/data/vehicles";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { staggerFadeUpVariants } from "@/lib/motion";

export function FeaturedVehicles() {
  return (
    <section className="section section-ivory" aria-labelledby="featured-heading">
      <div className="container-aether">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div>
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Featured Inventory
            </span>
            <motion.h2
              id="featured-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-obsidian mt-4 mb-2"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Vehicles Ready for
              <br />
              <span className="text-champagne">Immediate Delivery</span>
            </motion.h2>
          </div>
          <motion.div
            className="mt-4 md:mt-0"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <Link
              href="/vehicles"
              className="btn btn-secondary inline-flex items-center gap-2"
            >
              Browse All Vehicles
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid-auto-fit md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          role="list"
          aria-label="Featured vehicles"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuredVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              role="listitem"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: `${index * 100}ms` }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <VehicleCard vehicle={vehicle} variant="featured" priority={index === 0} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
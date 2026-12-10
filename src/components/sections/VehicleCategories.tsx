"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { vehicleCategories } from "@/data/vehicles";
import { staggerFadeUpVariants } from "@/lib/motion";

export function VehicleCategories() {
  return (
    <section className="section section-dark" aria-labelledby="categories-heading">
      <div className="container-aether">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="font-body text-sm text-champagne uppercase tracking-wider">
            Our Collection
          </span>
          <motion.h2
            id="categories-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mt-4 mb-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "100ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Curated Categories for
            <br />
            <span className="text-champagne">Every Journey</span>
          </motion.h2>
          <motion.p
            className="font-body text-lg text-on-dark-muted leading-relaxed"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            We work across luxury, sports, SUV, electric, commercial, and sedan
            categories — each curated for specific markets and use cases. Click any
            category to explore available vehicles.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid-auto-fit"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          role="list"
          aria-label="Vehicle categories"
          viewport={{ once: true, margin: "-100px" }}
        >
          {vehicleCategories.map((category, index) => (
            <motion.div
              key={category.slug}
              className="card-dark group relative overflow-hidden"
              role="listitem"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: `${index * 100}ms` }}
              whileHover={{ y: -8, boxShadow: "var(--shadow-glow)" }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <Link
                href={`/vehicles?category=${category.slug}`}
                className="block relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian rounded-lg"
                aria-label={`View ${category.label} — ${category.tagline}`}
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 transition-transform duration-700 ease-out"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-obsidian/10 group-hover:bg-obsidian/0 transition-opacity duration-300" aria-hidden="true" />
                </div>

                <div className="p-6 relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <motion.span
                      className="font-body text-xs uppercase tracking-widest text-champagne font-medium"
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {category.tagline}
                    </motion.span>
                    <motion.div
                      className="flex items-center gap-1 text-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      whileHover={{ x: 4 }}
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-medium text-warm-ivory mb-2">
                    {category.label}
                  </h3>
                  <p className="font-body text-on-dark-muted line-clamp-2">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.item}
          style={{ transitionDelay: "400ms" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Link
            href="/vehicles"
            className="btn btn-secondary inline-flex items-center gap-2"
          >
            View All Vehicles
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
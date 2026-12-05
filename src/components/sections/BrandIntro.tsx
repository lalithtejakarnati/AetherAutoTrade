"use client";

import { motion } from "motion/react";
import { globeVariants, textRevealVariants } from "@/lib/motion";

export function BrandIntro() {
  return (
    <section className="section section-ivory" aria-labelledby="brand-intro-heading">
      <div className="container-aether">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian/5 border border-border mb-8"
            initial="hidden"
            whileInView="visible"
            variants={textRevealVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-text-muted uppercase tracking-wider">
              Global Vehicle Import & Export
            </span>
          </motion.div>

          <motion.h2
            id="brand-intro-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-obsidian mb-6"
            initial="hidden"
            whileInView="visible"
            variants={textRevealVariants.item}
            style={{ transitionDelay: "100ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Where Automotive
            <br />
            <span className="text-champagne">Excellence Meets</span>
            <br />
            Global Access
          </motion.h2>

          <motion.p
            className="font-body text-lg md:text-xl text-muted-grey max-w-2xl mx-auto mb-10 leading-relaxed"
            initial="hidden"
            whileInView="visible"
            variants={textRevealVariants.item}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Aether Auto Trade bridges continents to deliver exceptional vehicles
            to discerning clients worldwide. From sourcing rare collector cars to
            managing complex import compliance, we handle every detail so you
            simply drive.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-6"
            initial="hidden"
            whileInView="visible"
            variants={textRevealVariants.item}
            style={{ transitionDelay: "300ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div
              className="flex items-center gap-3 text-obsidian"
              initial="hidden"
              whileInView="visible"
              variants={globeVariants}
              viewport={{ once: true, margin: "-100px" }}
            >
              <svg
                className="w-6 h-6 text-champagne"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              <span className="font-body text-sm md:text-base font-medium">
                International Sourcing
              </span>
            </motion.div>
            <motion.div
              className="flex items-center gap-3 text-obsidian"
              initial="hidden"
              whileInView="visible"
              variants={globeVariants}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <svg
                className="w-6 h-6 text-champagne"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span className="font-body text-sm md:text-base font-medium">
                Compliance Management
              </span>
            </motion.div>
            <motion.div
              className="flex items-center gap-3 text-obsidian"
              initial="hidden"
              whileInView="visible"
              variants={globeVariants}
              style={{ transitionDelay: "200ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <svg
                className="w-6 h-6 text-champagne"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="font-body text-sm md:text-base font-medium">
                White-Glove Service
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
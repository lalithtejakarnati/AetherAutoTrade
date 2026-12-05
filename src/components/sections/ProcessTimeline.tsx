"use client";

import { motion } from "motion/react";
import { Search, FileCheck, Ship, KeyRound } from "lucide-react";
import { staggerFadeUpVariants } from "@/lib/motion";

const processSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Sourcing",
    description:
      "Tell us what you want. Our team identifies the best sources — auctions, dealer networks, and private collections — and secures the vehicle at the most competitive price.",
    duration: "2–5 days",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "Inspection & Compliance",
    description:
      "Independent multi-point inspection, verified service history, and full regulatory compliance review for your destination market. No surprises at the border.",
    duration: "3–7 days",
  },
  {
    number: "03",
    icon: Ship,
    title: "Freight & Customs",
    description:
      "Secured transport — RoRo, container, or air freight as appropriate. We manage shipping insurance, customs clearance, and duty optimization on your behalf.",
    duration: "2–8 weeks",
  },
  {
    number: "04",
    icon: KeyRound,
    title: "Delivery & Handover",
    description:
      "Door-to-door delivery to your address, or collection from our facility. Vehicle handover, documentation pack, and post-delivery support included.",
    duration: "Same day",
  },
];

export function ProcessTimeline() {
  return (
    <section className="section section-ivory" aria-labelledby="process-heading">
      <div className="container-aether">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="font-body text-sm text-champagne uppercase tracking-wider">
            How It Works
          </span>
          <motion.h2
            id="process-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-obsidian mt-4 mb-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "100ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Four Steps to
            <br />
            <span className="text-champagne">Keys in Your Hand</span>
          </motion.h2>
          <motion.p
            className="font-body text-lg text-muted-grey leading-relaxed"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            A transparent, managed process with a single point of contact from
            first enquiry to final handover.
          </motion.p>
        </motion.div>

        <motion.ol
          className="relative grid md:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          aria-label="Import process steps"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Connecting line — desktop only */}
          <div
            className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
            aria-hidden="true"
          />

          {processSteps.map((step, index) => (
            <motion.li
              key={step.number}
              className="relative flex flex-col items-center text-center md:items-start md:text-left"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: `${index * 120}ms` }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="relative mb-6">
                <motion.div
                  className="w-24 h-24 rounded-full bg-white border border-champagne/30 flex items-center justify-center relative z-10 shadow-soft"
                  whileHover={{ scale: 1.05, borderColor: "var(--color-champagne)" }}
                  transition={{ duration: 0.3 }}
                >
                  <step.icon className="h-9 w-9 text-champagne" aria-hidden="true" />
                </motion.div>
                <span className="absolute -top-2 -right-2 font-display text-4xl font-medium text-champagne/20 z-20" aria-hidden="true">
                  {step.number}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-display text-xl md:text-2xl font-medium text-obsidian">
                  {step.title}
                </h3>
              </div>

              <p className="font-body text-muted-grey text-sm leading-relaxed mb-3">
                {step.description}
              </p>

              <span className="inline-flex items-center px-3 py-1 rounded-full bg-champagne/10 text-champagne-dark font-body text-xs font-medium tracking-wide">
                {step.duration}
              </span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
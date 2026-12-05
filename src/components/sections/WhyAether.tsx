"use client";

import { motion } from "motion/react";
import { Shield, Globe, Award, Users, Truck, Lock } from "lucide-react";
import { staggerFadeUpVariants, scaleInVariants } from "@/lib/motion";

const whyAetherPoints = [
  {
    icon: Shield,
    title: "Regulatory Certainty",
    description:
      "We navigate the complexity of international homologation, type approval, emissions standards, and safety regulations for destination markets. Compliance is managed end-to-end.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description:
      "Access to Japanese auctions, European dealer groups, US wholesale channels, and Middle East premium stock through vetted source relationships.",
  },
  {
    icon: Award,
    title: "Concierge Standard",
    description:
      "One dedicated specialist manages your transaction end-to-end. Weekly updates, proactive communication, and a single point of accountability — not a ticketing system.",
  },
  {
    icon: Users,
    title: "Trusted by Collectors",
    description:
      "From private collectors to corporate fleets, our clients return because we deliver what we promise. References available on request — discretion assured.",
  },
  {
    icon: Truck,
    title: "Door-to-Door Logistics",
    description:
      "Collection, marine insurance, customs brokerage, inland transport, and final delivery — all arranged, tracked, and insured.",
  },
  {
    icon: Lock,
    title: "Secure Transactions",
    description:
      "Escrow-protected payments, verified seller identities, and legally binding agreements. Capital protection at every stage of the transaction.",
  },
];

export function WhyAether() {
  return (
    <section className="section section-dark relative" aria-labelledby="why-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-champagne)_0%,_transparent_60%)] opacity-5" aria-hidden="true" />
      <div className="container-aether relative">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="font-body text-sm text-champagne uppercase tracking-wider">
            Why Aether
          </span>
          <motion.h2
            id="why-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mt-4 mb-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "100ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            The Standard for
            <br />
            <span className="text-champagne">Global Automotive Trade</span>
          </motion.h2>
          <motion.p
            className="font-body text-lg text-muted-grey-light leading-relaxed"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            We do not simply move vehicles. We manage the entire chain of
            custody, compliance, and confidence — so you don't have to.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid-auto-fit md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          role="list"
          aria-label="Why choose Aether Auto Trade"
          viewport={{ once: true, margin: "-100px" }}
        >
          {whyAetherPoints.map((point, index) => (
            <motion.article
              key={point.title}
              role="listitem"
              className="card-dark p-8 group relative overflow-hidden"
              initial="hidden"
              whileInView="visible"
              variants={scaleInVariants}
              style={{ transitionDelay: `${index * 80}ms` }}
              whileHover={{ y: -6, boxShadow: "var(--shadow-glow)" }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-champagne to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="p-3 w-fit rounded-xl bg-champagne/10 text-champagne mb-6 group-hover:bg-champagne/20 transition-colors duration-300">
                  <point.icon className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl md:text-2xl font-medium text-warm-ivory mb-3">
                  {point.title}
                </h3>

                <p className="font-body text-muted-grey-light leading-relaxed">
                  {point.description}
                </p>
              </div>

              <div
                className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronRight, Globe, Shield, ArrowRightLeft } from "lucide-react";
import { staggerFadeUpVariants, slideInVariants } from "@/lib/motion";

const importExportPanels = [
  {
    id: "import",
    icon: Globe,
    title: "Global Vehicle Import",
    tagline: "Source anywhere. Deliver everywhere.",
    description:
      "Tell us the vehicle and the destination. We explain how sourcing from that market would work — including inspection, compliance and the likely landed cost — before you agree to anything.",
    features: [
      "Sourcing explained market by market",
      "Pre-purchase inspection & verification",
      "Compliance & homologation guidance",
      "International freight & insurance options",
      "Customs paperwork & duty explained",
      "Delivery arranged to your destination",
    ],
    cta: "Start an Import Enquiry",
    href: "#contact",
    accentColor: "text-champagne",
    bgColor: "bg-obsidian/50",
    borderColor: "border-champagne/30",
  },
  {
    id: "export",
    icon: ArrowRightLeft,
    title: "Global Vehicle Export",
    tagline: "Your vehicle. New horizons.",
    description:
      "Tell us about your vehicle and we explain how an export sale would work — valuation, buyer checks, export paperwork and shipping — with payment terms agreed in writing before a vehicle moves.",
    features: [
      "Valuation discussed openly, market by market",
      "Marketing to overseas buyers",
      "Buyer identity & funds checks",
      "Export documentation & compliance",
      "Logistics: collection, shipping, tracking",
      "Payment terms agreed in writing first",
    ],
    cta: "Start an Export Enquiry",
    href: "#contact",
    accentColor: "text-champagne-light",
    bgColor: "bg-obsidian/50",
    borderColor: "border-champagne/30",
  },
];

export function ImportExportPanels() {
  return (
    <section className="section section-dark relative overflow-hidden" aria-labelledby="import-export-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-champagne)_0%,_transparent_70%)] opacity-5" aria-hidden="true" />
      <div className="container-aether relative">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="font-body text-sm text-champagne uppercase tracking-wider">
            Core Services
          </span>
          <motion.h2
            id="import-export-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mt-4 mb-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "100ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Import & Export
            <br />
            <span className="text-champagne">Without Borders</span>
          </motion.h2>
          <motion.p
            className="font-body text-lg text-muted-grey-light leading-relaxed"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.item}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Two sides of the same coin. Whether bringing a vehicle in from
            overseas or taking your current vehicle to a new market, the hard
            parts are the same: compliance, paperwork and logistics. We explain
            each one openly before you commit.
          </motion.p>
        </motion.div>

        <div style={{ maxWidth: '100%', overflowX: 'hidden' }}>
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            role="list"
            aria-label="Import and export services"
            viewport={{ once: true, margin: "-100px" }}
            style={{ maxWidth: '100%', overflowX: 'hidden' }}
          >
          {importExportPanels.map((panel, index) => (
            <motion.div
              key={panel.id}
              role="listitem"
              className={`relative rounded-2xl p-8 md:p-12 ${panel.bgColor} border ${panel.borderColor} overflow-hidden group`}
              initial="hidden"
              whileInView="visible"
              variants={slideInVariants[index === 0 ? "left" : "right"]}
              style={{ transitionDelay: `${index * 150}ms` }}
              whileHover={{ y: -4, boxShadow: "var(--shadow-glow)" }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Decorative accent */}
              <div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-champagne to-transparent"
                aria-hidden="true"
              />

              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <div className={`p-3 rounded-xl bg-champagne/10 ${panel.accentColor}`}>
                  <panel.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <span className={`font-body text-xs uppercase tracking-widest font-medium ${panel.accentColor}`}>
                    {panel.id === "import" ? "Service" : "Service"}
                  </span>
                </div>
              </motion.div>

              <motion.h3
                className="font-display text-3xl md:text-4xl font-medium text-warm-ivory mb-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                {panel.title}
              </motion.h3>

              <motion.p
                className="font-body text-on-dark-muted mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {panel.tagline}
              </motion.p>

              <motion.p
                className="font-body text-on-dark-muted/80 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {panel.description}
              </motion.p>

              {/* Features */}
              <motion.ul
                className="space-y-3 mb-8"
                role="list"
                aria-label={`${panel.title} features`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                {panel.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 text-sm font-body text-on-dark-muted"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.05, duration: 0.3 }}
                  >
                    <div className={`flex-shrink-0 mt-1 h-5 w-5 ${panel.accentColor}`}>
                      <Shield className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <Link
                  href={panel.href}
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("aether:enquire-type", {
                        detail: { enquiryType: panel.id },
                      }),
                    )
                  }
                  className={`btn btn-secondary inline-flex items-center gap-2 border-current hover:bg-champagne/10`}
                >
                  {panel.cta}
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </motion.div>

              {/* Background decoration */}
              <div
                className="absolute bottom-0 right-0 opacity-5 pointer-events-none"
                aria-hidden="true"
              >
                <panel.icon className="h-48 w-48 text-champagne" />
              </div>
            </motion.div>
          ))}
        </motion.div>
        </div>
      </div>
    </section>
  );
}
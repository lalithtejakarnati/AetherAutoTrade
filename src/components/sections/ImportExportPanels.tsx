"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronRight, Globe, FileText, Shield, Truck, ArrowRightLeft } from "lucide-react";
import { staggerFadeUpVariants, slideInVariants } from "@/lib/motion";

const importExportPanels = [
  {
    id: "import",
    icon: Globe,
    title: "Global Vehicle Import",
    tagline: "Source anywhere. Deliver everywhere.",
    description:
      "We source vehicles from key markets worldwide — Japan, Germany, UK, USA, UAE, and beyond. Whether you seek a specific JDM legend, a European executive saloon, or an American muscle car, our network of vetted suppliers and auction access finds exactly what you need.",
    features: [
      "Auction & dealer sourcing worldwide",
      "Pre-purchase inspection & verification",
      "Compliance & homologation management",
      "Secure international freight & insurance",
      "Customs clearance & duty optimization",
      "Door-to-door delivery worldwide",
    ],
    cta: "Start an Import Enquiry",
    href: "/import-export?type=import",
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
      "Sell your vehicle to our international buyer network. We handle valuation, marketing, buyer qualification, export documentation, and logistics — you receive payment, we handle the complexity. From single vehicles to fleet disposals.",
    features: [
      "Professional valuation & market analysis",
      "Global buyer network & marketing",
      "Buyer verification & secure transactions",
      "Export documentation & compliance",
      "Logistics: collection, shipping, tracking",
      "Payment escrow & settlement",
    ],
    cta: "Start an Export Enquiry",
    href: "/import-export?type=export",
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
            Two sides of the same coin. Whether bringing your dream vehicle home
            or taking your current vehicle to new markets, we manage the entire
            journey — compliance, logistics, and delivery.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          variants={staggerFadeUpVariants.container}
          role="list"
          aria-label="Import and export services"
          viewport={{ once: true, margin: "-100px" }}
        >
          {importExportPanels.map((panel, index) => (
            <motion.article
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
                className="font-body text-muted-grey-light mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {panel.tagline}
              </motion.p>

              <motion.p
                className="font-body text-muted-grey-light/80 mb-8 leading-relaxed"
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
                    className="flex items-start gap-3 text-sm font-body text-muted-grey-light"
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
                  className={`btn btn-secondary inline-flex items-center gap-2 ${panel.accentColor} border-current hover:bg-champagne/10`}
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
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
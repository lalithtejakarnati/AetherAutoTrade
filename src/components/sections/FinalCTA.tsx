"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { staggerFadeUpVariants, scaleInVariants } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section className="section section-ivory" aria-labelledby="cta-heading">
      <div className="container-aether">
        <motion.div
          className="relative rounded-3xl bg-obsidian p-8 md:p-16 lg:p-24 text-center overflow-hidden"
          initial="hidden"
          whileInView="visible"
          variants={scaleInVariants}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Background decoration */}
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-champagne)_0%,_transparent_70%)] opacity-5"
            aria-hidden="true"
          />
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-champagne/5 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-body text-sm text-champagne uppercase tracking-wider"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              viewport={{ once: true, margin: "-100px" }}
            >
              Ready to Begin
            </motion.span>

            <motion.h2
              id="cta-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mb-6"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Your Next Vehicle
              <br />
              <span className="text-champagne">Is Waiting</span>
            </motion.h2>

            <motion.p
              className="font-body text-lg md:text-xl text-muted-grey-light mb-10 leading-relaxed max-w-2xl mx-auto"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: "200ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Whether importing a collector's piece or exporting your current
              vehicle, our specialists are ready to guide you. Start the
              conversation today — no obligation, just expertise.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: "300ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <Link
                href="/contact#enquiry"
                className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Start an Enquiry
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/vehicles"
                className="btn btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Browse Inventory
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.p
              className="mt-8 font-body text-sm text-muted-grey-light"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: "400ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Questions? <Link href="/contact" className="text-champagne hover:underline link-underline ml-1">Contact our team</Link> — we'll get back to you promptly.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
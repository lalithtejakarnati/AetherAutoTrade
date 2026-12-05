"use client";

import { motion } from "motion/react";
import { ChevronRight, Globe, Shield, Award, Users, Truck, Star, Heart } from "lucide-react";
import { staggerFadeUpVariants, fadeUpVariants, scaleInVariants, slideInVariants } from "@/lib/motion";

const values = [
  {
    icon: Shield,
    title: "Integrity First",
    description: "Every vehicle, every transaction, every relationship built on transparency. No hidden fees, no surprises, no compromises.",
  },
  {
    icon: Globe,
    title: "Global Reach, Local Expertise",
    description: "We work with trusted partners across international markets to navigate local regulations and culture.",
  },
  {
    icon: Award,
    title: "Compliance Excellence",
    description: "We navigate homologation, emissions, and customs requirements for every destination.",
  },
  {
    icon: Users,
    title: "White-Glove Service",
    description: "Dedicated specialists assigned to every client. One point of contact from enquiry to delivery and beyond.",
  },
  {
    icon: Truck,
    title: "End-to-End Ownership",
    description: "We own the process from sourcing to delivery — compliance, logistics, and aftercare under one roof.",
  },
  {
    icon: Heart,
    title: "Client Partnership",
    description: "We measure success by long-term relationships, not single transactions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section section-dark relative min-h-[60vh] flex items-center" aria-labelledby="about-hero-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-body text-sm text-champagne uppercase tracking-wider"
              initial="hidden"
              whileInView="visible"
              variants={slideInVariants}
              viewport={{ once: true, margin: "-100px" }}
            >
              Our Story
            </motion.span>

            <motion.h1
              id="about-hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mb-6"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Drive Beyond Borders
            </motion.h1>

            <motion.p
              className="font-body text-lg md:text-xl text-muted-grey-light mb-10 leading-relaxed"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "200ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Aether Auto Trade was born from a simple belief: buying or selling a vehicle across borders
              should be as seamless as driving it. No bureaucracy. No uncertainty. Just expertise you can trust.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "300ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <a href="/contact#enquiry" className="btn btn-primary inline-flex items-center gap-2">
                Start a Conversation
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href="/vehicles" className="btn btn-secondary inline-flex items-center gap-2">
                Browse Inventory
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_var(--color-champagne)_0%,_transparent_60%)] opacity-5 pointer-events-none"
          aria-hidden="true"
        />
      </section>

      <section className="section section-ivory" aria-labelledby="mission-heading">
        <div className="container-aether">
          <motion.div
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div>
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-champagne/10 border border-champagne/20 mb-4 font-body text-sm text-champagne uppercase tracking-wider"
                initial="hidden"
                whileInView="visible"
                variants={slideInVariants}
                viewport={{ once: true, margin: "-100px" }}
              >
                Our Purpose
              </motion.span>

              <motion.h2
                id="mission-heading"
                className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mb-6"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "100ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                Mission & Vision
              </motion.h2>

              <motion.div
                className="space-y-6"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.container}
                style={{ transitionDelay: "200ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.div
                  className="p-6 md:p-8 rounded-2xl bg-white border border-champagne/10"
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeUpVariants}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-3 rounded-lg bg-champagne/10 text-champagne">
                      <Star className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-medium text-obsidian mb-2">Mission</h3>
                      <p className="font-body text-muted-grey leading-relaxed">
                        To make global vehicle trade transparent, compliant, and effortless —
                        delivering the right vehicle to the right person, anywhere in the world.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="p-6 md:p-8 rounded-2xl bg-white border border-champagne/10"
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeUpVariants}
                  style={{ transitionDelay: "100ms" }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-3 rounded-lg bg-champagne/10 text-champagne">
                      <Globe className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-medium text-obsidian mb-2">Vision</h3>
                      <p className="font-body text-muted-grey leading-relaxed">
                        To become the world's most trusted automotive import/export partner —
                        where every border crossed is a promise kept, every vehicle delivered a standard met.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="relative">
              <motion.div
                className="relative rounded-3xl bg-obsidian p-8 md:p-12 lg:p-16 text-center"
                initial="hidden"
                whileInView="visible"
                variants={scaleInVariants}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-champagne)_0%,_transparent_70%)] opacity-5"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <motion.div
                    className="text-4xl md:text-5xl font-display font-medium text-champagne mb-4 leading-tight"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    Global Vehicle
                    <br />
                    Import & Export
                  </motion.div>
                  <motion.p
                    className="font-body text-lg text-muted-grey-light mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    Sourcing, compliance, logistics, and delivery — coordinated end to end.
                  </motion.p>
                  <motion.div
                    className="grid grid-cols-3 gap-6 text-center"
                    initial="hidden"
                    whileInView="visible"
                    variants={staggerFadeUpVariants.container}
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <div>
                      <div className="font-display text-2xl md:text-3xl font-medium text-warm-ivory">Import</div>
                      <div className="font-body text-sm text-muted-grey-light">Source & Deliver</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl md:text-3xl font-medium text-warm-ivory">Export</div>
                      <div className="font-body text-sm text-muted-grey-light">List & Ship</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl md:text-3xl font-medium text-warm-ivory">Custom</div>
                      <div className="font-body text-sm text-muted-grey-light">Search</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="values-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Our Values
            </span>
            <h2 id="values-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mt-4 mb-6">
              Principles That Drive Us
            </h2>
            <p className="font-body text-lg text-muted-grey-light">
              These aren't aspirations — they're the standards we hold ourselves to on every deal, every day.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Company values"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                className="p-6 md:p-8 rounded-2xl bg-obsidian/50 border border-champagne/10 hover:border-champagne/30 transition-colors"
                role="listitem"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: `${index * 80}ms` }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="p-3 rounded-lg bg-champagne/10 text-champagne w-fit mb-4">
                  <value.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-medium text-warm-ivory mb-3">{value.title}</h3>
                <p className="font-body text-muted-grey-light leading-relaxed">{value.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section section-ivory" aria-labelledby="journey-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Our Journey
            </span>
            <h2 id="journey-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mt-4 mb-6">
              Building a Trusted Partner for Global Vehicle Trade
            </h2>
            <p className="font-body text-lg text-muted-grey">
              We are establishing our track record — one vehicle, one border, one client at a time.
            </p>
          </motion.div>

          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="font-body text-muted-grey leading-relaxed mb-8">
              Every import and export we handle adds to our experience. We don't claim a history — we're building one.
              If you'd like to speak with clients we've worked with, we're happy to arrange references.
            </p>
            <a href="/contact#enquiry" className="btn btn-primary inline-flex items-center gap-2">
              Start a Conversation
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="team-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Our Team
            </span>
            <h2 id="team-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mt-4 mb-6">
              Meet the People Behind Aether
            </h2>
            <p className="font-body text-lg text-muted-grey-light">
              Our specialists bring experience across automotive sourcing, compliance, logistics, and client service.
            </p>
          </motion.div>

          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="p-8 md:p-12 rounded-2xl bg-obsidian/50 border border-champagne/10">
              <p className="font-body text-muted-grey-light leading-relaxed mb-6">
                We're a focused team of automotive import/export specialists. Rather than listing bios,
                we'd prefer to show you what we can do — start a conversation and you'll work directly
                with the person handling your enquiry.
              </p>
              <a href="/contact#enquiry" className="btn btn-primary inline-flex items-center gap-2">
                Contact Our Team
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-ivory" aria-labelledby="certifications-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Accreditations
            </span>
            <h2 id="certifications-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mt-4 mb-6">
              Certifications & Memberships
            </h2>
            <p className="font-body text-lg text-muted-grey">
              Industry recognition of our standards and commitment to excellence.
            </p>
          </motion.div>

          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="p-8 md:p-12 rounded-2xl bg-white border border-champagne/10">
              <p className="font-body text-muted-grey leading-relaxed mb-6">
                Certification and membership details are provided on request and confirmed against
                our current records. If your compliance review requires specific accreditations
                or certificates, let us know and we'll supply them directly.
              </p>
              <a href="/contact#enquiry" className="btn btn-secondary inline-flex items-center gap-2">
                Request Documentation
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="about-final-cta">
        <div className="container-aether">
          <motion.div
            className="relative rounded-3xl bg-obsidian/50 border border-champagne/10 p-8 md:p-12 lg:p-16 text-center"
            initial="hidden"
            whileInView="visible"
            variants={scaleInVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-champagne)_0%,_transparent_70%)] opacity-5"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <motion.h2
                id="about-final-cta"
                className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mb-6"
              >
                Ready to Experience the Aether Difference?
              </motion.h2>
              <motion.p
                className="font-body text-lg text-muted-grey-light mb-10 leading-relaxed"
              >
                Whether you're importing a collector's dream or exporting your current vehicle,
                our specialists are ready to guide you through every step.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <a href="/contact#enquiry" className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
                  Start an Enquiry
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a href="/vehicles" className="btn btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4">
                  Browse Inventory
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
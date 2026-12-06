"use client";

import { useEffect, useState, Suspense } from "react";
import { motion } from "motion/react";
import { ChevronRight, Globe, Shield, Truck, CreditCard, FileText, ArrowRight, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import { staggerFadeUpVariants, fadeUpVariants, slideInVariants, scaleInVariants } from "@/lib/motion";
import { ScrollToSection } from "./ScrollToSection";

const importSteps = [
  { number: "01", title: "Vehicle Sourcing", description: "We locate and verify vehicles matching your exact specification from our global network of trusted dealers and auctions.", icon: Globe },
  { number: "02", title: "Compliance Check", description: "Full homologation review against destination country regulations — emissions, safety, lighting, and documentation.", icon: Shield },
  { number: "03", title: "Secure Payment", description: "Escrow-protected transactions with milestone-based releases. Funds held until compliance verification is complete.", icon: CreditCard },
  { number: "04", title: "Global Logistics", description: "Door-to-door shipping via RoRo, container, or air freight. Tracking and customs clearance managed end-to-end.", icon: Truck },
  { number: "05", title: "Delivery & Handover", description: "Final inspection, registration support, and white-glove delivery to your address. All documentation provided.", icon: FileText },
];

const exportSteps = [
  { number: "01", title: "Valuation & Listing", description: "Professional appraisal, photography, and listing across our international buyer network and partner platforms.", icon: Globe },
  { number: "02", title: "Buyer Verification", description: "KYC-compliant buyer screening, proof of funds verification, and secure escrow setup before any vehicle movement.", icon: Shield },
  { number: "03", title: "Compliance Preparation", description: "Export documentation, de-registration, and destination-country import requirement verification handled by our specialists.", icon: FileText },
  { number: "04", title: "Secure Payment", description: "Escrow-held funds released to you upon buyer confirmation and customs clearance.", icon: CreditCard },
  { number: "05", title: "Collection & Shipping", description: "Coordinated pickup, transport to port, and international shipping with full tracking until buyer receipt.", icon: Truck },
];

function ImportExportPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get("type") as "import" | "export" | null;
  const [activeTab, setActiveTab] = useState<"import" | "export">(type || "import");

  useEffect(() => {
    if (type && type !== activeTab) {
      setActiveTab(type);
    }
  }, [type, activeTab]);

  const handleTabChange = (tab: "import" | "export") => {
    setActiveTab(tab);
    router.replace(`/import-export?type=${tab}`, { scroll: false });
  };

  const steps = activeTab === "import" ? importSteps : exportSteps;
  const title = activeTab === "import" ? "Import Your Vehicle" : "Export Your Vehicle";
  const subtitle = activeTab === "import"
    ? "From sourcing to doorstep delivery — we handle every step of bringing your ideal vehicle across borders."
    : "From valuation to buyer handover — we manage the complete export journey with zero hassle.";

  return (
    <>
      <section className="section section-dark relative min-h-[70vh] flex items-center" aria-labelledby="ie-hero-heading">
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
              {activeTab === "import" ? "Global Import" : "Global Export"} Services
            </motion.span>

            <motion.h1
              id="ie-hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mb-6"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {title}
            </motion.h1>

            <motion.p
              className="font-body text-lg md:text-xl text-muted-grey-light mb-10 leading-relaxed"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "200ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {subtitle}
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "300ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <button
                onClick={() => handleTabChange(activeTab === "import" ? "export" : "import")}
                className="btn btn-secondary inline-flex items-center gap-2"
              >
                {activeTab === "import" ? (
                  <>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    I Want to Export Instead
                  </>
                ) : (
                  <>
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                    I Want to Import Instead
                  </>
                )}
              </button>
              <a
                href="/contact#enquiry"
                className="btn btn-primary inline-flex items-center gap-2"
              >
                Start My {activeTab === "import" ? "Import" : "Export"} Enquiry
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_var(--color-champagne)_0%,_transparent_60%)] opacity-5 pointer-events-none"
          aria-hidden="true"
        />
      </section>

      <section className="section section-ivory" aria-labelledby="process-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Our {activeTab === "import" ? "Import" : "Export"} Process
            </span>
            <h2
              id="process-heading"
              className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mt-4 mb-6"
            >
              Five Steps to {activeTab === "import" ? "Your Vehicle" : "Successful Sale"}
            </h2>
            <p className="font-body text-lg text-muted-grey leading-relaxed">
              Every {activeTab === "import" ? "import" : "export"} follows our proven methodology — transparent, compliant, and fully managed.
            </p>
          </motion.div>

          <motion.ol
            className="relative max-w-4xl mx-auto"
            role="list"
            aria-label={`${activeTab === "import" ? "Import" : "Export"} process steps`}
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="hidden lg:absolute left-[32px] top-0 bottom-0 w-0.5 bg-champagne/20" aria-hidden="true" />

            {steps.map((step, index) => (
              <motion.li
                key={step.number}
                className="relative flex gap-6 lg:pl-16 pb-12 lg:pb-16 last:pb-0"
                role="listitem"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: `${index * 100}ms` }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-champagne/10 border border-champagne/30 flex items-center justify-center">
                    <span className="font-display text-lg lg:text-xl font-medium text-champagne">{step.number}</span>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 top-[60px] lg:top-[72px] w-2 h-2 rounded-full bg-champagne hidden lg:block" aria-hidden="true" />
                </div>

                <div className="flex-1 pt-1 lg:pt-2">
                  <motion.div
                    className="p-6 lg:p-8 rounded-2xl bg-white border border-champagne/10 hover:border-champagne/30 transition-colors"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 p-3 rounded-lg bg-champagne/10 text-champagne">
                        <step.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-medium text-obsidian mb-2">{step.title}</h3>
                        <p className="font-body text-muted-grey leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="trust-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 id="trust-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mb-4">
              Building Our Track Record
            </h2>
            <p className="font-body text-lg text-muted-grey-light">
              We're establishing our reputation — one vehicle, one border, one client at a time. Contact us for references.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="compliance" className="section section-ivory" aria-labelledby="compliance-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Regulatory Excellence
            </span>
            <h2 id="compliance-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mt-4 mb-6">
              Full Compliance, Zero Surprises
            </h2>
            <p className="font-body text-lg text-muted-grey leading-relaxed">
              We navigate the complex web of international automotive regulations so you don't have to.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { title: "Homologation & Type Approval", desc: "EU WVTA, US FMVSS, UNECE, GCC support available. Country-specific certification managed end-to-end." },
              { title: "Emissions & Safety Standards", desc: "Euro 6, EPA Tier 3, CALEB, and evolving EV battery regulations verified before shipping." },
              { title: "Customs & Tariff Optimization", desc: "HS code classification, FTA utilization, and duty minimization strategies for eligible routes." },
              { title: "Documentation & Certification", desc: "COC, EPA/DOT forms, CITES, VIN verification, and origin certificates prepared by specialists." },
              { title: "Insurance & Risk Management", desc: "All-risk marine cargo, transit liability, and storage coverage arranged through partner insurers." },
              { title: "Post-Delivery Support", desc: "Registration assistance, warranty coordination, and compliance support included." },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="p-6 md:p-8 rounded-2xl bg-white border border-champagne/10 hover:border-champagne/30 transition-colors"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: `${index * 80}ms` }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="p-3 rounded-lg bg-champagne/10 text-champagne w-fit mb-4">
                  <CheckCircle className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium text-obsidian mb-2">{item.title}</h3>
                <p className="font-body text-muted-grey leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="quote" className="section section-dark" aria-labelledby="quote-heading">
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
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-body text-sm text-champagne uppercase tracking-wider"
                initial="hidden"
                whileInView="visible"
                variants={slideInVariants}
                viewport={{ once: true, margin: "-100px" }}
              >
                Request a Quote
              </motion.span>

              <motion.h2
                id="quote-heading"
                className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mb-6"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "100ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                Get a Personalised Estimate
              </motion.h2>

              <motion.p
                className="font-body text-lg text-muted-grey-light mb-10 leading-relaxed"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "200ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                Share your vehicle and destination details. Our specialists will prepare a transparent breakdown
                of shipping, duties, taxes, and compliance costs — no commitment required.
              </motion.p>

              <motion.a
                href="/contact#enquiry"
                className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "300ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                Request a Quote
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-ivory" aria-labelledby="final-cta-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2
              id="final-cta-heading"
              className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mb-6"
            >
              Ready to {activeTab === "import" ? "Import" : "Export"}?
            </motion.h2>
            <motion.p
              className="font-body text-lg text-muted-grey mb-10 leading-relaxed"
            >
              Start your enquiry today. Our specialists respond promptly during business hours with a personalised plan and transparent pricing.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/contact#enquiry"
                className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Start {activeTab === "import" ? "Import" : "Export"} Enquiry
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="/vehicles"
                className="btn btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Browse Inventory
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function ImportExportPage() {
  return (
    <Suspense fallback={null}>
      <ScrollToSection />
      <ImportExportPageContent />
    </Suspense>
  );
}
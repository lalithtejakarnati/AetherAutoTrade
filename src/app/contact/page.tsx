"use client";

import { useState, Suspense } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, ChevronDown, ChevronUp, ChevronRight, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { staggerFadeUpVariants, fadeUpVariants, slideInVariants, scaleInVariants, modalVariants, backdropVariants } from "@/lib/motion";
import { companyConfig, hasWhatsApp, hasEmail, buildWhatsAppUrl } from "@/data/company";
import { ScrollToSection } from "./ScrollToSection";

const faqs = [
  {
    question: "What countries do you ship to?",
    answer: "We ship internationally — contact us with your destination and we'll confirm route availability and timelines."
  },
  {
    question: "How long does an import take?",
    answer: "Timelines vary by route, shipping method, and customs processing. We'll provide a detailed estimate for your specific enquiry."
  },
  {
    question: "What vehicles can you source?",
    answer: "We source through verified dealer and auction partners across key markets. Specific sources depend on the vehicle and your requirements."
  },
  {
    question: "How does payment work?",
    answer: "Escrow arrangements are available — details and terms are agreed per transaction to protect all parties."
  },
  {
    question: "Do you handle registration?",
    answer: "Registration support is available in select markets. We'll advise what's possible for your destination during the enquiry process."
  },
  {
    question: "What if the vehicle has issues on arrival?",
    answer: "Compliance support is included — specific terms vary by destination and vehicle. We'll outline what applies to your transaction."
  },
];

export default function ContactPage() {
  const router = useRouter();

  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [enquiryType, setEnquiryType] = useState<"import" | "export" | "general">("general");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    vehicleDetails: "",
    message: "",
    enquiryType: "general" as "import" | "export" | "general",
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitReference, setSubmitReference] = useState<string | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("submitting");
    setSubmitError(null);
    setSubmitReference(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setSubmitStatus("success");
      setSubmitReference(data.reference || null);
      setFormState({
        name: "",
        email: "",
        phone: "",
        country: "",
        vehicleDetails: "",
        message: "",
        enquiryType: "general",
      });
    } catch (error) {
      setSubmitStatus("error");
      setSubmitError(error instanceof Error ? error.message : "An unexpected error occurred.");
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaqIndex((prev) => (prev === index ? null : index));
  };

  const whatsappUrl = hasWhatsApp() ? buildWhatsAppUrl("Hello, I'd like to enquire about your vehicle import/export services.") : null;

  return (
    <>
      <Suspense fallback={null}>
        <ScrollToSection />
      </Suspense>
      <section className="section section-dark relative min-h-[70vh] flex items-center" aria-labelledby="contact-hero-heading">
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
              Get in Touch
            </motion.span>

            <motion.h1
              id="contact-hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mb-6"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Start Your Enquiry
            </motion.h1>

            <motion.p
              className="font-body text-lg md:text-xl text-muted-grey-light mb-10 leading-relaxed"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "200ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Our specialists respond within 24 business hours with a personalised plan and transparent pricing.
              No obligation — just clarity on the path forward.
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
                onClick={() => setIsEnquiryOpen(true)}
                className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Open Enquiry Form
              </button>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              )}
            </motion.div>
          </motion.div>

          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_var(--color-champagne)_0%,_transparent_60%)] opacity-5 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </section>

      <section id="enquiry" className="section section-ivory" aria-labelledby="enquiry-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Enquiry Form
            </span>
            <h2 id="enquiry-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mt-4 mb-6">
              Tell Us About Your Vehicle Needs
            </h2>
            <p className="font-body text-lg text-muted-grey leading-relaxed">
              Complete the form below. The more detail you provide, the more precise our initial assessment.
            </p>
          </motion.div>

          <motion.div
            className="max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Full Name <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Email Address <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formState.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="country" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Destination Country <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="country"
                    name="country"
                    required
                    value={formState.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent appearance-none bg-no-repeat bg-right pr-10"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2364748B' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E\")" }}
                  >
                    <option value="">Select country</option>
                    <option value="GB">United Kingdom</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="IT">Italy</option>
                    <option value="ES">Spain</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="AE">United Arab Emirates</option>
                    <option value="SA">Saudi Arabia</option>
                    <option value="QA">Qatar</option>
                    <option value="SG">Singapore</option>
                    <option value="HK">Hong Kong</option>
                    <option value="JP">Japan</option>
                    <option value="AU">Australia</option>
                    <option value="NZ">New Zealand</option>
                    <option value="ZA">South Africa</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enquiryType" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Enquiry Type <span className="text-champagne" aria-hidden="true">*</span>
                </label>
                <div className="flex flex-wrap gap-4">
                  {(["import", "export", "general"] as const).map((type) => (
                    <label
                      key={type}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 cursor-pointer transition-colors ${
                        formState.enquiryType === type
                          ? "border-champagne bg-champagne/10 text-champagne"
                          : "border-champagne/20 text-obsidian hover:border-champagne/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="enquiryType"
                        value={type}
                        checked={formState.enquiryType === type}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-champagne focus:ring-champagne accent-champagne"
                        aria-label={type.charAt(0).toUpperCase() + type.slice(1)}
                      />
                      <span className="font-body text-sm capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="vehicleDetails" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Vehicle Details
                </label>
                <textarea
                  id="vehicleDetails"
                  name="vehicleDetails"
                  rows={3}
                  value={formState.vehicleDetails}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent resize-none"
                  placeholder="Make, model, year, VIN, or specific requirements..."
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Your Message <span className="text-champagne" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent resize-none"
                  placeholder="Describe your requirements: import/export, timeline, budget, special considerations..."
                />
              </div>

              {submitStatus === "error" && submitError && (
                <motion.div
                  className="p-4 rounded-xl bg-red/10 border border-red/30 flex items-start gap-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AlertCircle className="h-5 w-5 text-red flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-sm font-medium text-red">Submission Failed</p>
                    <p className="font-body text-sm text-red/80 mt-1">{submitError}</p>
                  </div>
                </motion.div>
              )}

              {submitStatus === "success" && (
                <motion.div
                  className="p-4 rounded-xl bg-emerald/10 border border-emerald/30 flex items-start gap-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-sm font-medium text-emerald">Enquiry Submitted Successfully</p>
                    <p className="font-body text-sm text-emerald/80 mt-1">
                      Our team will contact you within 24 business hours.{submitReference && ` Reference: ${submitReference}`}
                    </p>
                  </div>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={submitStatus === "submitting"}
                className="btn btn-primary w-full sm:w-auto px-8 py-4 text-lg inline-flex items-center justify-center gap-2"
              >
                {submitStatus === "submitting" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <section id="faq" className="section section-dark" aria-labelledby="faq-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Frequently Asked
            </span>
            <h2 id="faq-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mt-4 mb-6">
              Questions
            </h2>
            <p className="font-body text-lg text-muted-grey-light leading-relaxed">
              Quick answers to common questions. Can't find what you need? Our team is ready to help.
            </p>
          </motion.div>

          <motion.div
            className="max-w-3xl mx-auto"
            role="list"
            aria-label="Frequently asked questions"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="rounded-2xl bg-obsidian/50 border border-champagne/10 overflow-hidden"
                role="listitem"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: `${index * 80}ms` }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-champagne focus:ring-offset-2 focus:ring-offset-obsidian"
                  aria-expanded={activeFaqIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <h3 className="font-display text-lg md:text-xl font-medium text-warm-ivory pr-4">{faq.question}</h3>
                  <motion.div
                    className="flex-shrink-0 p-2 rounded-lg bg-champagne/10 text-champagne"
                    animate={{ rotate: activeFaqIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                </button>
                <motion.div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: activeFaqIndex === index ? "auto" : 0, opacity: activeFaqIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 md:px-8 pb-6 border-t border-champagne/10">
                    <p className="font-body text-muted-grey-light leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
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
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="contact-info-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 id="contact-info-heading" className="font-display text-4xl md:text-5xl font-medium tracking-tight text-warm-ivory mb-4">
              Other Ways to Reach Us
            </h2>
            <p className="font-body text-lg text-muted-grey-light">
              Prefer a direct conversation? Our lines are open during business hours across major time zones.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            {hasEmail() && (
              <motion.a
                href={`mailto:${companyConfig.email}`}
                className="p-6 md:p-8 rounded-2xl bg-obsidian/50 border border-champagne/10 hover:border-champagne/30 transition-colors text-center"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: "0ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="p-3 rounded-lg bg-champagne/10 text-champagne w-fit mx-auto mb-4">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium text-warm-ivory mb-2">Email Us</h3>
                <p className="font-body text-muted-grey-light">{companyConfig.email}</p>
                <p className="font-body text-sm text-champagne/70 mt-2">Response within 24 business hours</p>
              </motion.a>
            )}

            {whatsappUrl && (
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 md:p-8 rounded-2xl bg-obsidian/50 border border-champagne/10 hover:border-champagne/30 transition-colors text-center"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: "100ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="p-3 rounded-lg bg-champagne/10 text-champagne w-fit mx-auto mb-4">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium text-warm-ivory mb-2">WhatsApp</h3>
                <p className="font-body text-muted-grey-light">Direct messaging</p>
                <p className="font-body text-sm text-champagne/70 mt-2">Fastest response during business hours</p>
              </motion.a>
            )}

            {companyConfig.location && (
              <motion.a
                href={`https://maps.google.com/?q=${encodeURIComponent(companyConfig.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 md:p-8 rounded-2xl bg-obsidian/50 border border-champagne/10 hover:border-champagne/30 transition-colors text-center"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: "200ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <div className="p-3 rounded-lg bg-champagne/10 text-champagne w-fit mx-auto mb-4">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-medium text-warm-ivory mb-2">Visit Us</h3>
                <p className="font-body text-muted-grey-light">{companyConfig.location}</p>
                <p className="font-body text-sm text-champagne/70 mt-2">By appointment only</p>
              </motion.a>
            )}

            {(!hasEmail() && !whatsappUrl && !companyConfig.location) && (
              <motion.div
                className="p-6 md:p-8 rounded-2xl bg-obsidian/50 border border-champagne/10 text-center"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.item}
                style={{ transitionDelay: "0ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <p className="font-body text-muted-grey-light">Contact details to be confirmed.</p>
                <p className="font-body text-sm text-champagne/70 mt-2">Please use the enquiry form above.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="section section-ivory" aria-labelledby="final-contact-cta-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2
              id="final-contact-cta-heading"
              className="font-display text-4xl md:text-5xl font-medium tracking-tight text-obsidian mb-6"
            >
              Ready to Begin?
            </motion.h2>
            <motion.p
              className="font-body text-lg text-muted-grey mb-10 leading-relaxed"
            >
              Start your enquiry today. Our specialists respond within 24 business hours with a personalised plan and transparent pricing.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => setIsEnquiryOpen(true)}
                className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Start Enquiry
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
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

      {/* Enquiry Modal */}
      {isEnquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsEnquiryOpen(false)}
            aria-hidden="true"
            variants={backdropVariants}
          />
          <motion.div
            className="relative w-full max-w-2xl bg-white rounded-2xl p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            variants={modalVariants}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 id="contact-modal-title" className="font-display text-2xl font-medium text-obsidian">
                  Vehicle Enquiry
                </h2>
                <p className="font-body text-muted-grey mt-1">Complete the form and we'll respond within 24 business hours</p>
              </div>
              <button
                onClick={() => setIsEnquiryOpen(false)}
                className="p-2 rounded-lg bg-obsidian/5 hover:bg-champagne/10 text-muted-grey hover:text-champagne transition-colors"
                aria-label="Close enquiry form"
              >
                <ChevronUp className="h-5 w-5 rotate-90" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="modal-name" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Full Name <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Email Address <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="modal-phone" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    value={formState.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="modal-country" className="block font-body text-sm font-medium text-obsidian mb-1">
                    Destination Country <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="modal-country"
                    name="country"
                    required
                    value={formState.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent appearance-none bg-no-repeat bg-right pr-10"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2364748B' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E\")" }}
                  >
                    <option value="">Select country</option>
                    <option value="GB">United Kingdom</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="IT">Italy</option>
                    <option value="ES">Spain</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="AE">United Arab Emirates</option>
                    <option value="SA">Saudi Arabia</option>
                    <option value="QA">Qatar</option>
                    <option value="SG">Singapore</option>
                    <option value="HK">Hong Kong</option>
                    <option value="JP">Japan</option>
                    <option value="AU">Australia</option>
                    <option value="NZ">New Zealand</option>
                    <option value="ZA">South Africa</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-enquiryType" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Enquiry Type <span className="text-champagne" aria-hidden="true">*</span>
                </label>
                <div className="flex flex-wrap gap-4">
                  {(["import", "export", "general"] as const).map((type) => (
                    <label
                      key={type}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 cursor-pointer transition-colors ${
                        formState.enquiryType === type
                          ? "border-champagne bg-champagne/10 text-champagne"
                          : "border-champagne/20 text-obsidian hover:border-champagne/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="enquiryType"
                        value={type}
                        checked={formState.enquiryType === type}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-champagne focus:ring-champagne accent-champagne"
                        aria-label={type.charAt(0).toUpperCase() + type.slice(1)}
                      />
                      <span className="font-body text-sm capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="modal-vehicleDetails" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Vehicle Details
                </label>
                <textarea
                  id="modal-vehicleDetails"
                  name="vehicleDetails"
                  rows={3}
                  value={formState.vehicleDetails}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent resize-none"
                  placeholder="Make, model, year, VIN, or specific requirements..."
                />
              </div>

              <div>
                <label htmlFor="modal-message" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Your Message <span className="text-champagne" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="modal-message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent resize-none"
                  placeholder="Describe your requirements: import/export, timeline, budget, special considerations..."
                />
              </div>

              {submitStatus === "error" && submitError && (
                <motion.div
                  className="p-4 rounded-xl bg-red/10 border border-red/30 flex items-start gap-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AlertCircle className="h-5 w-5 text-red flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-sm font-medium text-red">Submission Failed</p>
                    <p className="font-body text-sm text-red/80 mt-1">{submitError}</p>
                  </div>
                </motion.div>
              )}

              {submitStatus === "success" && (
                <motion.div
                  className="p-4 rounded-xl bg-emerald/10 border border-emerald/30 flex items-start gap-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-sm font-medium text-emerald">Enquiry Submitted Successfully</p>
                    <p className="font-body text-sm text-emerald/80 mt-1">
                      Our team will contact you within 24 business hours.{submitReference && ` Reference: ${submitReference}`}
                    </p>
                  </div>
                </motion.div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEnquiryOpen(false)}
                  className="btn btn-secondary flex-1"
                  disabled={submitStatus === "submitting"}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                  disabled={submitStatus === "submitting"}
                >
                  {submitStatus === "submitting" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Enquiry"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
"use client";

import { useEffect, useState, Suspense } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, MapPin, Calendar, Fuel, Gauge, Shield, Truck, Heart, Share2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter, usePathname } from "next/navigation";
import { featuredVehicles, type Vehicle } from "@/data/vehicles";
import { staggerFadeUpVariants, fadeUpVariants, scaleInVariants } from "@/lib/motion";

function VehicleDetailPageContent() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const id = params.id as string;

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  useEffect(() => {
    const found = featuredVehicles.find((v) => v.id === id);
    setVehicle(found || null);
  }, [id]);

  if (!vehicle) {
    return (
      <motion.div
        className="section section-ivory min-h-[60vh] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center">
          <motion.h1
            className="font-display text-4xl md:text-5xl font-medium text-obsidian mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Vehicle Not Found
          </motion.h1>
          <motion.p
            className="font-body text-muted-grey mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            The vehicle you're looking for doesn't exist or has been sold.
          </motion.p>
          <motion.link
            href="/vehicles"
            className="btn btn-primary inline-flex items-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            Back to Inventory
          </motion.link>
        </div>
      </motion.div>
    );
  }

  const specs = [
    { icon: Calendar, label: "Year", value: vehicle.year.toString() },
    { icon: Fuel, label: "Fuel Type", value: vehicle.fuelType },
    { icon: Gauge, label: "Mileage", value: `${vehicle.mileage.toLocaleString()} km` },
    { icon: MapPin, label: "Location", value: vehicle.location },
    { icon: Shield, label: "Status", value: vehicle.status },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available": return "bg-emerald/20 text-emerald border-emerald/30";
      case "In Transit": return "bg-amber/20 text-amber border-amber/30";
      case "Reserved": return "bg-violet/20 text-violet border-violet/30";
      case "demo": return "bg-champagne/20 text-champagne-dark border-champagne/30";
      default: return "bg-muted-grey/20 text-muted-grey border-muted-grey/30";
    }
  };

  return (
    <>
      <section className="section section-ivory pt-20 pb-12" aria-labelledby="vehicle-title">
        <div className="container-aether">
          {/* Back link */}
          <motion.div
            className="mb-8"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <Link
              href="/vehicles"
              className="inline-flex items-center gap-2 font-body text-sm text-muted-grey hover:text-champagne transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Back to Inventory
            </Link>
          </motion.div>

          {/* Main content */}
          <motion.div
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Image Gallery */}
            <div className="space-y-4">
              <motion.div
                className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-obsidian/5"
                initial="hidden"
                whileInView="visible"
                variants={scaleInVariants}
                viewport={{ once: true, margin: "-100px" }}
              >
                {vehicle.images.length > 0 ? (
                  <motion.img
                    src={vehicle.images[currentImageIndex]}
                    alt={`${vehicle.manufacturer} ${vehicle.model} ${vehicle.year} - Image ${currentImageIndex + 1} of ${vehicle.images.length}`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-grey/50">
                    No image available
                  </div>
                )}

                {/* Status badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(vehicle.status)}`}>
                    {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1).replace("-", " ")}
                    {vehicle.isDemo && <span className="ml-2 px-2 py-0.5 bg-champagne/20 text-champagne-dark text-xs font-medium rounded-full">Demo</span>}
                  </span>
                </div>

                {/* Navigation arrows */}
                {vehicle.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? vehicle.images.length - 1 : prev - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-obsidian shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-champagne"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-obsidian shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-champagne"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </>
                )}

                {/* Image indicators */}
                {vehicle.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" role="tablist" aria-label="Image gallery">
                    {vehicle.images.map((_: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex ? "bg-champagne w-6" : "bg-white/50 hover:bg-white"}`}
                        role="tab"
                        aria-selected={index === currentImageIndex}
                        aria-label={`View image ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Thumbnails */}
              {vehicle.images.length > 1 && (
                <motion.div
                  className="grid grid-cols-4 gap-3"
                  initial="hidden"
                  whileInView="visible"
                  variants={staggerFadeUpVariants.container}
                  style={{ transitionDelay: "100ms" }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {vehicle.images.map((img: string, index: number) => (
                    <motion.button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                        index === currentImageIndex ? "border-champagne" : "border-transparent hover:border-champagne/30"
                      }`}
                      role="tab"
                      aria-selected={index === currentImageIndex}
                      aria-label={`View image ${index + 1}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      viewport={{ once: true, margin: "-100px" }}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                        aria-hidden="true"
                      />
                      {index === currentImageIndex && (
                        <div className="absolute inset-0 bg-champagne/20 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-champagne" aria-hidden="true" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Vehicle Details */}
            <div className="space-y-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                viewport={{ once: true, margin: "-100px" }}
              >
                <span className="font-body text-sm text-champagne uppercase tracking-wider">
                  {vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1)}
                </span>
                <h1 id="vehicle-title" className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-obsidian mt-2 mb-2">
                  {vehicle.year} {vehicle.manufacturer} {vehicle.model}
                </h1>
                <p className="font-body text-xl text-champagne font-medium">{vehicle.price}</p>
                <p className="font-body text-muted-grey mt-2">{vehicle.location}</p>
              </motion.div>

              {/* Description */}
              <motion.div
                className="border-t border-champagne/10 pt-8"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "100ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <h2 className="font-display text-2xl font-medium text-obsidian mb-4">Overview</h2>
                <p className="font-body text-muted-grey leading-relaxed whitespace-pre-line">{vehicle.description}</p>
              </motion.div>

              {/* Highlights */}
              {vehicle.highlights.length > 0 && (
                <motion.div
                  className="border-t border-champagne/10 pt-8"
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeUpVariants}
                  style={{ transitionDelay: "200ms" }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <h2 className="font-display text-2xl font-medium text-obsidian mb-4">Key Highlights</h2>
                  <ul className="grid sm:grid-cols-2 gap-3" role="list">
                    {vehicle.highlights.map((highlight: string, index: number) => (
                      <motion.li
                        key={index}
                        className="flex items-center gap-3 font-body text-muted-grey"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.05, duration: 0.3 }}
                      >
                        <div className="flex-shrink-0 p-2 rounded-lg bg-champagne/10 text-champagne">
                          <Shield className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Specifications */}
              <motion.div
                className="border-t border-champagne/10 pt-8"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "300ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <h2 className="font-display text-2xl font-medium text-obsidian mb-4">Specifications</h2>
                <dl className="grid sm:grid-cols-2 gap-4" role="list">
                  {specs.map((spec, index) => (
                    <motion.div
                      key={spec.label}
                      className="flex items-center gap-4 p-4 rounded-xl bg-obsidian/5"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                      role="listitem"
                    >
                      <div className="flex-shrink-0 p-3 rounded-lg bg-champagne/10 text-champagne">
                        <spec.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="font-body text-xs text-muted-grey/60 uppercase tracking-wider">{spec.label}</dt>
                        <dd className="font-display text-lg font-medium text-obsidian">{spec.value}</dd>
                      </div>
                    </motion.div>
                  ))}
                </dl>
              </motion.div>

              {/* CTA Actions */}
              <motion.div
                className="border-t border-champagne/10 pt-8 flex flex-col sm:flex-row gap-4"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "400ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <button
                  onClick={() => setIsEnquiryOpen(true)}
                  className="btn btn-primary flex-1 inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  Enquire About This Vehicle
                </button>
                <Link
                  href="/vehicles"
                  className="btn btn-secondary flex-1 inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  Continue Browsing
                </Link>
              </motion.div>

              {/* Share / Save */}
              <motion.div
                className="flex items-center gap-4 pt-4 border-t border-champagne/10"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "500ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <span className="font-body text-sm text-muted-grey">Share:</span>
                <button
                  className="p-2 rounded-lg bg-obsidian/5 hover:bg-champagne/10 text-muted-grey hover:text-champagne transition-colors"
                  aria-label="Share on LinkedIn"
                >
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  className="p-2 rounded-lg bg-obsidian/5 hover:bg-champagne/10 text-muted-grey hover:text-champagne transition-colors"
                  aria-label="Save to favourites"
                >
                  <Heart className="h-5 w-5" aria-hidden="true" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enquiry Modal */}
      {isEnquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title">
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsEnquiryOpen(false)}
            aria-hidden="true"
          />
          <motion.div
            className="relative w-full max-w-md bg-white rounded-2xl p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 id="enquiry-modal-title" className="font-display text-2xl font-medium text-obsidian">
                  Enquire About {vehicle.year} {vehicle.manufacturer} {vehicle.model}
                </h2>
                <p className="font-body text-muted-grey mt-1">{vehicle.price}</p>
              </div>
              <button
                onClick={() => setIsEnquiryOpen(false)}
                className="p-2 rounded-lg bg-obsidian/5 hover:bg-champagne/10 text-muted-grey hover:text-champagne transition-colors"
                aria-label="Close enquiry form"
              >
                <ChevronLeft className="h-5 w-5 rotate-90" aria-hidden="true" />
              </button>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsEnquiryOpen(false); }}>
              <div>
                <label htmlFor="enquiry-name" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="enquiry-name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="enquiry-email" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="enquiry-email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="enquiry-phone" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="enquiry-phone"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block font-body text-sm font-medium text-obsidian mb-1">
                  Your Message *
                </label>
                <textarea
                  id="enquiry-message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent resize-none"
                  placeholder="I'm interested in this vehicle. Please provide more details about shipping to my country..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEnquiryOpen(false)}
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}

export default function VehicleDetailPage() {
  return (
    <Suspense fallback={null}>
      <VehicleDetailPageContent />
    </Suspense>
  );
}
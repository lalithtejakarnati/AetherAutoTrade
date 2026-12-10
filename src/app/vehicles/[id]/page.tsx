"use client";

import { useEffect, useState, Suspense, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, MapPin, Shield, Heart, Share2, ArrowRight, X, Loader2, CheckCircle2, Save, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { allVehicles } from "@/data/vehicles";
import { staggerFadeUpVariants, fadeUpVariants, scaleInVariants } from "@/lib/motion";

function VehicleDetailPageContent() {
  const params = useParams();
  const id = params.id as string;

  // Derive vehicle from id during render - no useEffect needed for local data
  const vehicle = allVehicles.find((v) => v.id === id) || null;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryReference, setEnquiryReference] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(() => {
    if (!vehicle) return false;
    const saved = localStorage.getItem(`saved-vehicle-${id}`);
    return saved === "true";
  });
  const [saveTooltip, setSaveTooltip] = useState(false);
  const [shareTooltip, setShareTooltip] = useState(false);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const handleSave = useCallback(() => {
    if (!id) return;
    const newSaved = !isSaved;
    setIsSaved(newSaved);
    localStorage.setItem(`saved-vehicle-${id}`, String(newSaved));
    setSaveTooltip(true);
    setTimeout(() => setSaveTooltip(false), 2000);
  }, [id, isSaved]);

  const handleShare = useCallback(async () => {
    if (!vehicle) return;
    const shareData = {
      title: `${vehicle.year} ${vehicle.manufacturer} ${vehicle.model}`,
      text: `${vehicle.price} — ${vehicle.location}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareTooltip(true);
        setTimeout(() => setShareTooltip(false), 2000);
      }
    } catch {
      // User cancelled or error
    }
  }, [vehicle]);

  const handleEnquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!vehicle) return;

    const formData = new FormData(e.currentTarget);
    const name = formData.get("enquiry-name") as string;
    const email = formData.get("enquiry-email") as string;
    const phone = formData.get("enquiry-phone") as string;
    const message = formData.get("enquiry-message") as string;

    setEnquiryLoading(true);
    setEnquiryError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          country: "GB",
          enquiryType: "vehicle",
          vehicleDetails: `${vehicle.year} ${vehicle.manufacturer} ${vehicle.model} (${vehicle.id})`,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.error || "Failed to submit enquiry. Please try again.");
      }

      setEnquirySuccess(true);
      setEnquiryReference(data.data?.reference || null);
    } catch (error) {
      setEnquiryError(error instanceof Error ? error.message : "An unexpected error occurred. Please try again.");
    } finally {
      setEnquiryLoading(false);
    }
  };

  const openEnquiryModal = useCallback(() => {
    lastFocusedRef.current = document.activeElement as HTMLElement;
    setIsEnquiryOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsEnquiryOpen(false);
    document.body.style.overflow = "";
    setTimeout(() => {
      setEnquirySuccess(false);
      setEnquiryReference(null);
      setEnquiryError(null);
      lastFocusedRef.current?.focus();
    }, 200);
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isLightboxOpen && !isEnquiryOpen) return;
    if (e.key === "Escape") {
      if (isLightboxOpen) setIsLightboxOpen(false);
      else closeEnquiryModal();
    }
    if (isLightboxOpen) {
      if (e.key === "ArrowLeft") setCurrentImageIndex((prev) => (prev === 0 ? (vehicle?.images.length ?? 1) - 1 : prev - 1));
      if (e.key === "ArrowRight") setCurrentImageIndex((prev) => (prev === (vehicle?.images.length ?? 1) - 1 ? 0 : prev + 1));
    }
  }, [isLightboxOpen, isEnquiryOpen, vehicle?.images.length, closeEnquiryModal]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!vehicle) {
    return (
      <motion.div
        className="section section-ivory min-h-[60vh] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center container-aether">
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
            The vehicle you&apos;re looking for doesn&apos;t exist or has been sold.
          </motion.p>
          <Link
            href="/vehicles"
            className="btn btn-primary inline-flex items-center gap-2"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              Back to Inventory
            </motion.span>
          </Link>
        </div>
      </motion.div>
    );
  }

  const specs = [
    { label: "Year", value: vehicle.year.toString(), mono: false },
    { label: "Transmission", value: vehicle.transmission, mono: false },
    { label: "Drivetrain", value: vehicle.drivetrain, mono: false },
    { label: "Fuel Type", value: vehicle.fuelType, mono: false },
    { label: "Mileage", value: `${vehicle.mileage.toLocaleString()} km`, mono: true },
    { label: "Location", value: vehicle.location, mono: false },
    { label: "Origin", value: vehicle.origin, mono: false },
    { label: "Status", value: vehicle.status, mono: false },
    { label: "Power", value: vehicle.power, mono: true },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Available": return "bg-emerald/20 text-emerald border-emerald/30";
      case "In Transit": return "bg-amber/20 text-amber border-amber/30";
      case "Reserved": return "bg-violet/20 text-violet border-violet/30";
      default: return "bg-muted-grey/20 text-muted-grey border-muted-grey/30";
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav
        className="w-full py-4 px-0 bg-warm-ivory border-b border-champagne/10"
        aria-label="Breadcrumb"
      >
        <div className="container-aether">
          <ol className="flex items-center gap-2 font-mono text-xs text-muted-grey" role="list">
            <li>
              <Link href="/" className="hover:text-champagne transition-colors">Home</Link>
            </li>
            <li aria-hidden="true" className="text-champagne">/</li>
            <li>
              <Link href="/vehicles" className="hover:text-champagne transition-colors">Vehicles</Link>
            </li>
            <li aria-hidden="true" className="text-champagne">/</li>
            <li aria-current="page" className="text-obsidian font-medium truncate max-w-[200px]">
              {vehicle.year} {vehicle.manufacturer} {vehicle.model}
            </li>
          </ol>
        </div>
      </nav>

      {/* Main Content */}
      <main className="section section-ivory pt-0" id="main-content">
        <div className="container-aether">
          {/* Hero Gallery Section */}
          <section aria-labelledby="gallery-heading" className="mb-16 lg:mb-20">
            <motion.div
              className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-obsidian/5"
              initial="hidden"
              whileInView="visible"
              variants={scaleInVariants}
              viewport={{ once: true, margin: "-100px" }}
            >
              {vehicle.images.length > 0 ? (
                <Image
                  src={vehicle.images[currentImageIndex]}
                  alt={`${vehicle.manufacturer} ${vehicle.model} ${vehicle.year} - Image ${currentImageIndex + 1} of ${vehicle.images.length}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover transition-opacity duration-500"
                  style={{
                    animation: "kenBurns 20s ease-in-out infinite alternate",
                    transformOrigin: "center center",
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-grey/50">
                  No image available
                </div>
              )}

              <style jsx global>{`
                @keyframes kenBurns {
                  0% { transform: scale(1) translate(0, 0); }
                  100% { transform: scale(1.05) translate(2%, 2%); }
                }
                @media (prefers-reduced-motion: reduce) {
                  @keyframes kenBurns {
                    0%, 100% { transform: scale(1) translate(0, 0); }
                  }
                }
              `}</style>

              {/* Status badge */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusVariant(vehicle.status)}`}>
                  {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1).replace("-", " ")}
                  {vehicle.isDemo && (
                    <span className="ml-2 px-2 py-0.5 bg-champagne/20 text-champagne-dark text-xs font-medium rounded-full">
                      Demo
                    </span>
                  )}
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

              {/* Lightbox trigger */}
              <button
                onClick={() => setIsLightboxOpen(true)}
                className="absolute inset-0 focus:outline-none focus:ring-2 focus:ring-champagne focus:ring-offset-2 focus:ring-offset-obsidian"
                aria-label="Open fullscreen gallery"
              />
            </motion.div>

            {/* Thumbnails */}
            {vehicle.images.length > 1 && (
              <motion.div
                className="grid grid-cols-4 gap-3 mt-4"
                initial="hidden"
                whileInView="visible"
                variants={staggerFadeUpVariants.container}
                style={{ transitionDelay: "100ms" }}
                viewport={{ once: true, margin: "-100px" }}
                role="tablist"
                aria-label="Thumbnail navigation"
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
                    <Image
                      src={img}
                      alt=""
                      fill
                      sizes="200px"
                      className="object-cover"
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
          </section>

          {/* Editorial Layout: 2-column desktop, stacked mobile */}
          <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
            {/* Left Column: Gallery + Specs + Highlights */}
            <div className="space-y-12 lg:space-y-16">
              {/* Vehicle Header */}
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
                <p className="font-body text-muted-grey mt-2 flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {vehicle.location}
                </p>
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
                  <ul className="flex flex-wrap gap-3" role="list">
                    {vehicle.highlights.map((highlight: string, index: number) => (
                      <motion.li
                        key={index}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-graphite text-champagne font-body text-sm"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05, duration: 0.3 }}
                      >
                        <Shield className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Specifications - Spec Card Pattern */}
              <motion.div
                className="border-t border-champagne/10 pt-8"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "300ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <h2 className="font-display text-2xl font-medium text-obsidian mb-4">Specifications</h2>
                <dl className="space-y-0" role="list">
                  {specs.map((spec, index) => (
                    <motion.div
                      key={spec.label}
                      className={`flex items-center justify-between px-4 py-4 ${index % 2 === 1 ? "bg-warm-ivory" : "bg-white"} border-b border-champagne/10 last:border-b-0`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                      role="listitem"
                    >
                      <dt className="font-body text-xs text-muted-grey uppercase tracking-wider font-medium">
                        {spec.label}
                      </dt>
                      <dd className={`font-mono text-base font-medium text-obsidian text-right max-w-[60%] ${spec.mono ? "" : "font-body"}`}>
                        {spec.value}
                      </dd>
                    </motion.div>
                  ))}
                </dl>
              </motion.div>

              {/* CTA Actions - Mobile only (desktop has sidebar) */}
              <motion.div
                className="lg:hidden border-t border-champagne/10 pt-8 flex flex-col gap-4"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "400ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <button
                  onClick={openEnquiryModal}
                  className="btn btn-primary flex-1 inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  Enquire About This Vehicle
                </button>
                <Link
                  href="/vehicles"
                  className="btn btn-secondary-light flex-1 inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  Continue Browsing
                </Link>
              </motion.div>

              {/* Share / Save - Mobile */}
              <motion.div
                className="lg:hidden flex items-center gap-4 pt-4 border-t border-champagne/10"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "500ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <span className="font-body text-sm text-muted-grey">Share:</span>
                <button
                  onClick={handleShare}
                  className="relative p-2 rounded-lg bg-obsidian/5 hover:bg-champagne/10 text-muted-grey hover:text-champagne transition-colors"
                  aria-label="Share vehicle"
                >
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                  {shareTooltip && (
                    <motion.span
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-graphite text-champagne text-xs rounded whitespace-nowrap"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Copied!
                    </motion.span>
                  )}
                </button>
                <button
                  onClick={handleSave}
                  className="relative p-2 rounded-lg bg-obsidian/5 hover:bg-champagne/10 text-muted-grey hover:text-champagne transition-colors"
                  aria-label={isSaved ? "Remove from favourites" : "Save to favourites"}
                >
                  <Heart className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} aria-hidden="true" />
                  {saveTooltip && (
                    <motion.span
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-graphite text-champagne text-xs rounded whitespace-nowrap"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {isSaved ? "Saved" : "Removed"}
                    </motion.span>
                  )}
                </button>
              </motion.div>
            </div>

            {/* Right Column: Sticky Sidebar */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <motion.div
                className="space-y-6 p-6 lg:p-8 rounded-2xl bg-white border border-champagne/10"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "100ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                {/* Price */}
                <div className="border-b border-champagne/10 pb-6">
                  <span className="font-body text-sm text-muted-grey uppercase tracking-wider">Price</span>
                  <p className="font-display text-3xl md:text-4xl font-medium text-champagne mt-2">{vehicle.price}</p>
                </div>

                {/* Enquire CTA - Primary */}
                <button
                  onClick={openEnquiryModal}
                  className="btn btn-primary w-full inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  Enquire About This Vehicle
                </button>

                {/* Save / Share - Ghost buttons */}
                <div className="border-t border-champagne/10 pt-6 flex flex-col gap-3">
                  <button
                    onClick={handleShare}
                    className="relative btn btn-ghost w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-left"
                    aria-label="Share vehicle"
                  >
                    <Share2 className="h-5 w-5" aria-hidden="true" />
                    <span>Share</span>
                    <ExternalLink className="h-4 w-4 opacity-50" aria-hidden="true" />
                    {shareTooltip && (
                      <motion.span
                        className="absolute right-4 px-2 py-1 bg-graphite text-champagne text-xs rounded whitespace-nowrap"
                        initial={{ opacity: 0, x: 4 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        Copied!
                      </motion.span>
                    )}
                  </button>
                  <button
                    onClick={handleSave}
                    className="relative btn btn-ghost w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-left"
                    aria-label={isSaved ? "Remove from favourites" : "Save to favourites"}
                  >
                    <Heart className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} aria-hidden="true" />
                    <span>{isSaved ? "Saved" : "Save"}</span>
                    <Save className="h-4 w-4 opacity-50" aria-hidden="true" />
                    {saveTooltip && (
                      <motion.span
                        className="absolute right-4 px-2 py-1 bg-graphite text-champagne text-xs rounded whitespace-nowrap"
                        initial={{ opacity: 0, x: 4 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        {isSaved ? "Saved" : "Removed"}
                      </motion.span>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen image gallery"
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.div
              className="relative max-w-[90vw] max-h-[90vh]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="absolute -top-14 right-0 p-2 rounded-full bg-graphite/50 hover:bg-graphite text-white transition-colors focus:outline-none focus:ring-2 focus:ring-champagne"
                aria-label="Close gallery"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>

              <button
                onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? vehicle.images.length - 1 : prev - 1))}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 lg:-translate-x-12 p-2 rounded-full bg-graphite/50 hover:bg-graphite text-white transition-colors focus:outline-none focus:ring-2 focus:ring-champagne"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" aria-hidden="true" />
              </button>

              <motion.img
                src={vehicle.images[currentImageIndex]}
                alt={`${vehicle.manufacturer} ${vehicle.model} ${vehicle.year} - Image ${currentImageIndex + 1} of ${vehicle.images.length}`}
                className="max-w-[90vw] max-h-[90vh] object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <button
                onClick={() => setCurrentImageIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1))}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 lg:translate-x-12 p-2 rounded-full bg-graphite/50 hover:bg-graphite text-white transition-colors focus:outline-none focus:ring-2 focus:ring-champagne"
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" aria-hidden="true" />
              </button>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:-translate-y-16 flex gap-2" role="tablist" aria-label="Image gallery">
                {vehicle.images.map((_: string, index: number) => (
                  <button
                    key={index}
                    onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(index); }}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex ? "bg-champagne w-6" : "bg-white/30 hover:bg-white"}`}
                    role="tab"
                    aria-selected={index === currentImageIndex}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {isEnquiryOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            onClick={closeEnquiryModal}
          >
            <motion.div
              className="relative w-full max-w-md bg-graphite rounded-2xl p-6 lg:p-8 shadow-xl max-h-[90vh] overflow-y-auto text-on-dark"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 id="enquiry-modal-title" className="font-display text-2xl font-medium text-warm-ivory">
                    Enquire About {vehicle.year} {vehicle.manufacturer} {vehicle.model}
                  </h2>
                  <p className="font-body text-champagne mt-1">{vehicle.price}</p>
                </div>
                <button
                  onClick={closeEnquiryModal}
                  className="p-2 rounded-lg bg-obsidian/50 hover:bg-champagne/10 text-muted-grey-light hover:text-champagne transition-colors"
                  aria-label="Close enquiry form"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {enquirySuccess ? (
                <motion.div
                  className="space-y-4 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald/20 text-emerald mb-4">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-warm-ivory">Enquiry Submitted</h3>
                  <p className="font-body text-muted-grey-light">
                    Thank you for your interest in the {vehicle?.year} {vehicle?.manufacturer} {vehicle?.model}.
                    We&apos;ll be in touch shortly.
                  </p>
                  {enquiryReference && (
                    <p className="font-body text-sm text-muted-grey-light">
                      Your reference: <span className="font-mono font-medium text-warm-ivory">{enquiryReference}</span>
                    </p>
                  )}
                  <div className="flex gap-4 pt-4 justify-center">
                    <button
                      onClick={() => {
                        closeEnquiryModal();
                      }}
                      className="btn btn-secondary"
                    >
                      Close
                    </button>
                    <Link
                      href="/vehicles"
                      className="btn btn-primary"
                      onClick={() => closeEnquiryModal()}
                    >
                      Browse More Vehicles
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <form className="space-y-4" onSubmit={handleEnquirySubmit}>
                  {enquiryError && (
                    <motion.div
                      className="p-4 rounded-xl bg-rose/20 border border-rose/30 text-rose font-body text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                    >
                      {enquiryError}
                    </motion.div>
                  )}
                  <div>
                    <label htmlFor="enquiry-name" className="label text-on-dark">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="enquiry-name"
                      name="enquiry-name"
                      required
                      disabled={enquiryLoading}
                      className="input bg-white/5 border-champagne/20 text-warm-ivory placeholder:text-muted-grey-light/50 focus:ring-2 focus:ring-champagne focus:border-transparent disabled:opacity-50"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-email" className="label text-on-dark">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="enquiry-email"
                      name="enquiry-email"
                      required
                      disabled={enquiryLoading}
                      className="input bg-white/5 border-champagne/20 text-warm-ivory placeholder:text-muted-grey-light/50 focus:ring-2 focus:ring-champagne focus:border-transparent disabled:opacity-50"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-phone" className="label text-on-dark">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="enquiry-phone"
                      name="enquiry-phone"
                      disabled={enquiryLoading}
                      className="input bg-white/5 border-champagne/20 text-warm-ivory placeholder:text-muted-grey-light/50 focus:ring-2 focus:ring-champagne focus:border-transparent disabled:opacity-50"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="label text-on-dark">
                      Your Message *
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="enquiry-message"
                      required
                      disabled={enquiryLoading}
                      rows={4}
                      className="input bg-white/5 border-champagne/20 text-warm-ivory placeholder:text-muted-grey-light/50 focus:ring-2 focus:ring-champagne focus:border-transparent resize-none disabled:opacity-50"
                      placeholder="I&apos;m interested in this vehicle. Please provide more details about shipping to my country..."
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={closeEnquiryModal}
                      disabled={enquiryLoading}
                      className="btn btn-secondary flex-1 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={enquiryLoading}
                      className="btn btn-primary flex-1 disabled:opacity-50"
                    >
                      {enquiryLoading ? (
                        <>
                          <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Enquiry"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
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
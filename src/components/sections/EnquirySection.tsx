"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, ChevronDown, ChevronRight, CheckCircle, AlertCircle, ArrowRight, ShieldCheck, MessageSquare, FileCheck } from "lucide-react";
import Link from "next/link";
import { staggerFadeUpVariants, fadeUpVariants, slideInVariants, scaleInVariants } from "@/lib/motion";
import { companyConfig, companyHours, hasWhatsApp, hasEmail, buildWhatsAppUrl } from "@/data/company";
import { enquirySchema, type EnquiryResponse } from "@/lib/validation/enquiry";
import { COUNTRIES, getDialCode } from "@/lib/region";
import { useRegion } from "@/lib/region-context";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

const faqs = [
  {
    question: "What countries can you import to or export from?",
    answer:
      "Many routes are possible, but availability depends on the specific vehicle, destination rules and shipping options. Send an enquiry with the vehicle and destination and we'll confirm what is — and isn't — possible before anything is agreed.",
  },
  {
    question: "How long does an import or export take?",
    answer:
      "Timelines depend on sourcing, the shipping method and customs processing in both countries. We'll outline an estimated timeline for your specific enquiry. We don't quote fixed transit times until the route has been confirmed.",
  },
  {
    question: "What vehicles can you source?",
    answer:
      "Tell us the make, model, year and specification you want. We'll look into appropriate sourcing options for that vehicle and share what is available, with condition and history information where it can be obtained. Nothing is purchased on your behalf without your agreement.",
  },
  {
    question: "How does payment work?",
    answer:
      "Payment terms are agreed in writing before any commitment — what is paid, when, and what happens if the vehicle cannot be shipped as planned. Please don't send payment based solely on this website; confirm the terms with us first.",
  },
  {
    question: "Do you handle registration and homologation?",
    answer:
      "Requirements vary by country and vehicle. We can explain the checks that typically apply for your destination and confirm what is required for the specific vehicle before you commit.",
  },
  {
    question: "What if the vehicle has issues on arrival?",
    answer:
      "Before shipment we agree what checks will be carried out and what applies if the vehicle arrives damaged or different from its description. Those terms are set out per transaction — ask us to explain them before you commit.",
  },
];

// Country options come from the shared region list (see @/lib/region) so the
// header country switcher and this form always offer the same countries.

const ENQUIRY_TYPES = ["import", "export", "general", "vehicle", "custom"] as const;
type EnquiryType = (typeof ENQUIRY_TYPES)[number];

const ENQUIRY_TYPE_LABELS: Record<EnquiryType, string> = {
  import: "Import a vehicle",
  export: "Export a vehicle",
  general: "General enquiry",
  vehicle: "A specific vehicle",
  custom: "Something else",
};

interface FormValues {
  name: string;
  email: string;
  phone: string;
  country: string;
  vehicleDetails: string;
  message: string;
  enquiryType: EnquiryType;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

interface DeliveryResult {
  reference: string | null;
  adapters: string[];
  recordedOnly: boolean;
  /** Static-build handoff (GitHub Pages): prefilled WhatsApp/mailto URL. */
  handoffUrl?: string | null;
  handoffLabel?: string;
}

const INITIAL_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  country: "",
  vehicleDetails: "",
  message: "",
  enquiryType: "general",
};

const FIELD_LABELS: Record<keyof FormValues, string> = {
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  country: "Destination country",
  vehicleDetails: "Vehicle details",
  message: "Your message",
  enquiryType: "Enquiry type",
};

function fieldAnchorId(field: keyof FormValues): string {
  return field === "enquiryType" ? "enquiryType-import" : field;
}

/**
 * Builds success copy that reflects only what the API actually reported.
 * The API returns the adapters that succeeded; when only LOG succeeded the
 * enquiry was recorded in the server log for this demonstration and was NOT
 * emailed or stored, so the copy must say exactly that.
 */
function describeDelivery(result: DeliveryResult): { title: string; lines: string[] } {
  const referenceLine = result.reference
    ? `Reference: ${result.reference}`
    : "Your enquiry has been accepted by the server.";

  if (result.handoffUrl) {
    return {
      title: "Your enquiry is ready to send",
      lines: [
        "This static site has no enquiry server, so nothing has been sent yet.",
        `Tap “${result.handoffLabel}” below to open it with your enquiry filled in — press send there to deliver it to us.`,
      ],
    };
  }

  if (result.recordedOnly) {
    return {
      title: "Enquiry recorded for this demonstration",
      lines: [
        referenceLine,
        "In this demonstration the enquiry was recorded in the server log only — it has not been emailed and is not stored in a database, so no reply will follow from this submission. The confirmation shown here reflects only what the server actually did.",
      ],
    };
  }

  const deliveredVia: string[] = [];
  if (result.adapters.includes("EMAIL")) deliveredVia.push("sent by email");
  if (result.adapters.includes("DATABASE")) deliveredVia.push("stored in our database");
  if (result.adapters.includes("WEBHOOK")) deliveredVia.push("sent to our workflow system");

  return {
    title: "Enquiry received",
    lines: [
      referenceLine,
      deliveredVia.length > 0
        ? `It has been ${deliveredVia.join(" and ")}. Please keep your reference for any follow-up.`
        : "It has been accepted by the server. Please keep your reference for any follow-up.",
    ],
  };
}

export function EnquirySection() {
  const { country: regionCountry } = useRegion();
  const lastRegionRef = useRef("GB");
  const lastDialRef = useRef(getDialCode("GB"));
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [formState, setFormState] = useState<FormValues>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<DeliveryResult | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  // Preselect enquiry type / vehicle interest from in-page CTAs:
  // ImportExportPanels dispatches "aether:enquire-type"; the vehicle
  // overlay dispatches "aether:enquire-vehicle". A legacy ?type= query
  // (old /contact links after redirect) is still honoured on mount.
  useEffect(() => {
    const applyType = (type: unknown) => {
      if (typeof type === "string" && (ENQUIRY_TYPES as readonly string[]).includes(type)) {
        setFormState((prev) => ({ ...prev, enquiryType: type as EnquiryType }));
      }
    };
    const onType = (event: Event) => {
      applyType((event as CustomEvent<{ enquiryType?: unknown }>).detail?.enquiryType);
    };
    const onVehicle = (event: Event) => {
      const name = (event as CustomEvent<{ vehicleName?: unknown }>).detail?.vehicleName;
      if (typeof name === "string" && name) {
        setFormState((prev) => ({
          ...prev,
          enquiryType: "vehicle",
          vehicleDetails: name,
        }));
      }
    };
    window.addEventListener("aether:enquire-type", onType);
    window.addEventListener("aether:enquire-vehicle", onVehicle);
    const raf = window.requestAnimationFrame(() => {
      applyType(new URLSearchParams(window.location.search).get("type"));
    });
    return () => {
      window.removeEventListener("aether:enquire-type", onType);
      window.removeEventListener("aether:enquire-vehicle", onVehicle);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  // Preselect destination country from the header region switcher. Only
  // overwrites while the field is empty or still holds the previous region,
  // so a country the visitor picked themselves is never clobbered.
  useEffect(() => {
    if (regionCountry === lastRegionRef.current) return;
    const previous = lastRegionRef.current;
    lastRegionRef.current = regionCountry;
    const raf = window.requestAnimationFrame(() => {
      setFormState((prev) =>
        prev.country === "" || prev.country === previous
          ? { ...prev, country: regionCountry }
          : prev,
      );
    });
    return () => window.cancelAnimationFrame(raf);
  }, [regionCountry]);

  // Phone country code follows the selected location: when the typed
  // number already carries the previous dial prefix, swap it live.
  useEffect(() => {
    const dial = getDialCode(regionCountry);
    const previousDial = lastDialRef.current;
    if (dial === previousDial) return;
    lastDialRef.current = dial;
    const raf = window.requestAnimationFrame(() => {
      setFormState((prev) => {
        if (
          previousDial &&
          prev.phone.startsWith(previousDial) &&
          prev.phone.length > previousDial.length + 2
        ) {
          return { ...prev, phone: `${dial}${prev.phone.slice(previousDial.length)}` };
        }
        return prev;
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [regionCountry]);

  const isSubmitting = submitStatus === "submitting";
  const fieldErrorEntries = Object.entries(fieldErrors).filter(
    (entry): entry is [keyof FormValues, string] => Boolean(entry[1]),
  );
  const showErrorSummary = submitStatus === "error" && (fieldErrorEntries.length > 0 || Boolean(submitError));

  const focusErrorSummary = () => {
    // Wait for the summary to render, then move focus to it so keyboard and
    // screen-reader users land on the problem list instead of hunting for it.
    window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value } as FormValues));
    // Clear that field's error as soon as the user starts correcting it.
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    setResult(null);

    // Client-side validation with the same schema the API enforces, so
    // errors appear inline next to the fields that need attention.
    // Add the selected location's dial code when the visitor typed a
    // national number without one (server schema accepts +DDD …).
    const trimmedPhone = formState.phone.trim();
    const dial = getDialCode(regionCountry);
    const phone =
      trimmedPhone && dial && !trimmedPhone.startsWith("+") && !trimmedPhone.startsWith("00")
        ? `${dial} ${trimmedPhone}`
        : formState.phone;
    const payload = { ...formState, phone, website: honeypot };
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".") as keyof FormValues;
        if (key in FIELD_LABELS && !errors[key]) {
          errors[key] = issue.message;
        }
      }
      setFieldErrors(errors);
      setSubmitStatus("error");
      focusErrorSummary();
      return;
    }

    setFieldErrors({});
    setSubmitStatus("submitting");

    try {
      // GitHub Pages is static-only with no enquiry server: the Pages
      // build sets NEXT_PUBLIC_ENQUIRY_MODE=handoff, so the validated
      // enquiry is handed off as a prefilled WhatsApp/email message
      // instead of a POST. Other builds POST to the API as before.
      if (process.env.NEXT_PUBLIC_ENQUIRY_MODE === "handoff") {
        const data = parsed.data;
        const countryLabel =
          COUNTRIES.find((c) => c.code === data.country)?.label ??
          data.country;
        const summary = [
          "Hello, I'd like to enquire about a vehicle via the Aether Auto Trade website.",
          `Enquiry type: ${ENQUIRY_TYPE_LABELS[data.enquiryType]}`,
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Destination country: ${countryLabel}`,
          data.vehicleDetails?.trim()
            ? `Vehicle: ${data.vehicleDetails.trim()}`
            : null,
          data.message.trim() ? `Message: ${data.message.trim()}` : null,
        ]
          .filter(Boolean)
          .join("\n");
        const whatsappUrl = buildWhatsAppUrl(summary);
        setResult({
          reference: null,
          adapters: [],
          recordedOnly: false,
          handoffUrl:
            whatsappUrl ??
            `mailto:${companyConfig.email}?subject=${encodeURIComponent(
              `Website enquiry — ${data.name}`,
            )}&body=${encodeURIComponent(summary)}`,
          handoffLabel: whatsappUrl ? "Send via WhatsApp" : "Send via email",
        });
        setSubmitStatus("success");
        return;
      }

      const response = await fetch(
        process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "/api/enquiry",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        },
      );

      let data: EnquiryResponse | null = null;
      try {
        data = (await response.json()) as EnquiryResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors as FieldErrors);
        }
        setSubmitError(
          data?.error || "Submission failed. Please check your details and try again.",
        );
        setSubmitStatus("error");
        focusErrorSummary();
        return;
      }

      const adapters = data.data?.adapters ?? [];
      const recordedOnly =
        data.data?.recordedOnly ??
        (adapters.length === 0 || adapters.every((adapter) => adapter === "LOG"));
      setResult({
        reference: data.data?.reference ?? null,
        adapters,
        recordedOnly,
      });
      setSubmitStatus("success");
      // Only clear the form once the server has accepted the enquiry.
      // On any failure above, the visitor's values are preserved.
      setFormState(INITIAL_FORM);
      setHoneypot("");
    } catch {
      setSubmitError(
        "We couldn't reach the enquiry service. Please check your connection and try again — your details above have been kept.",
      );
      setSubmitStatus("error");
      focusErrorSummary();
    }
  };

  const resetToIdle = () => {
    setSubmitStatus("idle");
    setResult(null);
    setSubmitError(null);
    setFieldErrors({});
  };

  const focusField = (field: keyof FormValues) => {
    document.getElementById(fieldAnchorId(field))?.focus();
  };

  const toggleFaq = (index: number) => {
    setActiveFaqIndex((prev) => (prev === index ? null : index));
  };

  const whatsappUrl = hasWhatsApp()
    ? buildWhatsAppUrl("Hello, I'd like to enquire about your vehicle import/export services.")
    : null;

  const deliveryCopy = result ? describeDelivery(result) : null;
  const phoneDialCode = getDialCode(regionCountry);

  return (
    <>
      <section id="contact" className="section section-dark relative" aria-labelledby="contact-hero-heading">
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
              Contact
            </motion.span>

            <motion.h2
              id="contact-hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-warm-ivory mb-6"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "100ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Tell us where it needs to go.
            </motion.h2>

            <motion.p
              className="font-body text-lg md:text-xl text-muted-grey-light mb-10 leading-relaxed"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "200ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Tell us about the vehicle you&apos;d like to import or export and where it needs to go.
              We&apos;ll explain what&apos;s involved before you commit to anything.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              style={{ transitionDelay: "300ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <a
                href="#enquiry"
                className="btn btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Go to the Enquiry Form
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </a>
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
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <motion.div
              className="self-start lg:sticky lg:top-32"
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              viewport={{ once: true, margin: "-100px" }}
            >
              <p className="eyebrow eyebrow-champagne">Start an enquiry</p>
              <h2
                id="enquiry-heading"
                className="mt-5 font-display text-4xl font-medium tracking-tight text-obsidian md:text-5xl"
              >
                Tell us about
                <br />
                the vehicle.
              </h2>
              <p className="mt-6 max-w-md font-body text-lg leading-relaxed text-muted-on-light">
                Import or export — tell us the vehicle and where it needs to
                go, and we&apos;ll explain what&apos;s involved before you
                commit to anything.
              </p>

              <ul className="mt-10 space-y-6">
                <li className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-champagne/10 text-champagne-strong" aria-hidden="true">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-body text-base font-semibold text-obsidian">
                      Explained before you commit
                    </span>
                    <span className="mt-1 block font-body text-sm leading-relaxed text-muted-on-light">
                      What importing or exporting involves — including costs
                      and checks — before anything is agreed.
                    </span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-champagne/10 text-champagne-strong" aria-hidden="true">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-body text-base font-semibold text-obsidian">
                      Just the essentials
                    </span>
                    <span className="mt-1 block font-body text-sm leading-relaxed text-muted-on-light">
                      Name, destination and a few lines about the vehicle are
                      enough to start.
                    </span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-champagne/10 text-champagne-strong" aria-hidden="true">
                    <FileCheck className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-body text-base font-semibold text-obsidian">
                      Terms agreed upfront
                    </span>
                    <span className="mt-1 block font-body text-sm leading-relaxed text-muted-on-light">
                      Payment and paperwork terms are agreed in writing before
                      any commitment.
                    </span>
                  </span>
                </li>
              </ul>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary-light mt-10 inline-flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  WhatsApp enquiry
                </a>
              )}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeUpVariants}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="overflow-hidden rounded-[1.75rem] border border-obsidian/10 bg-white shadow-[0_35px_80px_-35px_rgba(11,12,14,0.45)]">
                <div
                  className="h-1.5 bg-[linear-gradient(90deg,#a8844c,#c6a15b,#ecd3a0,#c6a15b)]"
                  aria-hidden="true"
                />
                <div className="p-6 sm:p-9">
            {submitStatus === "success" && deliveryCopy ? (
              <motion.div
                className="p-6 md:p-8 rounded-2xl bg-emerald/10 border border-emerald/30"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-body text-base font-medium text-emerald">{deliveryCopy.title}</p>
                    {deliveryCopy.lines.map((line) => (
                      <p key={line} className="font-body text-sm text-emerald/80 mt-2 leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
                {result?.handoffUrl && (
                  <a
                    href={result.handoffUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-6 mr-3 inline-flex items-center"
                  >
                    {result.handoffLabel}
                  </a>
                )}
                <Button
                  type="button"
                  variant="secondary"
                  onClick={resetToIdle}
                  className="mt-6"
                >
                  Send another enquiry
                </Button>
              </motion.div>
            ) : (
              <form
                className="space-y-5"
                noValidate
                onSubmit={handleSubmit}
                aria-busy={isSubmitting || undefined}
              >
                {showErrorSummary && (
                  <div
                    ref={errorSummaryRef}
                    tabIndex={-1}
                    role="alert"
                    className="p-4 md:p-5 rounded-xl bg-red/10 border border-red/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-red flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-body text-sm font-medium text-red">
                          Please correct the following:
                        </p>
                        {fieldErrorEntries.length > 0 ? (
                          <ul className="mt-2 space-y-1">
                            {fieldErrorEntries.map(([field, message]) => (
                              <li key={field}>
                                <button
                                  type="button"
                                  onClick={() => focusField(field)}
                                  className="font-body text-sm text-red/90 underline underline-offset-2 hover:text-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded"
                                >
                                  {FIELD_LABELS[field]}: {message}
                                </button>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          submitError && (
                            <p className="font-body text-sm text-red/80 mt-1">{submitError}</p>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <fieldset disabled={isSubmitting} className="space-y-5 m-0 p-0 border-0 min-w-0">
                  <legend className="sr-only">Your details</legend>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id="name"
                      name="name"
                      label="Full name *"
                      type="text"
                      required
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      error={fieldErrors.name}
                      placeholder="John Smith"
                    />
                    <Input
                      id="email"
                      name="email"
                      label="Email address *"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      value={formState.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      error={fieldErrors.email}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id="phone"
                      name="phone"
                      label="Phone number"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formState.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      error={fieldErrors.phone}
                      helperText={
                        phoneDialCode
                          ? `Optional — we'll add ${phoneDialCode} if you leave it out`
                          : "Optional"
                      }
                      placeholder={phoneDialCode ? `${phoneDialCode} …` : "+1 (555) 000-0000"}
                    />
                    <Select
                      id="country"
                      name="country"
                      label="Destination country *"
                      required
                      value={formState.country}
                      onChange={(e) => updateField("country", e.target.value)}
                      error={fieldErrors.country}
                      placeholder="Select country"
                      options={COUNTRIES.map((c) => ({ value: c.code, label: c.label }))}
                    />
                  </div>

                  <div>
                    <fieldset
                      className="m-0 p-0 border-0"
                      aria-describedby={fieldErrors.enquiryType ? "enquiryType-error" : undefined}
                    >
                      <legend className="label mb-3">
                        I want to <span aria-hidden="true">*</span>
                        <span className="sr-only">Enquiry type</span>
                      </legend>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {ENQUIRY_TYPES.map((type) => (
                          <label
                            key={type}
                            className={`relative inline-flex cursor-pointer items-center justify-center rounded-full border px-4 py-2.5 text-center font-body text-sm font-medium transition-all duration-200 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-champagne-strong ${
                              formState.enquiryType === type
                                ? "border-obsidian bg-obsidian text-warm-ivory shadow-md"
                                : "border-graphite/20 bg-white text-graphite hover:border-champagne hover:text-obsidian"
                            }`}
                          >
                            <input
                              type="radio"
                              id={`enquiryType-${type}`}
                              name="enquiryType"
                              value={type}
                              checked={formState.enquiryType === type}
                              onChange={(e) => updateField("enquiryType", e.target.value)}
                              className="absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
                            />
                            <span>{ENQUIRY_TYPE_LABELS[type]}</span>
                          </label>
                        ))}
                      </div>
                      {fieldErrors.enquiryType && (
                        <p id="enquiryType-error" className="error-message" role="alert">
                          {fieldErrors.enquiryType}
                        </p>
                      )}
                    </fieldset>
                  </div>

                  <Textarea
                    id="vehicleDetails"
                    name="vehicleDetails"
                    label="Vehicle details"
                    rows={2}
                    value={formState.vehicleDetails}
                    onChange={(e) => updateField("vehicleDetails", e.target.value)}
                    error={fieldErrors.vehicleDetails}
                    helperText="Optional — make, model and year is enough."
                    placeholder="e.g. Porsche 911 GT3 RS, 2023"
                  />

                  <Textarea
                    id="message"
                    name="message"
                    label="Your message *"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    error={fieldErrors.message}
                    helperText={`${formState.message.length}/5000 · import or export, destination and timeline if known.`}
                    placeholder="Tell us what you're looking for and where it's going…"
                  />

                  {/* Honeypot: hidden from people; automated submitters tend to fill it. */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                </fieldset>

                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isSubmitting}
                    className="group w-full inline-flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Sending enquiry…" : "Submit enquiry"}
                    {!isSubmitting && (
                      <ArrowRight
                        className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    )}
                  </Button>
                  <p className="mt-4 text-center font-body text-sm text-muted-on-light">
                    Fields marked <span aria-hidden="true">*</span>
                    <span className="sr-only">with an asterisk</span> are required.
                    We&apos;ll only use your details to deal with this enquiry.
                  </p>
                </div>

                <p className="border-t border-graphite/10 pt-5 font-body text-xs leading-relaxed text-muted-on-light">
                  Demonstration site — submissions are recorded in the server log
                  only and are not emailed. The confirmation after sending states
                  exactly what happened.
                </p>
              </form>
            )}
                </div>
              </div>
            </motion.div>
          </div>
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
              Quick answers to common questions. Can&apos;t find what you need? Use the enquiry form above.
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
                  id={`faq-question-${index}`}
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
                Tell Us the Vehicle and Destination
              </motion.h2>

              <motion.p
                className="font-body text-lg text-muted-grey-light mb-10 leading-relaxed"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "200ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                Share the vehicle and destination in the enquiry form. We&apos;ll explain the
                shipping, duty and compliance steps that typically apply — no commitment required.
              </motion.p>

              <motion.a
                href="#enquiry"
                className="btn btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4"
                initial="hidden"
                whileInView="visible"
                variants={fadeUpVariants}
                style={{ transitionDelay: "300ms" }}
                viewport={{ once: true, margin: "-100px" }}
              >
                Go to the Enquiry Form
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
              Prefer a direct conversation? Email, message or visit us —
              demonstration contact details shown for this client preview.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto"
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
                <p className="break-all font-body text-muted-grey-light">{companyConfig.email}</p>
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
                <p className="font-body text-muted-grey-light">{companyConfig.whatsappNumber}</p>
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
              </motion.a>
            )}

            <motion.div
              className="p-6 md:p-8 rounded-2xl bg-obsidian/50 border border-champagne/10 hover:border-champagne/30 transition-colors text-center"
              initial="hidden"
              whileInView="visible"
              variants={staggerFadeUpVariants.item}
              style={{ transitionDelay: "300ms" }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="p-3 rounded-lg bg-champagne/10 text-champagne w-fit mx-auto mb-4">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-medium text-warm-ivory mb-2">Opening Hours</h3>
              <p className="font-body text-muted-grey-light">{companyHours}</p>
              <p className="font-body text-sm text-muted-grey-light/80 mt-1">Sunday · By appointment</p>
            </motion.div>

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
              className="font-body text-lg text-muted-on-light mb-10 leading-relaxed"
            >
              Start with the enquiry form. We&apos;ll explain what importing or exporting your
              vehicle involves — including the costs and checks that apply — before you commit.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#enquiry"
                className="btn btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Start Enquiry
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <Link
                href="#vehicles"
                className="btn btn-secondary-light inline-flex items-center gap-2 text-lg px-8 py-4"
              >
                Browse Inventory
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

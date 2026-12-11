"use client";

/**
 * Country switcher for the header.
 * Desktop: compact country-code button opening a dropdown with a search
 * field and a scrollable country list. Mobile: a native select inside the
 * mobile menu (reliable touch UX).
 *
 * Currency is never shown explicitly: selecting a country automatically
 * presets that country's currency (see region-context) for any converted
 * prices, and presets the enquiry form's destination country.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import { COUNTRIES, getCountry } from "@/lib/region";
import { useRegion } from "@/lib/region-context";

function normalizeQuery(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function RegionSwitcher({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const { country, setCountry } = useRegion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    searchRef.current?.focus();
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const normalizedQuery = useMemo(() => normalizeQuery(query), [query]);
  const filteredCountries = useMemo(
    () =>
      COUNTRIES.filter((c) => {
        if (!normalizedQuery) return true;
        return (
          normalizeQuery(c.label).includes(normalizedQuery) ||
          c.code.toLowerCase().includes(normalizedQuery) ||
          c.dialCode.replace("+", "").includes(normalizedQuery.replace("+", ""))
        );
      }),
    [normalizedQuery],
  );

  const closePanel = () => {
    setOpen(false);
    setQuery("");
  };

  const selectCountry = (code: string) => {
    setCountry(code);
    closePanel();
  };

  if (variant === "mobile") {
    return (
      <div className="mt-6 border-t border-white/10 pt-5">
        <label className="block">
          <span className="mb-2 block font-body text-[11px] font-medium uppercase tracking-[0.25em] text-text-on-dark-muted">
            Country
          </span>
          <select
            aria-label="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-full border border-white/15 bg-graphite px-4 py-3 font-body text-sm text-warm-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-light"
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    );
  }

  const activeCountry = getCountry(country);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => (open ? closePanel() : setOpen(true))}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3 py-2 font-body text-xs font-medium text-text-on-dark-muted transition-colors hover:border-champagne/50 hover:text-warm-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-light"
      >
        <Globe className="h-3.5 w-3.5 text-champagne-light" aria-hidden="true" />
        {country}
        <span className="sr-only"> — {activeCountry.label}, change country</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose your country"
          className="animate-slide-down absolute right-0 top-full z-50 mt-3 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-obsidian p-4 shadow-2xl shadow-black/60"
        >
          <div className="relative mb-3">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-on-dark-muted"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && filteredCountries[0]) {
                  e.preventDefault();
                  selectCountry(filteredCountries[0].code);
                }
              }}
              placeholder="Search countries…"
              aria-label="Search countries"
              className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pl-10 pr-4 font-body text-sm text-warm-ivory placeholder:text-text-on-dark-muted focus:border-champagne/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/50"
            />
          </div>

          <ul className="max-h-60 overflow-y-auto pr-1" aria-label="Countries">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((c) => (
                <li key={c.code}>
                  <button
                    type="button"
                    aria-pressed={c.code === country}
                    onClick={() => selectCountry(c.code)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-body text-sm transition-colors hover:bg-white/5 ${
                      c.code === country ? "text-champagne-light" : "text-warm-ivory"
                    }`}
                  >
                    <span>
                      <span className="mr-2 font-semibold">{c.code}</span>
                      {c.label}
                    </span>
                    {c.code === country && <Check className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-3 py-4 text-center font-body text-sm text-text-on-dark-muted">
                No countries match “{query.trim()}”.
              </li>
            )}
          </ul>

          <p className="mt-3 border-t border-white/10 pt-3 font-body text-[11px] leading-relaxed text-text-on-dark-muted">
            Your country also sets local pricing and presets the enquiry
            destination.
          </p>
        </div>
      )}
    </div>
  );
}

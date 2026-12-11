"use client";

/**
 * Visitor region (country + currency). Defaults GB/GBP on server and first
 * client render (no hydration mismatch), then restores the stored country
 * from localStorage after mount. Currency always follows the selected
 * country (never shown explicitly in the UI).
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { COUNTRIES, getCountry } from "@/lib/region";

const STORAGE_KEY = "aether-region";

interface RegionState {
  country: string;
  currency: string;
}

interface RegionContextValue extends RegionState {
  setCountry: (code: string) => void;
  setCurrency: (code: string) => void;
}

const RegionContext = createContext<RegionContextValue>({
  country: "GB",
  currency: "GBP",
  setCountry: () => {},
  setCurrency: () => {},
});

export function useRegion(): RegionContextValue {
  return useContext(RegionContext);
}

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setRegion] = useState<RegionState>({ country: "GB", currency: "GBP" });

  useEffect(() => {
    // Deferred one frame so the restore is an async callback, not a
    // synchronous setState in the effect body.
    const raf = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as Partial<RegionState>;
        const country = COUNTRIES.some((c) => c.code === parsed.country)
          ? (parsed.country as string)
          : "GB";
        // Currency derives from the country so a previously stored
        // independent currency can never diverge from the selection.
        const currency = getCountry(country).currency;
        setRegion({ country, currency });
      } catch {
        // Storage unavailable/corrupt — keep defaults.
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const persist = useCallback((next: RegionState) => {
    setRegion(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode etc. — selection still applies for this visit.
    }
  }, []);

  const setCountry = useCallback(
    (code: string) => {
      const country = getCountry(code);
      persist({ country: country.code, currency: country.currency });
    },
    [persist],
  );

  const setCurrency = useCallback(
    (code: string) => {
      persist({ country: region.country, currency: code });
    },
    [persist, region.country],
  );

  const value = useMemo(
    () => ({ ...region, setCountry, setCurrency }),
    [region, setCountry, setCurrency],
  );

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

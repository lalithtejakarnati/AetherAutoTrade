"use client";

import { useSyncExternalStore } from "react";

const EMPTY_SUBSCRIBE = () => () => {};

/**
 * Copyright year for the static GitHub Pages export only. Cache Components
 * forbids reading `new Date()` while prerendering a static shell, and the
 * export has no request-time rendering to defer to — so the server snapshot
 * is the build-time NEXT_PUBLIC_BUILD_YEAR (set by the Pages workflow) and
 * the client snapshot corrects it to the visitor's clock after hydration.
 * Normal (Vercel/local) builds render the year server-side in Footer and
 * never mount this.
 */
export function CopyrightYear() {
  const buildYear = Number.parseInt(
    process.env.NEXT_PUBLIC_BUILD_YEAR ?? "",
    10,
  );
  const year = useSyncExternalStore<number | null>(
    EMPTY_SUBSCRIBE,
    () => new Date().getFullYear(),
    () => (Number.isNaN(buildYear) ? null : buildYear),
  );

  return <>{year}</>;
}

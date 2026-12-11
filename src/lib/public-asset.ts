/**
 * Prefix for files in `public/`. Empty for normal builds (Vercel/local);
 * the GitHub Pages build sets NEXT_PUBLIC_BASE_PATH=/AetherAutoTrade
 * because project Pages serves under that subpath, and unoptimized
 * `next/image` passes public srcs through verbatim (no automatic
 * basePath prefixing), so data-layer paths need the prefix explicitly.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function publicAsset(path: string): string {
  return `${BASE_PATH}${path}`;
}

# AETHER AUTO TRADE — FINAL INTEGRATION & RELEASE VERIFICATION REPORT

**Date:** 2026-12-10
**Branch / HEAD:** `main` @ `a5d5141160bcf7bcfcff361288210a0be5ece99` (`chore(release): prepare production release candidate`), 1 commit ahead of `origin/main` (`0 1`). **No commit, push, or deploy was performed in this engagement.**
**Working tree:** heavily dirty (100 porcelain entries at report time) — includes pre-existing uncommitted user work, which was preserved throughout. 29 stale `.claude/worktrees/agent-*` directories were deliberately left untouched.

## VERDICT: BLOCKED

The **code** passes every locally verifiable gate against the final integrated source (build, TypeScript, full-project ESLint, 170/170 unit tests, 92.92% statements coverage, CSP runtime proof, rate-limit runtime proof, accessibility fixes verified in Chromium + Mobile Chrome). Deployment is nevertheless **not cleared**, because:

1. The full Playwright suite was **not** re-run green against the final source over HTTPS. Run 3 (510 passed / 45 failed / 5 skipped) failures were classified with evidence (shared in-memory rate limiter across parallel projects; `upgrade-insecure-requests` breaking WebKit-family hydration on the local `http://` test server) and the underlying defects were fixed/verified with targeted reruns — but a clean full-suite pass on an HTTPS endpoint remains outstanding.
2. Production infrastructure is unverified and cannot be verified without user credentials/authorization: Vercel project link, production env vars, domain/DNS/TLS, distributed KV rate-limit store, and real enquiry email delivery.

This is therefore **not** DEPLOYMENT READY. It is also not a code-quality failure — see "Exact next actions" for the short unblock path.

---

## 1. Workstream status

| WS | Scope | Status | Evidence summary |
|----|-------|--------|------------------|
| WS1 | DB N+1 elimination | **NOT REQUIRED** | No query layer exists. Only DB usage in `src/` is one optional Supabase insert (`src/app/api/enquiry/route.ts:173`). Zero SELECTs repo-wide. |
| WS2 | Indexing / EXPLAIN | **NOT REQUIRED** | No filter/join/sort query patterns exist to justify indexes. No migrations created (no schema in repo). Adding indexes without evidence would violate the engagement rules. |
| WS3 | Caching | **COMPLETE** (audit) | No `unstable_cache`/`revalidate`/`cacheTag`/`force-static`/`no-store` anywhere in `src/`. Data = build-time static imports from `src/data/`. Invalidation = rebuild/redeploy. No user-specific data is ever cached. Note: after the WS6 fix, pages render dynamically per-request (ƒ) except `/vehicles/[id]` (◐ partial) — a deliberate consequence of correct per-request CSP nonces. |
| WS4 | Image loading | **COMPLETE** | VehicleCard, VehicleCategories, vehicle-detail gallery + thumbnails migrated to `next/image` `fill` + responsive `sizes`; below-fold lazy by default; only first featured card + hero use `priority`. Lightbox (on-demand, same cached URL) intentionally unchanged. Run-3 responsive specs: zero failures. |
| WS5 | Optimistic UI | **NOT REQUIRED** | Enquiry submission explicitly excluded by the master prompt (no false success). Verified: success shown only after `response.ok` (`src/app/contact/page.tsx:78`), errors preserve entered data, buttons disabled while submitting. Save-vehicle toggle is localStorage-only (`src/app/vehicles/[id]/page.tsx:28,39`) — no server round-trip to reconcile. |
| WS6 | CSP / nonce / headers | **COMPLETE** | See §7. Runtime-verified twice with curl; zero CSP violations in E2E runs 2–3. Residual follow-up: migrate `middleware.ts` → `proxy.ts` (Next 16.5 deprecation warning; functional today). |
| WS7 | Rate limiting / enquiry reliability | **PARTIAL** | Implementation + 15 unit tests + runtime 429 proof complete (see §8). **Blocked for production:** no distributed KV store configured (fails open on store error; falls back to per-instance in-memory limiter with a loud CRITICAL log — historical "fails closed" claim was false). Real email delivery unverified (no provider credentials; none invented). |
| WS8 | Unit tests / coverage / React correctness | **COMPLETE** | 170/170 pass (7 files). The two historical `motion.test.ts` failures resolved in source (`src/lib/motion.ts:151` unused param removed; test renamed, assertions unchanged). Full-project ESLint exit 0. Coverage §9. |
| WS9 | Browser / accessibility regression | **PARTIAL** | Real `/vehicles` axe defects found and fixed in source, verified 30/30 (Chromium + Mobile Chrome). WebKit/Mobile Safari could not complete hydration against the local `http://` server due to production `upgrade-insecure-requests` (correct on the real HTTPS domain) — environmental artifact, zero CSP violations. Full-suite HTTPS re-run outstanding. |
| WS10 | Final integration / verification | **COMPLETE** (this report) | All gates below run against the final integrated source except where noted. |

## 2. WS1 — N+1 audit (NOT REQUIRED, with evidence)

Fresh grep of `src/` for data access returns exactly one database operation:

| Location | Pattern | Queries before | Queries after | Evidence |
|----------|---------|---------------|---------------|----------|
| `src/app/api/enquiry/route.ts:170-173` | Optional single-row insert into Supabase `enquiries` (only when `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` present) | 1 insert | 1 insert (unchanged) | `grep` shows no `.select(`, no loops over queries, no per-record fetches. The only other `from(` hit is `Buffer.from` (line 50, unrelated). |

Vehicle/company data are static in-repo imports (`src/data/vehicles.ts`, `src/data/company.ts`). There is no ORM, no query layer, and therefore no N+1 surface. Query count before/after: **N/A — zero read queries exist.**

## 3. WS2 — Indexing audit (NOT REQUIRED, with evidence)

| Table | Query pattern | Existing index | Proposed index | Justification |
|-------|---------------|----------------|----------------|---------------|
| (none in repo) | No SELECT/WHERE/ORDER BY/JOIN queries exist in application code | n/a — no schema/migrations in repo | **none** | Master prompt: "Do not add database indexes without evidence." No query-plan evidence can exist for queries that do not exist. The single insert needs no index. |

When a real database-backed listing is introduced, re-audit with `EXPLAIN` at that time.

## 4. WS3 — Cache strategy

| Data | Change frequency | Strategy | TTL | Invalidation | Privacy risk | Verification |
|------|------------------|----------|-----|--------------|--------------|--------------|
| Vehicle/company static data (`src/data/*`) | At deploy time | Build-time module imports; **not** cached per-request in any shared cache | n/a (lifetime of deployment) | Rebuild/redeploy | None — public demo data only, clearly badged "Demonstration" | grep: zero cache directives in `src/` |
| Enquiries (POST `/api/enquiry`) | Per submission | **Never cached** (no-store semantics by absence of any cache layer) | n/a | n/a | None — no shared-cache leakage possible | Route inspection; runtime curl test |
| Rendered pages | Per request | Dynamic SSR (ƒ) except `/vehicles/[id]` (◐) — required so inline scripts are stamped with the per-request CSP nonce at render time | n/a | n/a | None — nonces are per-request, pages contain no user-specific data | Production build route table; curl nonce check (§7) |

**Tradeoff recorded:** correct nonce stamping ended static prerendering for most routes. Per-request SSR cost added vs static serving is **unquantified** (no Lighthouse/field measurement taken; no improvement claimed).

## 5. WS4 — Image audit

| Route / component | Before | After | Priority/LCP |
|-------------------|--------|-------|--------------|
| Hero (`src/components/hero/Hero.tsx`) | `next/image` priority fill `sizes="100vw"` | Unchanged (already compliant; 3D→video→static fallback preserved) | LCP image eager — correct |
| Featured vehicles (`FeaturedVehicles.tsx` → `VehicleCard`) | `priority` on first **two** cards | `priority` on first card only (`index === 0`) | Good |
| Vehicle grid cards (`VehicleCard.tsx:56-63`) | raw/`motion.img` | `next/image` fill, `sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"`, lazy default | Good |
| Category panels (`VehicleCategories.tsx`) | lazy `motion.img` | `next/image` fill + sizes, lazy | Good |
| Vehicle detail main image (`vehicles/[id]/page.tsx`) | `motion.img` | `next/image` fill `priority`, `sizes="(max-width: 1024px) 100vw, 1200px"` | Above-fold — correct |
| Detail thumbnails | raw `<img>` | `next/image` fill `sizes="200px"` | Good |
| Lightbox | `motion.img` | **Unchanged intentionally** — on-demand overlay reusing the already-cached image URL | n/a |

E2E responsive-image specs: **0 failures** in run 3. Client JS on disk (`.next/static/chunks`): **2.2 MB total** (raw, not gzipped); largest chunks 380K / 360K / 240K / 216K / 200K. No Lighthouse run this engagement — historical 99/98 scores are stale and are **not** claimed.

## 6. WS5 — Optimistic UI (NOT REQUIRED, with evidence)

| Action | Current behaviour | Optimistic? | Rollback | Evidence |
|--------|-------------------|-------------|----------|----------|
| Enquiry submit (`src/app/contact/page.tsx`) | `submitStatus` state machine; success **only** after `response.ok` (line 78); failure preserves all entered data (89–92); submit buttons disabled while pending (388/905/912) | **No — excluded by master prompt** (must never imply delivery) | n/a — input preserved on failure, retry = resubmit | Code read; E2E enquiry-flow valid submissions pass (chromium :21/:36/:48 in run 3) |
| Save-vehicle toggle (`vehicles/[id]/page.tsx:28,39`) | localStorage-only toggle | n/a — no server mutation exists | n/a | Code read |

## 7. WS6 — CSP nonce lifecycle (the critical defect, FIXED)

**Original defect chain (verified, all three links):**
1. `vercel.json` shipped a literal `'nonce-{nonce}'` in a static header — Vercel cannot interpolate per-request values; invalid.
2. Middleware set only a response header `x-csp-nonce` and never set a CSP header at all.
3. After fixing 1–2, statically prerendered pages carried build-time inline scripts with **no nonce** while middleware issued a fresh per-request nonce → browsers blocked all hydration scripts → **production app never hydrated** (first prod E2E run: 243 passed / 314 failed).

**Fix:**
- New pure builder `src/lib/security/csp.ts` (16-byte `crypto.getRandomValues` nonce, `x-nonce` request header name, strict prod policy: no `unsafe-eval`/`unsafe-inline` in `script-src`, `frame-ancestors 'none'`, `object-src 'none'`, `upgrade-insecure-requests` in prod only; dev adds `unsafe-eval` + `ws:` only).
- `src/middleware.ts` rewritten: propagates nonce via `NextResponse.next({ request: { headers } })`, sets CSP as response header.
- Literal CSP entry removed from `vercel.json` (HSTS, nosniff, DENY framing, Referrer-Policy, Permissions-Policy, COOP/CORP retained).
- `src/app/layout.tsx` reads `x-nonce` via `await headers()`, stamps `<html nonce={…}>`, and sets `export const instant = false` so Next stamps inline scripts with the request nonce instead of prerendering them.

**Runtime evidence (production server, final source):** response header `'nonce-vW+syOWvgaX3koOW9cByZg=='` **equals** HTML `nonce="vW+syOWvgaX3koOw9cByZg=="` (25 stamped attributes), literal `{nonce}` count **0**, nonce rotates per request. E2E runs 2–3: **zero CSP violations**. 11 builder unit tests pass (`tests/unit/security/csp.test.ts`).

**Known local artifact:** prod CSP `upgrade-insecure-requests` makes WebKit/Mobile Safari upgrade subresources to HTTPS against the local `http://localhost` test server → TLS failures → no hydration in those engines locally (24× `ERR_SSL_PROTOCOL_ERROR` in run-3 log; zero CSP violations; Mobile Chrome hydrates fine over http). On the real HTTPS domain this directive is correct. It was **not** weakened to pass local tests.

## 8. WS7 — Rate limiter verification

Implementation: `src/lib/rate-limit.ts` (pre-existing untracked user work, preserved unchanged). Fixed-window counter; distributed store = Vercel KV/Upstash Redis via REST pipeline (single pipelined request: `SET … NX` + `INCR` + `PTTL`, TTL repaired via `EXPIRE`); env contract `KV_REST_API_URL` + `KV_REST_API_TOKEN`; limits `ENQUIRY_RATE_LIMIT_MAX` (default 5), `ENQUIRY_RATE_LIMIT_WINDOW_MS` (default 3600000). Keys sanitized (`[^a-zA-Z0-9._:-]` → `_`, max 64 chars).

**Behaviour differs from historical claims — verified, not assumed:**
- On store error it **fails OPEN** (`allowed: true`, `source: "bypassed"`, error logged).
- With no KV env in production it falls back to a per-instance in-memory store with a loud CRITICAL log (seen twice per local build — expected without KV locally). This silent-fallback-in-prod is exactly what the master prompt forbids relying on, which is why WS7 is PARTIAL, not COMPLETE.

**Evidence:**
- 15 new unit tests pass (`tests/unit/lib/rate-limit.test.ts`): config defaults/overrides/clamping, key sanitization + truncation, memory-store allow→deny, per-key isolation, window expiry (fake timers), fail-open, store-kind selection, KV pipeline shape + TTL repair + non-OK throw (stubbed fetch).
- Runtime (fresh prod server, port 3102, final source): POSTs 1–5 → HTTP 400 (limiter runs before validation and counts them), **6th → HTTP 429** `{"success":false,"error":"Rate limit exceeded. Try again in 3600 seconds."}`; 7th response headers: `retry-after: 3600`, `x-ratelimit-limit: 5`, `x-ratelimit-remaining: 0`, `x-ratelimit-reset: 1796928561433`.
- Full-suite interference **proven**: all 5 Playwright projects shared one local server + in-memory limiter (5/hr/IP) → later projects received 429 instead of validation messages (chromium error context: "Rate limit exceeded. Try again in 3598 seconds."; live `<< RESPONSE: 429` interleavings in run-3 log). Fresh-server rerun of the two affected validation tests: **2/2 passed**.
- The E2E test `enforces rate limit after 5 submissions` (`tests/e2e/enquiry-flow.spec.ts:107-109`) is a **pre-existing unconditional `test.skip()` stub** — not altered in this engagement; enforcement is instead evidenced by unit tests + curl above. Recorded as test debt.
- **Cannot verify:** real KV concurrency/outage/recovery and email delivery — no credentials exist and none were invented. No delivery claim is made.

## 9. WS8 — Tests, coverage, lint (final source)

| Gate | Command | Exit | Result |
|------|---------|------|--------|
| Production build | `npm run build` | 0 | TS 1611ms; 10/10 pages 455ms; ƒ dynamic routes + ◐ `/vehicles/[id]`; `ƒ Proxy (Middleware)`; CRITICAL rate-limiter warnings ×2 (expected, no KV env) |
| TypeScript | `npx tsc --noEmit` | 0 | clean |
| Unit tests | `npm test` | 0 | **7 files, 170/170 passed** (2.03s) |
| Coverage | `npm run test:coverage` | 0 | Statements **92.92%** (184/198), Branches **86.53%** (135/156), Functions **95%** (57/60), Lines **92.65%** (164/177) — scope = configured instrumented lib files only (e.g. `validation/enquiry.ts` 42.85% stmts individually; not app-wide coverage) |
| Full-project ESLint | `npx eslint . --ignore-pattern …` (CLI ignores for `.claude/worktrees`, `.vitest`, `coverage`, `test-results`, `playwright-report`, `graphify-out`) | 0 | **0 errors, 6 warnings** — all pre-existing test scaffolding (`tests/setup.tsx:27` img-element mock, unused vars in 2 test files). Note: editing `eslint.config.mjs` to bake these ignores in was **blocked by a config-protection hook**; the config change needs user approval (exact patterns above). |
| Accessibility E2E (targeted rerun) | `accessibility.spec.ts` chromium + Mobile Chrome | 0 | **30/30 passed** (21.2s) after `/vehicles` fixes |
| Enquiry validation (targeted rerun, fresh server) | `-g "rejects message too short\|rejects missing required country"` | 0 | **2/2 passed** |
| Rate-limit E2E | `-g "enforces rate limit"` | 0 | 1 skipped (pre-existing stub, §8) |
| Motion unit tests (historical failures) | part of `npm test` | 0 | Fixed in source `src/lib/motion.ts:151`; assertions unchanged |

Historical claims corrected: "142/144" → actual 170/170; "ESLint clean" → was 4,576 problems project-wide (generated dirs + stale worktree copies + real test errors, the latter fixed); "coverage >80%" → verified 92.92% statements within configured scope.

## 10. WS9 — Browser regression & failure classification (run 3: 510 / 45 / 5)

Every run-3 failure is classified; **no test was weakened or skipped to achieve this**:

| Class | Count | Root cause | Disposition |
|-------|-------|-----------|-------------|
| Real `/vehicles` a11y defects | ~10 | axe `heading-order` (h1→card h3 skip) + `label-content-name-mismatch` (WCAG 2.5.3) on card Link `aria-label` | **Fixed in source**: sr-only `<h2>Vehicle listings</h2>` (`src/app/vehicles/page.tsx:193`); Link now `aria-labelledby` → card `<h3 id="vehicle-card-title-{id}">` (`VehicleCard.tsx:49,106-107`). Verified 30/30 targeted rerun. |
| Shared-limiter 429 interference | ~17 | 5 projects × parallel POSTs vs 5/hr/IP in-memory limiter; limiter checked before validation | **Environmental/test-harness** — proven 3 ways (§8); fresh-server rerun 2/2 pass. App behaviour correct (429 + Retry-After is the specified contract). |
| WebKit / Mobile Safari no-hydration | 28 | Prod `upgrade-insecure-requests` vs local `http://` server → `ERR_SSL_PROTOCOL_ERROR`, scripts never load (enquiry POST never fires: `waitForResponse` timeout at `enquiry-flow.spec.ts:12`; skip-link missing at `pages.spec.ts:49`). Zero CSP violations. Mobile Chrome hydrates over http → engine-specific TLS-upgrade behaviour. | **Localhost-http artifact** — correct on HTTPS domain; policy not weakened. Full-suite pass over HTTPS still outstanding (blocker #1). |

Progression across prod-mode runs (Chromium build 1255 installed mid-engagement): 243/314/3 → 302/255/3 → 510/45/5.

## 11. Performance (measured only; no speculative claims)

| Metric | Value | Method |
|--------|-------|--------|
| Build TS time | 1611ms | final `npm run build` log |
| Page generation | 455ms (10/10) | final build log |
| Client JS on disk | 2.2 MB total; largest 380K/360K/240K/216K/200K (raw `.next/static/chunks`, not gzipped) | `du`/`ls` on final build |
| DB query count | N/A — zero read queries exist (§2) | grep evidence |
| Lighthouse / CWV | **Not measured this engagement** — historical scores stale, not reused. Dynamic SSR (post-WS6) adds per-request render cost vs static; magnitude unquantified. | — |

## 12. Security findings & residual risks

**Fixed:** invalid literal CSP nonce served to browsers; missing runtime CSP header; hydration completely blocked in production by nonce mismatch (the most severe finding — the deployed app would have been a non-interactive shell); `motion.img` oversized images (perf/CLS class).

**Residual risks (unchanged code, documented):**
- Rate limiter **fails open** on store errors and falls back to per-instance memory in prod without KV — abuse protection is therefore best-effort until KV is provisioned (loud CRITICAL logs mitigate silent failure).
- `middleware.ts` → `proxy.ts` migration pending (Next 16.5 deprecation; works today).
- `style-src 'unsafe-inline'` retained (required by current styling approach; `script-src` has no unsafe-inline/eval in prod).
- 29 stale agent worktrees and a long-running `next start` on port 3000 (PID 21867, predates final build) were left untouched per instructions — tidiness only, no product risk. **Do not rely on port 3000 serving current code.**
- 6 ESLint warnings in test scaffolding; `eslint.config.mjs` ignores still need user-approved config change (hook-blocked).

**Not verified / no claim made:** penetration testing, dependency audit (`npm audit` not run), real email delivery, production TLS/domain behaviour.

## 13. Blockers & exact next actions

**Blockers to DEPLOYMENT READY (in order):**
1. Re-run the **full Playwright suite against an HTTPS endpoint** (e.g. Vercel preview deployment or local HTTPS) and confirm green in WebKit/Mobile Safari. Optionally un-skip/rewrite the stub rate-limit E2E test with per-project isolation (raise test limiter quota via env per project, or run enquiry specs serially against a dedicated server).
2. Provision **Vercel KV (or Upstash Redis)** and set `KV_REST_API_URL` + `KV_REST_API_TOKEN` in production env; verify 429 behaviour against the real store incl. multi-instance sharing. Decide explicitly whether fail-open remains acceptable.
3. Configure and **evidence-verify enquiry delivery** (email provider inbox receipt, webhook 2xx, or Supabase row) — do not claim delivery before then. Set `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` only if the DB insert path is intended.
4. Confirm Vercel project link, production env vars, domain/DNS/TLS for `aetherautotrade.com`; run production-domain smoke tests (CSP header==HTML nonce, hydration, enquiry submit, 429) against the real domain.
5. User decisions: approve `eslint.config.mjs` ignore patterns (§9); authorize commit of this work (currently uncommitted on `main`, 1 ahead of origin); clean up stale worktrees/port-3000 server when ready; migrate `middleware.ts` → `proxy.ts`.
6. Recommended: capture a Lighthouse baseline on the deployed preview before claiming any performance level.

## 14. Changed files (this engagement; nothing committed)

Created: `src/lib/security/csp.ts`, `tests/unit/security/csp.test.ts`, `tests/unit/lib/rate-limit.test.ts`, this report.
Modified: `src/middleware.ts` (rewritten), `src/app/layout.tsx` (nonce stamping), `vercel.json` (literal CSP removed), `src/lib/motion.ts`, `tests/unit/lib/motion.test.ts`, `tests/unit/lib/gsap/index.test.ts`, `tests/setup.tsx`, `tests/e2e/debug-overflow.spec.ts`, `src/components/vehicle/VehicleCard.tsx` (images + a11y), `src/components/sections/VehicleCategories.tsx`, `src/components/sections/FeaturedVehicles.tsx`, `src/app/vehicles/[id]/page.tsx`, `src/app/vehicles/page.tsx` (sr-only h2). Deleted: 20 stale root `debug-*.mjs` scratch files; temporary `playwright.final-verify.config.ts` (created for prod-mode reruns, deleted after use — verified absent from git status). `graphify update .` run (exit 0; 491 nodes / 872 edges). **No migrations** (no DB schema exists). One dependency action: Playwright Chromium build 1255 installed via `npx playwright install chromium` to match `@playwright/test` 1.65.2.

---

## Finished vs remaining vs cannot-verify

**Finished (verified against final integrated source):**
- WS6 CSP/nonce complete fix with runtime proof (header == HTML nonce, rotation, zero placeholders, zero CSP violations, hydration restored).
- Full-project ESLint exit 0 (0 errors / 6 pre-existing test-scaffolding warnings); historical `motion.test.ts` failures fixed in source without weakening assertions.
- 170/170 unit tests; coverage 92.92% statements / 86.53% branches / 95% functions / 92.65% lines (configured scope); `tsc --noEmit` clean; production build exit 0.
- WS4 responsive/lazy images; WS3/WS5/WS1/WS2 audits with grep evidence (NOT REQUIRED where applicable).
- `/vehicles` axe defects fixed in source and verified 30/30 (Chromium + Mobile Chrome); enquiry 429-interference proven environmental and rerun 2/2 on a fresh server; WS7 runtime 429/`Retry-After` proven by curl; 15 rate-limit unit tests added.
- Run-3's 45 failures fully classified (real defects fixed / harness interference / localhost-http TLS artifact). Temp verification config removed; graph updated; port-3000 legacy server and stale worktrees untouched; no commit/push/deploy.

**Remaining:**
- Full Playwright suite re-run green over HTTPS (incl. WebKit/Mobile Safari hydration + post-fix a11y in WebKit).
- Provision distributed KV store + production env vars (Vercel link/domain/DNS/TLS) and verify rate limiting against the real store.
- Evidence-verify real enquiry delivery (provider/inbox/Supabase).
- User approvals: commit this work, `eslint.config.mjs` ignores, stale-worktree/port-3000 cleanup, `middleware.ts`→`proxy.ts` migration; un-stub the rate-limit E2E test with project isolation.

**Cannot verify in this environment (no credentials/authorization; nothing fabricated):**
- Vercel deployment, production smoke tests, domain/DNS/TLS certificate behaviour.
- Distributed-store concurrency, outage and recovery against a real KV/Redis instance.
- Email/webhook delivery receipts.
- Field/Lighthouse performance (CWV) on production infrastructure; per-request SSR cost delta from dynamic rendering.
- WebKit/Mobile Safari behaviour over a real HTTPS origin.

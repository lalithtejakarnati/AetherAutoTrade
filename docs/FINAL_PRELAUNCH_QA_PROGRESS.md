# Aether Auto Trade — Final Pre-Launch QA Progress Report

**Date:** 2026-12-05
**Branch:** main (commit a4ae6de)
**Status:** In Progress — Task 1 of 7

---

## Workstream Inventory

| # | Workstream | Status | Notes |
|---|------------|--------|-------|
| 1 | Verify business information authenticity | 🔄 In Progress | 34 fabricated claims identified (P0-P2); fixes pending |
| 2 | Verify automotive relevance of hybrid 3D/video hero | ⏳ Pending | Automotive3D.tsx reviewed — reads as automotive; asset presence needs verification |
| 3 | Verify real enquiry delivery & production configuration | ⏳ Pending | API route reviewed; 6 defects found; env config docs exist |
| 4 | Add proportionate automated tests | ⏳ Pending | 9 test files exist; coverage gap analysis needed |
| 5 | Run Lighthouse against production build | ⏳ Pending | Build not yet run |
| 6 | Verify all six routes in browser | ⏳ Pending | Playwright config ready; webServer command defined |
| 7 | Run final build and TypeScript checks | ⏳ Pending | Not yet executed |

---

## Test Inventory (Current)

| File | Type | Coverage Area |
|------|------|---------------|
| tests/unit/data/vehicles.test.ts | Unit | Vehicle data helpers (18 tests) |
| tests/unit/data/company.test.ts | Unit | Company config graceful degradation (11 tests) |
| tests/unit/validation/enquiry.test.ts | Unit | Zod enquiry schema (34 tests) |
| tests/e2e/responsive.spec.ts | E2E | Viewport breakpoints |
| tests/e2e/enquiry-flow.spec.ts | E2E | Enquiry submission flow |
| tests/e2e/pages.spec.ts | E2E | Page routing/rendering |
| tests/e2e/hero.spec.ts | E2E | Hero component behavior |
| tests/e2e/accessibility.spec.ts | E2E | A11y checks with axe-core |

**Total unit tests:** 63 | **E2E suites:** 5 | **Coverage target:** ≥80% (not yet measured)

---

## Defects Identified (Pre-Fix)

### P0 — Critical (Block Launch)
| ID | File | Issue | Impact |
|----|------|-------|--------|
| D1 | src/app/contact/page.tsx | Reads `data.reference` but API returns `data.data.reference` | Enquiry reference never displayed to user |
| D2 | src/app/contact/page.tsx | Country select includes `value="OTHER"` (5 chars) but Zod schema `.max(3)` | "Other" selection yields HTTP 400 |
| D3 | src/app/api/enquiry/route.ts | In-memory `Map` rate limiting — ineffective on serverless (Vercel) | Rate limiting bypassed in production |
| D4 | src/app/api/enquiry/route.ts | `submitViaEmail` interpolates user fields into raw HTML | XSS risk if email provider renders HTML |
| D5 | src/app/api/enquiry/route.ts | `submitViaWebhook` sends secret as plain `X-Webhook-Signature` header (not HMAC) | No signature verification possible |
| D6 | src/app/api/enquiry/route.ts | `submitViaLog` writes PII (name, email, phone) to stdout | Log leakage risk in production |

### P1 — High (Should Fix)
| ID | File | Issue | Impact |
|----|------|-------|--------|
| D7 | src/components/hero/Hero.tsx | `isIntersecting` state set but never used | Dead code |
| D8 | src/components/hero/Hero.tsx | Unused static import `Automotive3D` alongside dynamic import | Bundle bloat / confusion |
| D9 | src/components/hero/Automotive3D.tsx | THREE geometries/materials constructed inline during render | Performance: GC pressure, frame drops |
| D10 | src/app/contact/page.tsx | Both forms share one `formState`; `noValidate` with no client-side validation | Poor UX, no instant feedback |

### P2 — Medium (Nice to Fix)
| ID | File | Issue | Impact |
|----|------|-------|--------|
| D11 | src/data/company.ts | Hardcoded `siteUrl` — not env-driven | Hard to change per environment |
| D12 | Footer | Hardcoded 2024 year | Stale copyright year |

---

## Business Authenticity Audit Summary (from AUDIT_BUSINESS_AUTHENTICITY.md)

**34 fabricated claims across 9 surfaces** — P0 fixes needed in:
- `src/app/about/page.tsx` — fake stats (40+ countries, 99% compliance, Est. 2024), fabricated team/milestones/certifications
- `src/components/sections/BrandIntro.tsx` — fabricated founding story
- `src/components/sections/WhyAether.tsx` — non-existent calculator, fake certifications
- `src/app/import-export/page.tsx` — fabricated process claims
- `src/app/contact/page.tsx` — generic social fallbacks, fake office hours
- `src/components/sections/Footer.tsx` — hardcoded 2024 year, fake certifications
- `src/app/vehicles/page.tsx` — fake "verified" badges
- `src/app/api/enquiry/route.ts` — client-generated reference ID vs API-returned

---

## Next Actions (Task 1 — Business Authenticity)

1. Fix P0 fabricated claims in all 8 files listed above
2. Remove fake stats, team, milestones, certifications, calculator references
3. Make footer year dynamic (`new Date().getFullYear()`)
4. Remove generic social fallbacks — only render when real URLs configured
5. Ensure contact page uses real company config (no hardcoded fallbacks)
6. Fix enquiry reference path (read `data.data.reference`)

---

## Progress Log

| Date | Action | Result |
|------|--------|--------|
| 2026-12-05 | Created docs/ directory and this progress report | Done |
| 2026-12-05 | Read existing unit tests (3 files, 63 tests) | Done |
| 2026-12-05 | Documented 12 code defects + 34 business authenticity issues | Done |

---

*Report updated after each major task. Next update: after Task 1 completion.*

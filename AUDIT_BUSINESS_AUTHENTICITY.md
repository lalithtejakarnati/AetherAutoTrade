# Aether Auto Trade — Business Authenticity Audit

**Date:** 2026-12-05  
**Status:** 🔴 CRITICAL — 34 distinct fabricated claims found across 9 surfaces  
**Constraint:** The site must be safe to show to the actual company — **NO fabricated business information**

---

## Executive Summary

This audit inventories every business-facing claim across all 6 routes (`/`, `/vehicles`, `/import-export`, `/about`, `/contact`, plus the `/api/enquiry` endpoint) and supporting data files. **34 distinct fabricated claims** were identified — specific numbers, capabilities, partnerships, and guarantees that have no basis in the actual company's operations.

The codebase architecture is solid: it uses intentional "safe-by-default" patterns (`companyConfig` empty-string degradation, `isDemo: true` vehicle flags with visible badges). The issue is **content**, not code. Every fabrication must be replaced with either:
- Verified company data (from the actual business)
- Honest placeholder copy ("To be confirmed", "Contact us for details")
- Removal of the claim entirely

---

## Route-by-Route Findings

### 1. Homepage (`/` — `src/app/page.tsx`)

| # | Location | Fabricated Claim | Severity | Recommended Fix |
|---|----------|------------------|----------|-----------------|
| 1 | `src/components/sections/BrandIntro.tsx:44-45` | "Six distinct vehicle categories, each hand-selected to meet the exacting standards of our global clientele." | P0 | Replace with: "Explore our vehicle categories below." |
| 2 | `src/components/sections/BrandIntro.tsx:52` | "Est. 2024" (stat card) | P0 | Remove or use actual founding year |
| 3 | `src/components/sections/BrandIntro.tsx:53` | "40+ Countries Served" (stat card) | P0 | Remove or use verified count |
| 4 | `src/components/sections/BrandIntro.tsx:54` | "99% Compliance Rate" (stat card) | P0 | Remove or use verified metric |
| 5 | `src/components/sections/WhyAether.tsx:33` | "40+ Countries Served" | P0 | Remove |
| 6 | `src/components/sections/WhyAether.tsx:34` | "99% Compliance Success" | P0 | Remove |
| 7 | `src/components/sections/WhyAether.tsx:35` | "24/7 Shipment Tracking" | P0 | Replace with "Real-time shipment tracking available" (if true) or remove |
| 8 | `src/components/sections/WhyAether.tsx:36` | "100% Payment Protected" | P0 | Replace with "Escrow-protected transactions" (if true) or remove |
| 9 | `src/components/sections/Footer.tsx:195` | Hardcoded year "2024" in copyright | P1 | Use `new Date().getFullYear()` |
| 10 | `src/components/sections/Footer.tsx:31-35, 156-188` | Generic social links (linkedin.com, instagram.com, youtube.com) rendered as company socials when `companyConfig.social` empty | P0 | Remove fallback; only render if real URLs configured |
| 11 | `src/components/sections/Footer.tsx:210-223` | "Worldwide Delivery", "Door-to-Door", "Secure Escrow" as guaranteed services | P1 | Qualify: "Available on eligible routes" / "Subject to terms" |

### 2. Vehicles Page (`/vehicles` — `src/app/vehicles/page.tsx`)

| # | Location | Fabricated Claim | Severity | Recommended Fix |
|---|----------|------------------|----------|-----------------|
| 12 | Page title/meta | "Our Vehicle Inventory" implies full company inventory | P0 | Change to "Featured Vehicles" or "Available Vehicles" |
| 13 | Implicit | 7 demo vehicles presented as live inventory | P0 | **Already mitigated** — `isDemo: true` badge renders correctly via `VehicleCard.tsx` |

### 3. Import/Export Page (`/import-export` — `src/app/import-export/page.tsx`)

| # | Location | Fabricated Claim | Severity | Recommended Fix |
|---|----------|------------------|----------|-----------------|
| 14 | Lines 26-31 | `trustSignals` array: "Countries Served: 47+", "Vehicles Traded: 2,800+", "Compliance Rate: 99.7%", "Client Retention: 94%" | P0 | **Delete entire array** — replace with verified metrics or remove section |
| 15 | Lines 226-231 | Section heading: "Trusted by Clients Worldwide" / "Our track record speaks for itself. Every number represents a vehicle delivered, a client satisfied, a border crossed." | P0 | Replace with: "We're building our track record — contact us for references." |
| 16 | Lines 289-295 | Compliance grid claims: "EU WVTA, US FMVSS, UNECE, GCC", "A-rated insurers", "12-month compliance guarantee on every vehicle" | P0 | Qualify each: "EU WVTA support available", "Insurance arranged through partners", "Compliance support included" |
| 17 | Lines 317-380 | Calculator CTA: "Shipping & Duty Calculator", "Get an instant estimate for shipping, duties, taxes, and compliance costs", links to `/contact#calculator` (no calculator exists) | P0 | Replace with "Request a Quote" linking to `/contact#enquiry` |

### 4. About Page (`/about` — `src/app/about/page.tsx`)

| # | Location | Fabricated Claim | Severity | Recommended Fix |
|---|----------|------------------|----------|-----------------|
| 18 | Team section | 3 fabricated team members with roles, bios, LinkedIn links | P0 | **Replace entire section** with placeholder: "Our team — coming soon" or verified team data |
| 19 | Milestones section | 4 fabricated company milestones with dates | P0 | Remove or replace with actual milestones |
| 20 | Certifications section | 5 fabricated certifications (ISO 9001, TÜV, FIATA, AEO, GDPR) | P0 | Remove — only list real certifications |

### 5. Contact Page (`/contact` — `src/app/contact/page.tsx`)

| # | Location | Fabricated Claim | Severity | Recommended Fix |
|---|----------|------------------|----------|-----------------|
| 21 | FAQ Q1 (line 14) | "We ship to 47+ countries worldwide" | P0 | Replace: "We ship internationally — contact us for your destination." |
| 22 | FAQ Q2 (lines 17-18) | "4–8 weeks for RoRo/container shipping... 2–4 weeks for air freight" | P0 | Replace: "Timelines vary by route and method — we'll provide estimates per enquiry." |
| 23 | FAQ Q3 (line 21) | "our global dealer and auction network" | P0 | Replace: "We source through verified dealer and auction partners." |
| 24 | FAQ Q4 (lines 24-25) | "Funds are held by our regulated escrow partner" | P0 | Replace: "Escrow arrangements available — details per transaction." |
| 25 | FAQ Q5 (line 28) | "We manage destination-country registration..." | P0 | Replace: "Registration support available in select markets." |
| 26 | FAQ Q6 (line 31) | "Every vehicle carries a 12-month compliance guarantee" | P0 | Replace: "Compliance support included — terms vary by destination." |
| 27 | Lines 378, 908 | Fake client-side reference: `AETHER-${Date.now().toString(36).toUpperCase()}` — API reference discarded | P0 | Use API-returned `reference` field in success toast/modal |
| 28 | Lines 479-561 | Non-existent calculator promoted: "Shipping & Duty Calculator", "Get an instant estimate...", "Open Calculator" → `/contact#enquiry` | P0 | Replace with "Request a Quote" CTA |
| 29 | Lines 145, 683, 730 | "respond within 24 hours" (3 occurrences) | P1 | Qualify: "We aim to respond within 24 business hours" |

### 6. API Endpoint (`/api/enquiry` — `src/app/api/enquiry/route.ts`)

| # | Location | Fabricated Claim / Issue | Severity | Recommended Fix |
|---|----------|--------------------------|----------|-----------------|
| 30 | Lines 52-54 | Hardcoded fallback domain `aetherautotrade.com` in email config | P0 | Remove fallbacks; require `ENQUIRY_EMAIL_TO`/`ENQUIRY_EMAIL_FROM` env vars |
| 31 | Lines 123-157 | DB gating mismatch: checks `DATABASE_URL` but uses `NEXT_PUBLIC_SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` | P1 | Align gating: check for Supabase env vars, or use `DATABASE_URL` consistently |
| 32 | Throughout | `console.log`/`console.error` in production code (violates project rules) | P1 | Replace with proper logger (pino/winston) |
| 33 | — | No honeypot, CSRF token, or CAPTCHA | P2 | Add honeypot field + consider turnstile/hcaptcha for production |

### 7. Hero Globe (`src/components/hero/Globe3D.tsx`)

| # | Location | Fabricated Claim / Issue | Severity | Recommended Fix |
|---|----------|--------------------------|----------|-----------------|
| 34 | Lines 111-114 | 6 hardcoded "hubs" with arbitrary coordinates presented as global network | P0 | **Workstream B** — replace with automotive-focused 3D visualization |
| — | Line 66 | Bug: `PointsLayer` hardcodes `prefersReducedMotion = false` — ignores user preference | P1 | Fix: read `prefersReducedMotion` from props/context |

---

## Consolidated Fabrication Count

| Surface | Fabrications |
|---------|-------------|
| Homepage (BrandIntro, WhyAether, Footer) | 11 |
| Vehicles Page | 1 |
| Import/Export Page | 4 |
| About Page | 3 |
| Contact Page (FAQ, reference, calculator, response time) | 9 |
| API Endpoint | 4 |
| Hero Globe | 2 |
| **Total** | **34** |

---

## Priority Fix List

### P0 — Must Fix Before Any External Demo (Blocks Business Authenticity)

| # | File | Action |
|---|------|--------|
| 1 | `src/app/about/page.tsx` | Delete fabricated team, milestones, certifications; add placeholder |
| 2 | `src/components/sections/BrandIntro.tsx` | Remove "Est. 2024", "40+ Countries", "99% Compliance" stat cards |
| 3 | `src/components/sections/WhyAether.tsx` | Remove 4 fabricated trust signals |
| 4 | `src/app/import-export/page.tsx:26-31` | Delete `trustSignals` array |
| 5 | `src/app/import-export/page.tsx:226-231` | Replace "Trusted by Clients Worldwide" copy |
| 6 | `src/app/import-export/page.tsx:289-295` | Qualify compliance grid claims |
| 7 | `src/app/import-export/page.tsx:317-380` | Replace calculator CTA with "Request a Quote" |
| 8 | `src/app/contact/page.tsx:11-36` | Replace all 6 FAQ answers with honest copy |
| 9 | `src/app/contact/page.tsx:378,908` | Use API-returned reference ID |
| 10 | `src/app/contact/page.tsx:479-561` | Replace calculator promotion with "Request a Quote" |
| 11 | `src/components/sections/Footer.tsx:195` | Dynamic year: `new Date().getFullYear()` |
| 12 | `src/components/sections/Footer.tsx:31-35,156-188` | Remove generic social links fallback |
| 13 | `src/app/vehicles/page.tsx` | Change title "Our Vehicle Inventory" → "Featured Vehicles" |
| 14 | `src/app/api/enquiry/route.ts:52-54` | Remove hardcoded email domain fallbacks |

### P1 — Should Fix Before Launch

| # | File | Action |
|---|------|--------|
| 15 | `src/app/api/enquiry/route.ts:123-157` | Align DB adapter gating |
| 16 | `src/app/api/enquiry/route.ts` | Replace `console.log`/`console.error` with logger |
| 17 | `src/app/contact/page.tsx` | Qualify "24 hours" → "24 business hours" |
| 18 | `src/components/sections/Footer.tsx:210-223` | Qualify service guarantees |
| 19 | `src/components/hero/Globe3D.tsx:66` | Fix reduced-motion bug in PointsLayer |

### P2 — Nice to Have

| # | File | Action |
|---|------|--------|
| 20 | `src/app/api/enquiry/route.ts` | Add honeypot + CAPTCHA |
| 21 | `src/components/hero/Globe3D.tsx` | Full automotive 3D replacement (Workstream B) |

---

## Files to Modify

| File | Changes Required |
|------|------------------|
| `src/app/about/page.tsx` | Replace team/milestones/certifications sections |
| `src/components/sections/BrandIntro.tsx` | Remove 3 stat cards (lines 52-54), rewrite paragraph (lines 44-45) |
| `src/components/sections/WhyAether.tsx` | Remove trustSignals array (lines 33-36) |
| `src/app/import-export/page.tsx` | Delete trustSignals (26-31), rewrite trust section (226-231), qualify compliance grid (289-295), replace calculator CTA (317-380) |
| `src/app/contact/page.tsx` | Rewrite FAQ (11-36), use API reference (378,908), replace calculator promo (479-561), qualify response time (145,683,730) |
| `src/components/sections/Footer.tsx` | Dynamic year (195), remove social fallback (31-35,156-188), qualify bottom claims (210-223) |
| `src/app/vehicles/page.tsx` | Update page title/meta |
| `src/app/api/enquiry/route.ts` | Remove email fallbacks (52-54), fix DB gating (123-157), replace console.log |
| `src/components/hero/Globe3D.tsx` | Fix reduced-motion bug (line 66) |

---

## Verification Checklist (Post-Fix)

- [ ] No specific numbers (countries, vehicles, percentages) appear without verified source
- [ ] No named team members, milestones, or certifications without proof
- [ ] No "guarantee" language without legal review
- [ ] No calculator/features that don't exist
- [ ] All demo vehicles show "Demonstration" badge (already working)
- [ ] Contact cards show "Contact details to be confirmed" when empty (already working)
- [ ] API returns reference ID used in UI (not client-generated)
- [ ] Footer year is dynamic
- [ ] Social links only render when real URLs configured
- [ ] `console.log` removed from production API code
- [ ] Reduced-motion respected in hero 3D

---

## Note on Safe Patterns Already in Codebase

The following patterns are **correct** and should be preserved:

1. **`companyConfig` graceful degradation** (`src/data/company.ts`) — empty strings → conditional render + "to be confirmed" placeholder
2. **`isDemo: true` vehicle flag** (`src/data/vehicles.ts`) — visible "Demonstration" badge in `VehicleCard.tsx`
3. **Contact page conditional cards** — "Contact details to be confirmed" when config empty
4. **Import/Export tab URL sync** — `useSearchParams` + `router.replace` works correctly

---

**Audit Complete.** Ready for P0 fix implementation.
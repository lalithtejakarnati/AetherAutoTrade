# Graph Report - AetherAutoTrade  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 310 nodes · 590 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 53,420 input · 1,116 output

## Graph Freshness
- Built from commit: `a4ae6de3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Linting & Test Tooling Config
- About & Contact Pages
- Vehicles Page & Data
- Hero Section & Navigation
- 3D Automotive Visualization
- Home Page Layout & Sections
- Contact Form API Routes
- TypeScript Configuration
- Production Dependencies
- GSAP Animation Utilities
- Playwright E2E Testing
- Package Scripts
- Root Layout & Global Styles

## God Nodes (most connected - your core abstractions)
1. `next` - 20 edges
2. `react` - 19 edges
3. `motion` - 17 edges
4. `lucide-react` - 16 edges
5. `compilerOptions` - 16 edges
6. `gsap` - 13 edges
7. `staggerFadeUpVariants` - 12 edges
8. `HomePage()` - 11 edges
9. `scripts` - 10 edges
10. `scaleInVariants` - 8 edges

## Surprising Connections (you probably didn't know these)
- `VehicleCardProps` --references--> `Vehicle`  [EXTRACTED]
  src/components/vehicle/VehicleCard.tsx → src/types/index.ts
- `ContactPage()` --calls--> `ScrollToSection()`  [EXTRACTED]
  src/app/contact/page.tsx → src/app/contact/ScrollToSection.tsx
- `FeaturedVehicles()` --calls--> `VehicleCard()`  [EXTRACTED]
  src/components/sections/FeaturedVehicles.tsx → src/components/vehicle/VehicleCard.tsx
- `HomePage()` --calls--> `Hero()`  [EXTRACTED]
  src/app/page.tsx → src/components/hero/Hero.tsx
- `HomePage()` --calls--> `Navigation()`  [EXTRACTED]
  src/app/page.tsx → src/components/navigation/Navigation.tsx

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "Linting & Test Tooling Config"
Cohesion: 0.06
Nodes (48): eslintConfig, devDependencies, axe-core@^4.14.1, @axe-core/playwright@^4.14.1, eslint@^10, eslint-config-next@16.5.0, jsdom@^31.0.1, lighthouse@^13.7.0 (+40 more)

### Community 1 - "About & Contact Pages"
Cohesion: 0.10
Nodes (32): nextConfig, lucide-react, motion, next, values, faqs, ScrollToSection(), exportSteps (+24 more)

### Community 2 - "Vehicles Page & Data"
Cohesion: 0.11
Nodes (24): ALL_CATEGORIES, ALL_STATUSES, Category, Status, VehiclesPage(), VehiclesPageContent(), VehicleCard(), VehicleCardProps (+16 more)

### Community 3 - "Hero Section & Navigation"
Cohesion: 0.11
Nodes (19): react, Automotive3DDynamic, Hero(), HeroProps, HeroVideo(), HeroVideoProps, Navigation(), navLinks (+11 more)

### Community 4 - "3D Automotive Visualization"
Cohesion: 0.13
Nodes (22): @react-three/drei@^10.7.9, @react-three/fiber@^9.8.2, three@^0.187.0, @react-three/drei, @react-three/fiber, three, AmbientParticles(), Automotive3D() (+14 more)

### Community 5 - "Home Page Layout & Sections"
Cohesion: 0.22
Nodes (17): ContactPage(), HomePage(), metadata, BrandIntro(), FeaturedVehicles(), FinalCTA(), Footer(), footerLinks (+9 more)

### Community 6 - "Contact Form API Routes"
Cohesion: 0.16
Nodes (16): checkRateLimit(), generateReference(), getClientIp(), POST(), RateLimitEntry, rateLimitStore, SubmissionAdapter, submitEnquiry() (+8 more)

### Community 7 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Production Dependencies"
Cohesion: 0.11
Nodes (18): dependencies, gsap@^3.15.1, @hookform/resolvers@^7.0.10, lucide-react@^1.87.0, motion@^14.14.0, next@16.5.0, next-sitemap@^4.2.3, react@19.3.1 (+10 more)

### Community 9 - "GSAP Animation Utilities"
Cohesion: 0.21
Nodes (12): gsap, createClipReveal(), createCounter(), createFadeUp(), createLineDraw(), createParallax(), createPin(), createStaggerFadeUp() (+4 more)

### Community 10 - "Playwright E2E Testing"
Cohesion: 0.17
Nodes (6): @playwright/test@^1.65.2, @playwright/test, routes, routes, routes, viewports

### Community 11 - "Package Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, dev, lint, start, test, test:coverage, test:e2e (+2 more)

### Community 12 - "Root Layout & Global Styles"
Cohesion: 0.25
Nodes (5): cormorant, inter, metadata, playfair, viewport

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `About & Contact Pages` to `Linting & Test Tooling Config`, `Vehicles Page & Data`, `Hero Section & Navigation`, `Home Page Layout & Sections`, `Contact Form API Routes`, `Production Dependencies`, `Root Layout & Global Styles`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **Should `Linting & Test Tooling Config` be split into smaller, more focused modules?**
  _Cohesion score 0.055152394775036286 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Hero Section & Navigation` to `Linting & Test Tooling Config`, `About & Contact Pages`, `Vehicles Page & Data`, `3D Automotive Visualization`, `Home Page Layout & Sections`, `Production Dependencies`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Should `About & Contact Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.0977891156462585 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `About & Contact Pages` to `Linting & Test Tooling Config`, `Production Dependencies`, `Vehicles Page & Data`, `GSAP Animation Utilities`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `Vehicles Page & Data` be split into smaller, more focused modules?**
  _Cohesion score 0.10837438423645321 - nodes in this community are weakly interconnected._
- **Should `Hero Section & Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._
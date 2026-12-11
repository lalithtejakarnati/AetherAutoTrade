# Graph Report - AetherAutoTrade  (2026-12-11)

## Corpus Check
- 74 files · ~70,248 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 2, .ico 2, .wasm 1)

## Summary
- 932 nodes · 2995 edges · 50 communities (45 shown, 5 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 534 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f7924788`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- motion.ts
- lucide-react
- vehicles.ts
- oa
- e
- route.ts
- TypeScript Configuration
- Footer.tsx
- GSAP Animation Utilities
- @playwright/test
- Package Scripts
- sections/index.ts
- steps
- vercel.json
- with
- jobs
- steps
- e2e-tests
- deploy-production
- accessibility-tests
- on
- dependencies
- dd
- gi
- eslint.config.mjs
- Af
- page.tsx
- draco_decoder.js
- getCache
- probe-axe.ts
- layout.tsx
- ExceptionInfo
- ma
- xb
- Checkbox.tsx
- abort
- O
- Ec
- @playwright/test
- EnquirySection.tsx
- xc
- v
- callRuntimeCallbacks
- Ga
- Re
- printChar
- ya
- Lg

## God Nodes (most connected - your core abstractions)
1. `ma()` - 272 edges
2. `oa()` - 177 edges
3. `Pa()` - 123 edges
4. `v()` - 107 edges
5. `Sa()` - 78 edges
6. `ra()` - 72 edges
7. `e()` - 60 edges
8. `h()` - 57 edges
9. `c()` - 51 edges
10. `f()` - 50 edges

## Surprising Connections (you probably didn't know these)
- `memoryStore()` --calls--> `InMemoryRateLimitStore`  [EXTRACTED]
  tests/unit/lib/rate-limit.test.ts → src/lib/rate-limit.ts
- `$c()` --indirect_call--> `e()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js
- `$c()` --indirect_call--> `f()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js
- `$c()` --indirect_call--> `n()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js
- `cd()` --indirect_call--> `e()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js

## Import Cycles
- None detected.

## Communities (50 total, 5 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (44): devDependencies, axe-core@^4.14.1, jsdom@^31.0.1, lighthouse@^13.7.0, tailwindcss@4.3.3, @tailwindcss/postcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2 (+36 more)

### Community 1 - "motion.ts"
Cohesion: 0.19
Nodes (16): motion, backdropVariants, buttonVariants, counterVariants, fadeUpVariants, hoverLiftVariants, lineDrawVariants, modalVariants (+8 more)

### Community 2 - "lucide-react"
Cohesion: 0.32
Nodes (4): lucide-react, metadata, EMPTY_SUBSCRIBE(), Hero()

### Community 3 - "vehicles.ts"
Cohesion: 0.12
Nodes (27): CategoryPill(), SORT_OPTIONS, SortKey, VehicleCatalogue(), VehicleCard(), VehicleCardProps, VehicleOverlay(), VehicleOverlayProps (+19 more)

### Community 4 - "oa"
Cohesion: 0.07
Nodes (28): Ej(), $g(), $h(), Hi(), Ij(), Kh(), La(), Lh() (+20 more)

### Community 5 - "e"
Cohesion: 0.08
Nodes (67): l(), Ag(), Aj(), Bg(), Ca(), dj(), Fd(), Fj() (+59 more)

### Community 6 - "route.ts"
Cohesion: 0.05
Nodes (48): vitest@^5.1.2, vitest, escapeHtml(), generateReference(), getClientIp(), KNOWN_ADAPTERS, parseConfiguredAdapters(), POST() (+40 more)

### Community 7 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Footer.tsx"
Cohesion: 0.35
Nodes (9): values, Footer(), FooterColumn(), footerLinks, buildWhatsAppUrl(), companyConfig, companyHours, hasEmail() (+1 more)

### Community 9 - "GSAP Animation Utilities"
Cohesion: 0.19
Nodes (18): gsap, ScrollAnimations(), createClipReveal(), createCounter(), createFadeUp(), createLineDraw(), createParallax(), createPin() (+10 more)

### Community 10 - "@playwright/test"
Cohesion: 0.12
Nodes (4): routes, routes, main(), shoot()

### Community 11 - "Package Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, dev, lint, start, test, test:coverage, test:e2e (+2 more)

### Community 12 - "sections/index.ts"
Cohesion: 0.16
Nodes (11): nextConfig, next, AboutSection(), BrandIntro(), INTRO_POINTS, GlobalBand(), importExportPanels, ITEMS (+3 more)

### Community 13 - "steps"
Cohesion: 0.20
Nodes (15): steps, name, needs, runs-on, steps, steps, steps, steps (+7 more)

### Community 15 - "vercel.json"
Cohesion: 0.15
Nodes (12): buildCommand, crons, devCommand, framework, functions, src/app/api/**/*.ts, headers, installCommand (+4 more)

### Community 16 - "with"
Cohesion: 0.17
Nodes (12): with, cache, fail_ci_if_error, files, name, node-version, path, retention-days (+4 more)

### Community 17 - "jobs"
Cohesion: 0.18
Nodes (10): if, name, needs, runs-on, env, NODE_VERSION, PLAYWRIGHT_BROWSERS_PATH, jobs (+2 more)

### Community 18 - "steps"
Cohesion: 0.22
Nodes (9): lint-and-typecheck, unit-tests, name, runs-on, steps, run, name, runs-on (+1 more)

### Community 19 - "e2e-tests"
Cohesion: 0.25
Nodes (8): name, needs, runs-on, strategy, timeout-minutes, e2e-tests, browser, matrix

### Community 20 - "deploy-production"
Cohesion: 0.33
Nodes (6): environment, if, name, needs, runs-on, deploy-production

### Community 21 - "accessibility-tests"
Cohesion: 0.40
Nodes (5): name, needs, runs-on, timeout-minutes, accessibility-tests

### Community 22 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, branches, branches

### Community 23 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, gsap@^3.15.1, @hookform/resolvers@^7.0.10, lucide-react@^1.87.0, motion@^14.14.0, next@16.5.0, next-sitemap@^4.2.3, react@19.3.1 (+16 more)

### Community 24 - "dd"
Cohesion: 0.50
Nodes (4): dd(), Ia(), kf(), lf()

### Community 25 - "gi"
Cohesion: 0.18
Nodes (29): B(), ad(), _b(), $c(), cd(), Db(), De(), Ea() (+21 more)

### Community 26 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 27 - "Af"
Cohesion: 0.22
Nodes (40): A(), $a(), Aa(), Ac(), Af(), Ba(), Bd(), Cj() (+32 more)

### Community 29 - "draco_decoder.js"
Cohesion: 0.08
Nodes (10): castObject(), emscripten_realloc_buffer(), _emscripten_resize_heap(), ensureString(), getHeapMax(), intArrayFromString(), lengthBytesUTF8(), stringToUTF8Array() (+2 more)

### Community 30 - "getCache"
Cohesion: 0.10
Nodes (20): AttributeOctahedronTransform(), AttributeQuantizationTransform(), AttributeTransformData(), Decoder(), DecoderBuffer(), destroy(), DracoFloat32Array(), DracoInt16Array() (+12 more)

### Community 31 - "probe-axe.ts"
Cohesion: 0.25
Nodes (4): routes, @axe-core/playwright@^4.14.1, @axe-core/playwright, routes

### Community 32 - "layout.tsx"
Cohesion: 0.10
Nodes (27): cormorant, instant, inter, metadata, playfair, RootLayout(), viewport, EMPTY_SUBSCRIBE() (+19 more)

### Community 34 - "ma"
Cohesion: 0.08
Nodes (15): ma(), Eb(), jg(), Jh(), ji(), nf(), Ph(), qb() (+7 more)

### Community 35 - "xb"
Cohesion: 0.48
Nodes (7): gd(), Ie(), Kg(), mg(), ng(), xb(), yb()

### Community 36 - "Checkbox.tsx"
Cohesion: 0.67
Nodes (3): Checkbox, CheckboxProps, slugify()

### Community 37 - "abort"
Cohesion: 0.17
Nodes (16): abort(), addOnInit(), addRunDependency(), assert(), createWasm(), instantiateArrayBuffer(), instantiateAsync(), receiveInstance() (+8 more)

### Community 39 - "Ec"
Cohesion: 0.67
Nodes (3): Bc(), Ec(), qj()

### Community 40 - "@playwright/test"
Cohesion: 0.13
Nodes (5): @playwright/test@^1.65.2, @playwright/test, routes, routes, viewports

### Community 41 - "EnquirySection.tsx"
Cohesion: 0.10
Nodes (26): react, DeliveryResult, describeDelivery(), ENQUIRY_TYPE_LABELS, ENQUIRY_TYPES, EnquirySection(), EnquiryType, faqs (+18 more)

### Community 42 - "xc"
Cohesion: 0.67
Nodes (3): Ei(), $i(), xc()

### Community 43 - "v"
Cohesion: 0.13
Nodes (53): c(), Ae(), Ah(), bb(), Be(), Cb(), Cc(), ce() (+45 more)

### Community 44 - "callRuntimeCallbacks"
Cohesion: 0.32
Nodes (8): addOnPostRun(), addOnPreRun(), callRuntimeCallbacks(), initRuntime(), postRun(), preRun(), run(), doRun()

### Community 45 - "Ga"
Cohesion: 0.18
Nodes (11): ab(), Ai(), Bf(), cf(), fc(), Ga(), rd(), Rf() (+3 more)

### Community 47 - "printChar"
Cohesion: 0.50
Nodes (4): _fd_write(), printChar(), UTF8ArrayToString(), UTF8ToString()

### Community 48 - "ya"
Cohesion: 0.17
Nodes (19): ci(), Dh(), Gb(), gf(), Hb(), hf(), If(), Jd() (+11 more)

### Community 49 - "Lg"
Cohesion: 0.40
Nodes (6): Di(), Kb(), Lg(), oc(), Yc(), ze()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ma()` connect `ma` to `xb`, `oa`, `e`, `Ec`, `xc`, `v`, `Ga`, `Re`, `ya`, `Lg`, `dd`, `gi`, `Af`, `draco_decoder.js`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Are the 203 inferred relationships involving `ma()` (e.g. with `$a()` and `Ac()`) actually correct?**
  _`ma()` has 203 INFERRED edges - model-reasoned connections that need verification._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._
- **Why does `next` connect `sections/index.ts` to `package.json`, `layout.tsx`, `lucide-react`, `motion.ts`, `vehicles.ts`, `route.ts`, `Footer.tsx`, `EnquirySection.tsx`, `dependencies`, `page.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `oa()` (e.g. with `ma()` and `e()`) actually correct?**
  _`oa()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `vehicles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12310606060606061 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `route.ts` to `package.json`, `motion.ts`, `vehicles.ts`, `Footer.tsx`, `GSAP Animation Utilities`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
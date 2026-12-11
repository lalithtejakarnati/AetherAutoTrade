# Graph Report - AetherAutoTrade  (2026-12-11)

## Corpus Check
- 74 files · ~70,248 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 2, .ico 2, .wasm 1)

## Summary
- 922 nodes · 3005 edges · 48 communities (45 shown, 3 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 534 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `78cea519`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- motion.ts
- vitest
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
- proxy.ts
- Wa
- eslint.config.mjs
- Af
- Eb
- draco_decoder.js
- getCache
- probe-axe.ts
- layout.tsx
- ExceptionInfo
- ma
- ce
- Checkbox.tsx
- abort
- O
- mf
- @playwright/test
- EnquirySection.tsx
- Ae
- v
- callRuntimeCallbacks
- Ga
- printChar
- Rb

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
- `pf()` --indirect_call--> `e()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js
- `memoryStore()` --calls--> `InMemoryRateLimitStore`  [EXTRACTED]
  tests/unit/lib/rate-limit.test.ts → src/lib/rate-limit.ts
- `Ud()` --indirect_call--> `x()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js
- `Ud()` --indirect_call--> `z()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js
- `kd()` --indirect_call--> `n()`  [INFERRED]
  public/draco/draco_decoder.js → public/draco/draco_wasm_wrapper.js

## Import Cycles
- None detected.

## Communities (48 total, 3 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (42): devDependencies, axe-core@^4.14.1, jsdom@^31.0.1, lighthouse@^13.7.0, tailwindcss@4.3.3, @tailwindcss/postcss@4.3.3, @tailwindcss/turbopack@4.3.3, @testing-library/dom@^10.4.2 (+34 more)

### Community 1 - "motion.ts"
Cohesion: 0.19
Nodes (17): motion, importExportPanels, backdropVariants, buttonVariants, counterVariants, fadeUpVariants, hoverLiftVariants, lineDrawVariants (+9 more)

### Community 2 - "vitest"
Cohesion: 0.22
Nodes (6): @testing-library/jest-dom@^8.0.0, vitest@^5.1.2, @testing-library/jest-dom, vitest, MockControllerField, MotionMockProps

### Community 3 - "vehicles.ts"
Cohesion: 0.12
Nodes (27): CategoryPill(), SORT_OPTIONS, SortKey, VehicleCatalogue(), VehicleCard(), VehicleCardProps, VehicleOverlay(), VehicleOverlayProps (+19 more)

### Community 4 - "oa"
Cohesion: 0.07
Nodes (30): Ej(), $g(), Ij(), ji(), Kh(), La(), Lh(), Mh() (+22 more)

### Community 5 - "e"
Cohesion: 0.09
Nodes (64): l(), Ag(), Aj(), Ca(), dj(), Fd(), Fj(), Gh() (+56 more)

### Community 6 - "route.ts"
Cohesion: 0.06
Nodes (41): zod@^4.6.7, zod, escapeHtml(), generateReference(), getClientIp(), KNOWN_ADAPTERS, parseConfiguredAdapters(), POST() (+33 more)

### Community 7 - "TypeScript Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Footer.tsx"
Cohesion: 0.35
Nodes (9): values, Footer(), FooterColumn(), footerLinks, buildWhatsAppUrl(), companyConfig, companyHours, hasEmail() (+1 more)

### Community 9 - "GSAP Animation Utilities"
Cohesion: 0.22
Nodes (17): gsap, createClipReveal(), createCounter(), createFadeUp(), createLineDraw(), createParallax(), createPin(), createStaggerFadeUp() (+9 more)

### Community 10 - "@playwright/test"
Cohesion: 0.12
Nodes (4): routes, routes, main(), shoot()

### Community 11 - "Package Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, dev, lint, start, test, test:coverage, test:e2e (+2 more)

### Community 12 - "sections/index.ts"
Cohesion: 0.16
Nodes (16): nextConfig, next, HomePage(), metadata, EMPTY_SUBSCRIBE(), Hero(), AboutSection(), BrandIntro() (+8 more)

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
Cohesion: 0.09
Nodes (22): dependencies, gsap@^3.15.1, @hookform/resolvers@^7.0.10, lucide-react@^1.87.0, motion@^14.14.0, next@16.5.0, next-sitemap@^4.2.3, react@19.3.1 (+14 more)

### Community 24 - "proxy.ts"
Cohesion: 0.44
Nodes (5): buildContentSecurityPolicy(), generateNonce(), NONCE_REQUEST_HEADER, config, proxy()

### Community 25 - "Wa"
Cohesion: 0.14
Nodes (43): B(), ad(), _b(), Ba(), $c(), cd(), Cj(), Db() (+35 more)

### Community 26 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 27 - "Af"
Cohesion: 0.23
Nodes (41): A(), $a(), Aa(), ab(), Ac(), Af(), Bd(), ef() (+33 more)

### Community 28 - "Eb"
Cohesion: 0.67
Nodes (3): Eb(), th(), Uh()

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
Cohesion: 0.09
Nodes (30): lucide-react, react, cormorant, instant, inter, metadata, playfair, RootLayout() (+22 more)

### Community 34 - "ma"
Cohesion: 0.07
Nodes (11): ma(), De(), $h(), Ia(), Jd(), jg(), Ld(), Md() (+3 more)

### Community 35 - "ce"
Cohesion: 0.14
Nodes (28): Ah(), bb(), ce(), Fa(), gd(), Ha(), Ie(), Kb() (+20 more)

### Community 36 - "Checkbox.tsx"
Cohesion: 0.67
Nodes (3): Checkbox, CheckboxProps, slugify()

### Community 37 - "abort"
Cohesion: 0.17
Nodes (16): abort(), addOnInit(), addRunDependency(), assert(), createWasm(), instantiateArrayBuffer(), instantiateAsync(), receiveInstance() (+8 more)

### Community 39 - "mf"
Cohesion: 0.67
Nodes (3): Ed(), ff(), mf()

### Community 40 - "@playwright/test"
Cohesion: 0.13
Nodes (5): @playwright/test@^1.65.2, @playwright/test, routes, routes, viewports

### Community 41 - "EnquirySection.tsx"
Cohesion: 0.10
Nodes (25): DeliveryResult, describeDelivery(), ENQUIRY_TYPE_LABELS, ENQUIRY_TYPES, EnquirySection(), EnquiryType, faqs, FIELD_LABELS (+17 more)

### Community 42 - "Ae"
Cohesion: 0.29
Nodes (7): Ae(), Di(), Ei(), $i(), xc(), Yc(), ze()

### Community 43 - "v"
Cohesion: 0.14
Nodes (38): c(), Bc(), Be(), Bg(), Cb(), Cc(), Cg(), Ch() (+30 more)

### Community 44 - "callRuntimeCallbacks"
Cohesion: 0.32
Nodes (8): addOnPostRun(), addOnPreRun(), callRuntimeCallbacks(), initRuntime(), postRun(), preRun(), run(), doRun()

### Community 45 - "Ga"
Cohesion: 0.22
Nodes (9): Ai(), Bf(), cf(), Ga(), rd(), Rf(), sf(), Yf() (+1 more)

### Community 47 - "printChar"
Cohesion: 0.50
Nodes (4): _fd_write(), printChar(), UTF8ArrayToString(), UTF8ToString()

### Community 48 - "Rb"
Cohesion: 0.20
Nodes (10): bi(), ci(), hf(), Je(), Jh(), Ph(), qb(), Rb() (+2 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ma()` connect `ma` to `ce`, `oa`, `e`, `mf`, `Ae`, `v`, `Ga`, `Rb`, `Wa`, `Af`, `Eb`, `draco_decoder.js`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 203 inferred relationships involving `ma()` (e.g. with `$a()` and `Ac()`) actually correct?**
  _`ma()` has 203 INFERRED edges - model-reasoned connections that need verification._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06755260243632337 - nodes in this community are weakly interconnected._
- **Why does `next` connect `sections/index.ts` to `package.json`, `layout.tsx`, `motion.ts`, `vehicles.ts`, `route.ts`, `Footer.tsx`, `EnquirySection.tsx`, `dependencies`, `proxy.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `oa()` (e.g. with `ma()` and `e()`) actually correct?**
  _`oa()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `vehicles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12310606060606061 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `package.json`, `motion.ts`, `vehicles.ts`, `route.ts`, `Footer.tsx`, `GSAP Animation Utilities`, `proxy.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
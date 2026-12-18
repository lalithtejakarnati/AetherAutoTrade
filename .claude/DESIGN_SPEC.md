# AetherAutoTrade — Shared Design Specification
**All 6 agents MUST follow this specification exactly.**

---

## 🎨 Typography Scale & Font Pairing

### Font Families
```css
--font-display: "Playfair Display", "Georgia", serif;     /* Editorial headlines */
--font-body: "DM Sans", "Inter", system-ui, sans-serif;   /* UI, body, data */
--font-mono: "JetBrains Mono", "Fira Code", monospace;    /* Specs, VINs, codes */
```

### Fluid Type Scale (clamp)
| Token | Value | Use Case |
|-------|-------|----------|
| `--text-xs` | `clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)` | Labels, captions |
| `--text-sm` | `clamp(0.875rem, 0.82rem + 0.28vw, 1rem)` | Meta, secondary |
| `--text-base` | `clamp(1rem, 0.92rem + 0.4vw, 1.125rem)` | Body copy |
| `--text-lg` | `clamp(1.125rem, 1.02rem + 0.5vw, 1.25rem)` | Lead paragraphs |
| `--text-xl` | `clamp(1.5rem, 1.25rem + 1.25vw, 2rem)` | Section subheads |
| `--text-2xl` | `clamp(2rem, 1.5rem + 2.5vw, 3rem)` | Section headlines |
| `--text-3xl` | `clamp(3rem, 2rem + 5vw, 5rem)` | Hero headlines |
| `--text-4xl` | `clamp(4rem, 2.5rem + 7.5vw, 7rem)` | Editorial feature |

### Font Weights
- Display: 400 (regular), 500 (medium), 600 (semibold)
- Body: 400, 500, 600
- Mono: 400, 500

### Line Heights
- Display: 1.1–1.2
- Body: 1.6–1.7
- Mono: 1.5

---

## 🎨 Color Tokens (Brand Palette)

```css
:root {
  /* Core neutrals */
  --color-obsidian: #101113;        /* Near-black, primary text, hero bg */
  --color-graphite: #242629;        /* Elevated surfaces, cards */
  --color-slate: #3a3d42;           /* Borders, dividers */
  --color-mist: #e8e6e1;            /* Subtle backgrounds */
  --color-ivory: #f3f0e9;           /* Page background, warm white */
  --color-pearl: #faf9f6;           /* Highest elevation */

  /* Brand accents */
  --color-champagne: #c5a572;       /* Primary brand, CTAs, highlights */
  --color-champagne-dark: #a88d5e;  /* Hover, active */
  --color-champagne-light: #e8dcc8; /* Subtle fills, badges */

  /* Semantic */
  --color-muted: #969696;           /* Secondary text, placeholders */
  --color-muted-dark: #737373;      /* Stronger secondary */
  --color-success: #2d7d46;         /* Success states */
  --color-warning: #b8860b;         /* Warning states */
  --color-error: #c0392b;           /* Error states */

  /* Overlay */
  --color-overlay: rgba(16, 17, 19, 0.6);
  --color-overlay-strong: rgba(16, 17, 19, 0.85);
}
```

### Usage Rules
- **Obsidian** → Hero backgrounds, primary headlines, footer
- **Graphite** → Card surfaces, elevated panels, nav background
- **Ivory** → Page background (default)
- **Mist** → Alternating section backgrounds
- **Champagne** → Primary buttons, links on hover, decorative lines, badge accents
- **Muted** → Meta text, timestamps, disabled states
- **Never** use gradients as primary backgrounds — flat color with depth via shadow

---

## 📐 Spacing System

### Base Unit: 4px (0.25rem)
### Fluid Section Spacing
```css
--space-section: clamp(4rem, 3rem + 5vw, 8rem);      /* Between major sections */
--space-block: clamp(2rem, 1.5rem + 2.5vw, 4rem);    /* Between blocks within section */
--space-component: clamp(1.5rem, 1rem + 1.5vw, 2.5rem); /* Between components */
--space-element: clamp(1rem, 0.75rem + 1vw, 1.5rem);    /* Between elements */
--space-tight: clamp(0.5rem, 0.4rem + 0.5vw, 0.75rem);  /* Tight groups */
```

### Container Widths
```css
--container-sm: 640px;    /* Narrow content, forms */
--container-md: 960px;    /* Standard content */
--container-lg: 1280px;   /* Wide content, grids */
--container-xl: 1440px;   /* Full-width editorial */
--container-full: 100%;   /* Edge-to-edge media */
```

---

## 🔘 Button & Link Styles

### Button Variants
| Variant | Background | Text | Border | Use Case |
|---------|-----------|------|--------|----------|
| **Primary** | Champagne | Obsidian | None | Main CTAs |
| **Primary Inverted** | Obsidian | Champagne | 1px Champagne | On dark surfaces |
| **Secondary** | Transparent | Champagne | 1px Champagne | Secondary actions |
| **Ghost** | Transparent | Obsidian/Inherit | None | Tertiary, inline |
| **Destructive** | Error | White | None | Delete, dangerous |

### Button States
- **Hover**: Scale 1.02, shadow elevation +1, color shift to darker variant
- **Active**: Scale 0.98, shadow elevation -1
- **Focus**: 2px Champagne outline, 2px offset
- **Disabled**: 40% opacity, no interactions

### Sizing
```css
--btn-sm: 0.875rem / 36px height / 16px px
--btn-md: 1rem / 44px height / 24px px
--btn-lg: 1.125rem / 52px height / 32px px
```

### Link Styles
- **Inline**: Champagne color, underline on hover only
- **Standalone**: Champagne, `text-underline-offset: 4px`, transition
- **Card link**: No underline, entire card interactive, Champagne accent line on hover

---

## 🧭 Navigation & Footer Design

### Navigation
- **Height**: 72px desktop, 64px mobile
- **Background**: `rgba(16, 17, 19, 0.9)` with `backdrop-filter: blur(12px)`
- **Border**: Bottom 1px Slate (subtle)
- **Logo**: Playfair Display, Champagne, 1.5rem
- **Links**: DM Sans 500, Ivory, 0.875rem, letter-spacing 0.02em
- **CTA Button**: Primary variant, right-aligned
- **Mobile**: Full-screen overlay, staggered fade-in

### Footer
- **Background**: Obsidian
- **Top border**: 1px Slate
- **Grid**: 4-column desktop, 2-column tablet, 1-column mobile
- **Typography**: DM Sans for links, Playfair for brand
- **Dividers**: Champagne 2px wide, 40px length
- **Bottom bar**: Slate border, Muted text, centered legal

---

## 🖼 Image Treatment

### Hero Images
- **Aspect**: 16:9 desktop, 4:5 mobile
- **Loading**: Eager + fetchpriority=high
- **Format**: AVIF/WebP with JPEG fallback
- **Overlay**: Gradient `linear-gradient(180deg, transparent 40%, var(--color-overlay))`
- **Ken Burns**: Subtle 1.05x scale over 20s (respects reduced-motion)

### Vehicle Cards
- **Aspect**: 4:3
- **Loading**: Lazy (below fold)
- **Hover**: Scale 1.03, shadow elevation +2
- **Badge**: Top-right, Champagne background, Obsidian text

### Gallery (Vehicle Details)
- **Main**: 16:9, zoom on hover
- **Thumbnails**: 4:3, 80px, active state = Champagne border
- **Lightbox**: Full-screen, Obsidian background, keyboard nav

### General
- **No stock photo aesthetic** — automotive editorial photography style
- **Explicit width/height** on all images
- **Object-fit: cover** with `object-position: center`

---

## 🃏 Card Design Principles

### Surface Card (Default)
- **Background**: Pearl (white) on Ivory, Graphite on Obsidian
- **Border**: 1px Slate (subtle)
- **Radius**: 12px
- **Shadow**: `0 1px 3px rgba(16,17,19,0.04), 0 4px 12px rgba(16,17,19,0.06)`
- **Hover**: Shadow elevation +2, translateY(-2px)
- **Padding**: 24px desktop, 16px mobile

### Editorial Card (Featured)
- **Background**: Graphite/Obsidian
- **Text**: Ivory/Champagne
- **Accent**: Champagne 3px left border or bottom line
- **Image**: Bleeds to edges, content overlays with gradient
- **No border radius on image side**

### Spec Card (Vehicle Details)
- **Layout**: Definition list, mono for values
- **Background**: Mist (alternating)
- **Divider**: 1px Slate between rows
- **Label**: Muted, 0.75rem, uppercase, tracking 0.05em
- **Value**: Body, 1rem, mono for codes/VINs

---

## ⚡ Animation Conventions

### Motion Tokens
```css
--duration-fast: 150ms;
--duration-normal: 300ms;
--duration-slow: 500ms;
--duration-editorial: 800ms;

--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-circ: cubic-bezier(0.08, 0.82, 0.17, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Scroll Animations (Framer Motion)
```tsx
// Stagger container
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

// Fade up (default)
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

// Scale in (images, cards)
const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

// Slide in (side panels)
const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};
```

### Rules
- **Respect `prefers-reduced-motion`** → instant transitions, no parallax
- **Stagger**: 80ms between siblings, max 400ms total cascade
- **Entrance**: Trigger at 10% viewport intersection
- **Hover**: 150ms, spring for organic feel
- **No infinite loops** except subtle ambient (hero Ken Burns)
- **Compositor-only**: transform, opacity, filter

---

## 📱 Responsive Breakpoints

```css
--bp-xs: 375px;   /* Mobile small (iPhone SE) */
--bp-sm: 480px;   /* Mobile large */
--bp-md: 768px;   /* Tablet portrait */
--bp-lg: 1024px;  /* Tablet landscape / small desktop */
--bp-xl: 1280px;  /* Desktop */
--bp-2xl: 1440px; /* Large desktop */
--bp-3xl: 1920px; /* Ultra-wide */
```

### Grid Patterns
| Breakpoint | Homepage Sections | Vehicles Grid | Vehicle Detail | Other |
|------------|-------------------|---------------|----------------|-------|
| < 480px | 1 col stack | 1 col | Stacked | 1 col |
| 480–768px | 1–2 col | 2 col | Sidebar below | 1–2 col |
| 768–1024px | 2 col editorial | 3 col | Sidebar right | 2 col |
| 1024–1440px | 2–3 col | 4 col | Full layout | 2–3 col |
| > 1440px | Editorial max-width | 4–5 col | Full layout | Editorial max |

### Container Behavior
- **< 768px**: Full-width with 16px side padding
- **768–1280px**: Container-md with auto margins
- **> 1280px**: Container-lg centered
- **Editorial sections**: Container-xl max-width

---

## ♿ Accessibility Requirements (Preserve Existing)

- **WCAG 2.1 AA** — all existing fixes must remain
- **Focus visible**: 2px Champagne outline, 2px offset on ALL interactive
- **Skip link**: First focusable element, Champagne background
- **ARIA labels**: On all icon-only buttons
- **Color contrast**: 4.5:1 body, 3:1 large/UI
- **Reduced motion**: Disable all non-essential animation
- **Keyboard**: Full navigation, logical tab order
- **Screen readers**: Semantic HTML, proper heading hierarchy

---

## 🔧 Implementation Checklist per Route

Each agent must verify:

- [ ] Uses design tokens from globals.css (no hardcoded values)
- [ ] Typography follows fluid scale
- [ ] Colors use brand palette only
- [ ] Spacing uses fluid tokens
- [ ] Buttons match variant system
- [ ] Cards follow surface/editorial/spec patterns
- [ ] Animations use motion tokens, respect reduced-motion
- [ ] Responsive at all 7 breakpoints
- [ ] No horizontal overflow at any viewport
- [ ] All existing accessibility attributes preserved
- [ ] All existing functionality intact (forms, modals, APIs)
- [ ] No console errors or warnings
- [ ] Build passes TypeScript + lint

---

## 📁 File Ownership (No Overlap)

| Agent | Owned Files | Shared (Read-Only) |
|-------|-------------|-------------------|
| **Homepage** | page.tsx, Hero.tsx, BrandIntro.tsx, VehicleCategories.tsx, FeaturedVehicles.tsx, ImportExportPanels.tsx, ProcessTimeline.tsx, WhyAether.tsx, FinalCTA.tsx | globals.css, Navigation.tsx, Footer.tsx |
| **Vehicles** | vehicles/page.tsx | globals.css, Navigation.tsx, Footer.tsx, VehicleCard.tsx (if exists) |
| **Vehicle Details** | vehicles/[id]/page.tsx | globals.css, Navigation.tsx, Footer.tsx |
| **Import/Export** | import-export/page.tsx | globals.css, Navigation.tsx, Footer.tsx |
| **About** | about/page.tsx | globals.css, Navigation.tsx, Footer.tsx |
| **Contact** | contact/page.tsx | globals.css, Navigation.tsx, Footer.tsx |

**⚠️ DO NOT MODIFY**: globals.css, Navigation.tsx, Footer.tsx, any API routes, any data files
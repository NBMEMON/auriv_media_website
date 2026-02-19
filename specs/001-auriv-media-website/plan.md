# Implementation Plan: Auriv Media Website

**Branch**: `001-auriv-media-website` | **Date**: 2026-02-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-auriv-media-website/spec.md`

## Summary

Build a premium, high-converting marketing agency website for Auriv Media targeting the Pakistani market. The site comprises 10 pages (Phase 1) with a component-first architecture: design system and reusable components built before any page implementation. Next.js 14 App Router with TypeScript, Tailwind CSS for styling, Framer Motion for animation, and Shadcn UI + Radix UI for component primitives. Static data layer structured for future CMS migration.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS
**Primary Dependencies**: Next.js 14 (App Router), Tailwind CSS 3.4, Framer Motion 11, Shadcn UI, Radix UI, Lucide Icons, React Hook Form, Zod, Lenis
**Storage**: Static TypeScript data files (structured for future CMS migration) — no database for MVP
**Testing**: Manual visual testing + Lighthouse audits; Playwright for E2E if needed later
**Target Platform**: Web (all modern browsers, responsive 320px–1920px+)
**Project Type**: Web application (Next.js frontend-only, no backend)
**Performance Goals**: Lighthouse 90+ all categories, full page load <3s on broadband
**Constraints**: No backend infrastructure for MVP; form handling via client-side service; Calendly via embed
**Scale/Scope**: 10 pages, ~15 reusable components, 4 data entities, single developer

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Status | Evidence |
|---|-----------|--------|----------|
| I | Premium Design Language | ✅ PASS | White-dominant layout, purple gradient accent, 8px spacing, custom components |
| II | Conversion-First Architecture | ✅ PASS | Every page has CTA, homepage-to-booking in 2 clicks, Book Strategy Call as primary conversion |
| III | Performance Excellence | ✅ PASS | Lighthouse 90+ target, next/image optimization, lazy-loaded animations, code splitting |
| IV | Content Integrity | ✅ PASS | Structured content in data files, no hardcoded fluff, strategic copy hierarchy |
| V | Component-Based Engineering | ✅ PASS | Next.js 14 + TypeScript, modular folder structure, reusable components, only allowed libraries |
| VI | Motion with Purpose | ✅ PASS | Framer Motion only, fade-in + upward motion, hover glow/lift, no parallax/3D |
| VII | Brand Authority | ✅ PASS | Premium design system, custom components, startup-level visual quality |
| VIII | Scalable by Design | ✅ PASS | Data layer separated from presentation, folder structure accommodates blog/CMS/dashboard |

All gates pass. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-auriv-media-website/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (page routes + component API)
├── checklists/          # Quality validation
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                  # Root layout (Navbar + Footer + Lenis)
├── page.tsx                    # Home page
├── services/
│   ├── page.tsx                # Services Overview
│   ├── ecommerce/page.tsx
│   ├── social-media/page.tsx
│   ├── paid-ads/page.tsx
│   └── branding/page.tsx
├── case-studies/
│   ├── page.tsx                # Case Studies grid
│   └── [slug]/page.tsx         # Individual case study
├── about/page.tsx
├── contact/page.tsx
├── book-call/page.tsx
└── globals.css

components/
├── ui/                         # Atomic UI primitives
│   ├── button.tsx
│   ├── input.tsx
│   ├── accordion.tsx
│   └── badge.tsx
├── layout/                     # Structural components
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── container.tsx
│   └── section-wrapper.tsx
└── sections/                   # Page section components
    ├── hero.tsx
    ├── services-snapshot.tsx
    ├── why-auriv.tsx
    ├── process-section.tsx
    ├── case-study-preview.tsx
    ├── testimonials.tsx
    ├── cta-block.tsx
    ├── section-header.tsx
    ├── service-hero.tsx
    ├── problem-section.tsx
    ├── solution-section.tsx
    ├── deliverables.tsx
    ├── results-section.tsx
    └── faq-section.tsx

lib/
├── animations.ts               # Shared Framer Motion variants
├── utils.ts                    # Utility functions (cn, etc.)
└── fonts.ts                    # Font configuration

data/
├── services.ts                 # Service entities
├── case-studies.ts             # Case study entities
├── testimonials.ts             # Testimonial entities
├── navigation.ts               # Nav links + dropdown config
└── site-config.ts              # Global site metadata

styles/
└── (Tailwind via globals.css)

constants/
└── index.ts                    # Color tokens, spacing, breakpoints
```

**Structure Decision**: Next.js App Router single-project structure. No backend — all data is static TypeScript files in `/data/`. Components organized into `ui/` (primitives), `layout/` (structural), and `sections/` (page-level composites). This matches the user's specified folder structure and aligns with Constitution Principle V (Component-Based Engineering) and VIII (Scalable by Design).

## Development Phases

### Phase 0 — Project Initialization

1. Create Next.js 14 App Router project with TypeScript
2. Install all dependencies (Framer Motion, Lenis, React Hook Form, Zod, Lucide Icons, Shadcn UI)
3. Configure Tailwind CSS with custom color tokens, spacing scale, and typography
4. Set up global CSS variables (gradient, colors, shadows)
5. Configure default metadata in root layout
6. Create folder structure (`components/ui`, `components/layout`, `components/sections`, `lib`, `data`, `constants`)
7. Configure font (Inter or Plus Jakarta Sans via next/font)

**Deliverable**: Clean base project with all dependencies, configuration, and folder structure.

### Phase 1 — Design System Creation

1. Define color tokens in `constants/index.ts` and Tailwind config
2. Define 8px spacing scale in Tailwind config
3. Define typography scale (H1–H4, body, small) in Tailwind config
4. Create `Container` component (max-w-[1280px], responsive padding)
5. Create `SectionWrapper` component (consistent vertical padding, fade-in animation)
6. Create `Button` component (Primary with gradient, Secondary with outline, Ghost)
7. Create `SectionHeader` component (title + subtitle pattern)
8. Set up shared animation variants in `lib/animations.ts`

**Deliverable**: Reusable UI primitives and design tokens. No page building yet.

### Phase 2 — Core Layout System

1. Build `Navbar` — sticky, scroll shadow, services dropdown, gradient "Book Call" button, mobile hamburger menu
2. Build `Footer` — nav links, contact info, social icons, minimal layout
3. Create root `layout.tsx` — integrates Navbar, Footer, Lenis smooth scroll, font, metadata

**Deliverable**: Site-wide layout visible on every page.

### Phase 3 — Reusable Components

1. `ServiceCard` — icon, title, description, hover lift + link
2. `CaseStudyCard` — image placeholder, title, summary, hover effect
3. `TestimonialCard` — quote, client name, role, avatar placeholder
4. `FAQAccordion` — expandable items using Radix Accordion
5. `Input` — styled input with label, error message support (React Hook Form compatible)
6. `CTABlock` — bold heading + gradient button + optional subtitle
7. Service page section components: `ServiceHero`, `ProblemSection`, `SolutionSection`, `Deliverables`, `ResultsSection`

**Deliverable**: Complete component library. All components responsive and animated.

### Phase 4 — Home Page

Build 7 sections using existing components:
1. `Hero` — positioning headline, paragraph, dual CTAs, gradient glow
2. `ServicesSnapshot` — 4 ServiceCards in grid
3. `WhyAuriv` — 3-4 differentiator cards in grid
4. `ProcessSection` — 4-step visual (horizontal desktop, vertical mobile)
5. `CaseStudyPreview` — 2 CaseStudyCards with Problem→Solution→Result
6. `Testimonials` — TestimonialCards in grid
7. `CTABlock` — final conversion section

**Deliverable**: Fully functional homepage with all animations.

### Phase 5 — Services Pages

1. Services Overview page — header + 4 service summaries with links + CTA
2. Create service page template layout using section components
3. Populate 4 service pages from `data/services.ts`:
   - `/services/ecommerce`
   - `/services/social-media`
   - `/services/paid-ads`
   - `/services/branding`
4. Each page: Hero, Problem, Solution, Deliverables, Process, Results, FAQ, CTA
5. Unique metadata per page

**Deliverable**: All 5 services pages complete.

### Phase 6 — Case Studies

1. Case Studies grid page — header + CaseStudyCard grid
2. Individual case study dynamic route `[slug]` — detail template
3. Populate `data/case-studies.ts` with 2-3 placeholder case studies
4. Each detail: client overview, problem, strategy, execution, results, visual proof placeholder, CTA

**Deliverable**: Scalable case studies system.

### Phase 7 — Conversion Pages

1. Book Strategy Call page:
   - Headline, "Who This Is For" list, "Who This Is Not For" list
   - Calendly embed placeholder (iframe with fallback)
   - CTA reinforcement
2. Contact page:
   - Form with React Hook Form + Zod validation (name, email, phone, message)
   - Inline error messages
   - Success confirmation state
   - Email display + WhatsApp `wa.me` link
3. About page:
   - Mission & Vision, Founder Philosophy, AI-Driven Approach, Values, CTA

**Deliverable**: All conversion and trust pages functional.

### Phase 8 — Animation Polish

1. Standardize all motion variants in `lib/animations.ts`
2. Audit all sections for consistent fade-in + upward motion
3. Verify button hover glow and card hover lift across all components
4. Add subtle gradient glow effects to hero and CTA sections
5. Ensure no animation blocks rendering or hurts Lighthouse

**Deliverable**: Polished, consistent motion system.

### Phase 9 — SEO & Performance

1. Unique `metadata` export in every `page.tsx` (title, description, OG tags)
2. Verify heading hierarchy (single H1 per page)
3. Add alt tags to all images
4. Optimize images with next/image (WebP/AVIF)
5. Lazy-load below-fold sections and components
6. Run Lighthouse audits, fix issues until 90+ on all pages
7. Verify accessibility (keyboard nav, screen reader, color contrast)

**Deliverable**: Production-quality SEO and performance.

### Phase 10 — Deployment & QA

1. Deploy to Vercel
2. Configure custom domain
3. Set up analytics (Vercel Analytics or Google Analytics)
4. Configure form email handling (serverless function or third-party)
5. Cross-device testing (mobile, tablet, desktop)
6. Final visual QA pass

**Deliverable**: Production-ready live website.

## Complexity Tracking

No constitution violations detected. No complexity exceptions needed.

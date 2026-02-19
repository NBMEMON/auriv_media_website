# Research: Auriv Media Website

**Branch**: `001-auriv-media-website` | **Date**: 2026-02-17

## Research Summary

All technical decisions are resolved. No NEEDS CLARIFICATION items remain.

---

## R1: Font Selection

**Decision**: Plus Jakarta Sans (primary), with Inter as fallback
**Rationale**: Plus Jakarta Sans is a modern geometric sans-serif that feels premium and clean — aligns with Constitution Principle I (Premium Design Language). It has excellent readability at all sizes, strong bold weights for headlines, and is freely available via Google Fonts / next/font.
**Alternatives considered**:
- Inter: Excellent but ubiquitous — may feel less distinctive
- Outfit: Modern but less mature ecosystem
- Manrope: Good but slightly less geometric

---

## R2: Tailwind CSS Configuration Strategy

**Decision**: Extend Tailwind config with custom design tokens (colors, spacing, typography) rather than using CSS variables alone
**Rationale**: Tailwind utility classes provide the fastest development workflow for component-based architecture. Custom tokens in `tailwind.config.ts` keep the design system enforced at the utility level. This aligns with Constitution Principle V (Component-Based Engineering) — consistent styling approach, no inline chaos.
**Alternatives considered**:
- CSS Modules: More isolation but slower development, less consistent
- Styled Components: Runtime CSS-in-JS conflicts with Next.js RSC (React Server Components)
- Vanilla CSS variables only: Less enforced, more prone to inconsistency

---

## R3: Smooth Scroll Implementation

**Decision**: Lenis for smooth scroll, initialized in root layout
**Rationale**: Lenis provides native-feeling smooth scroll without heavy dependencies. It integrates well with Framer Motion's scroll-triggered animations. Constitution Principle VI (Motion with Purpose) mandates smooth scroll.
**Alternatives considered**:
- Locomotive Scroll: Heavier, more complex API, overkill for this project
- CSS scroll-behavior: smooth: Too basic, no fine-grained control
- Custom implementation: Unnecessary when Lenis solves the problem

---

## R4: Form Submission Handling (MVP)

**Decision**: Client-side form validation with React Hook Form + Zod; submission via Web3Forms or similar free email API service for MVP
**Rationale**: No backend is needed for MVP. Web3Forms provides a free tier for form-to-email delivery, requires only an access key (stored in `.env`), and works with any frontend. This avoids building a backend while still delivering functional form submission. Aligns with Constitution Principle VIII (Scalable by Design) — can be replaced with a proper backend/CMS later.
**Alternatives considered**:
- Formspree: Good but paid tiers start earlier
- Next.js API route + Nodemailer: Requires SMTP configuration, more complex for MVP
- No submission (form UI only): Undermines Constitution Principle II (Conversion-First)

---

## R5: Calendly Integration Approach

**Decision**: Inline embed via iframe with loading state and error fallback
**Rationale**: Calendly's inline embed is the simplest integration — a single iframe with a Calendly URL. A loading spinner while the iframe loads and a fallback message with direct email/WhatsApp if it fails covers the edge case from the spec (FR-019).
**Alternatives considered**:
- Calendly popup widget: Adds external JS, may conflict with Lenis, less visible
- Custom booking form: Far too complex for MVP, not needed

---

## R6: Data Layer Architecture for CMS Readiness

**Decision**: TypeScript data files in `/data/` directory exporting typed arrays of entities. Each entity matches the data-model schema exactly.
**Rationale**: Static TS files give type safety, zero runtime overhead, and SSG/ISR compatibility. The shape mirrors what a headless CMS (Sanity, Contentful, Strapi) would return, so migration requires only changing the data fetching layer — not components. Aligns with FR-031 (no hardcoded content) and Constitution Principle VIII (Scalable by Design).
**Alternatives considered**:
- MDX files: Good for blog content but overkill for structured service/case study data
- JSON files: No type safety, harder to maintain
- Immediate CMS integration: Premature complexity for MVP

---

## R7: Image Optimization Strategy

**Decision**: next/image component for all images, placeholder blur data URLs for loading states, WebP/AVIF automatic optimization via Next.js
**Rationale**: Next.js built-in image optimization handles format conversion, lazy loading, and responsive sizing automatically. Placeholder images will use blur placeholders during initial build. Aligns with Constitution Principle III (Performance Excellence).
**Alternatives considered**:
- Manual image optimization pipeline: Unnecessary when next/image handles it
- External CDN (Cloudinary): Adds complexity and cost for MVP

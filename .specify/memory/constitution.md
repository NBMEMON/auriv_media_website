<!--
## Sync Impact Report
- **Version change**: 0.0.0 → 1.0.0 (MAJOR: initial ratification)
- **Modified principles**: N/A (initial creation)
- **Added sections**:
  - Core Principles (8 principles)
  - Technical Architecture & Constraints
  - Page Structure & Conversion Flow
  - Governance
- **Removed sections**: N/A
- **Templates requiring updates**:
  - `.specify/templates/plan-template.md` — ✅ no update needed (Constitution Check is dynamic)
  - `.specify/templates/spec-template.md` — ✅ no update needed (generic structure)
  - `.specify/templates/tasks-template.md` — ✅ no update needed (generic structure)
- **Follow-up TODOs**: None
-->

# Auriv Media Constitution

## Core Principles

### I. Premium Design Language

The design MUST follow a white-dominant layout (80% white space) with
purple gradient (#5B21B6 → #9333EA) as accent (20%). Every section
MUST feel intentional, refined, and custom-built — never templated.

Non-negotiable rules:
- Clean but bold sections with strong typography hierarchy
- Clear spacing system with visual rhythm through section separation
- Gradient used ONLY for buttons, highlights, and accents
- Subtle radial glow effects where appropriate
- No clutter, no stock-template look
- Background: #FFFFFF | Primary text: #111827 | Secondary text: #4B5563

### II. Conversion-First Architecture

Every page MUST guide the user toward booking a strategy call. This
site is a sales machine, not a brochure.

Non-negotiable rules:
- Every page MUST have a clear, visible CTA
- Trust MUST be built through structure, not fluff or fake metrics
- User flow MUST reduce friction toward conversion
- No decorative pages without conversion intent

### III. Performance Excellence

Premium feel MUST NOT reduce performance. The site MUST load fast
and score well on all quality metrics.

Non-negotiable rules:
- Lighthouse score target: 90+ across all categories
- Images MUST be optimized (next/image, WebP/AVIF)
- Animations MUST be lazy-loaded and non-blocking
- Clean accessibility structure (semantic HTML, ARIA where needed)
- No render-blocking resources in critical path

### IV. Content Integrity

All content MUST be clear, strategic, and outcome-driven. No generic
filler, no buzzword stuffing, no AI-sounding fluff.

Non-negotiable rules:
- Professional English suitable for the Pakistan market
- Confident, direct, bold but professional tone
- No hype language or generic marketing cliches
- Every content block MUST serve a strategic purpose
- Structured copy with clear hierarchy

### V. Component-Based Engineering

The codebase MUST follow a modular, component-based architecture
with strict code organization standards.

Non-negotiable rules:
- Framework: Next.js 14 (App Router) with TypeScript
- Reusable, composable components — no duplication
- Proper folder structure with clear separation of concerns
- SEO-structured metadata on every page
- No inline style chaos; use consistent styling approach
- Allowed libraries: Framer Motion, Radix UI, Shadcn UI,
  Lucide Icons, React Hook Form, Zod, Lenis

### VI. Motion with Purpose

Animation MUST enhance clarity and feel professional. It MUST
never distract or overwhelm.

Non-negotiable rules:
- Allowed: section fade-in with slight upward motion, button
  hover glow, soft scale transitions, smooth scroll, gradient
  hover transitions
- Forbidden: over-the-top parallax, over-rotations, heavy 3D
  effects, excessive motion
- All animations MUST be smooth and subtle but noticeable
- Framer Motion is the sole animation library

### VII. Brand Authority

Auriv Media MUST be positioned as an AI-powered creative growth
partner — not a freelancer, not a basic agency, not a WordPress-only
service provider.

Non-negotiable rules:
- Brand feel: modern, bold, confident, strategic, AI-forward, premium
- The site MUST feel like a funded startup-level brand
- If it feels like a Fiverr agency, it fails
- Local-market dominance positioning for Pakistan
- No design or copy decisions that undermine premium positioning

### VIII. Scalable by Design

The architecture MUST support future expansion without requiring
rewrites or structural changes.

Non-negotiable rules:
- Blog expansion MUST be possible (Phase 2)
- CMS integration path MUST be preserved
- Client dashboard integration MUST be feasible
- AI chatbot, lead magnet funnels, and automation tool integration
  MUST be architecturally supported
- No shortcuts that create scaling debt

## Technical Architecture & Constraints

**Stack**: Next.js 14 (App Router) | TypeScript | Tailwind CSS

**Allowed Libraries**:
- Framer Motion (animation)
- Radix UI + Shadcn UI (component primitives)
- Lucide Icons (iconography)
- React Hook Form + Zod (forms and validation)
- Lenis (smooth scroll)

**Color System**:
- Background: #FFFFFF
- Primary text: #111827
- Secondary text: #4B5563
- Primary gradient: #5B21B6 → #9333EA
- Gradient usage: buttons, highlights, accents only

**Typography**:
- Modern geometric sans-serif (e.g., Inter, Plus Jakarta Sans)
- H1: Bold, large, strong impact
- H2: Semi-bold, clear hierarchy
- Body: Regular weight, comfortable line-height
- No decorative fonts

**Architecture Rules**:
- No hardcoded secrets; use `.env` and documentation
- Prefer smallest viable diff; no unrelated refactors
- Every component MUST be independently testable
- No duplicated components across pages

## Page Structure & Conversion Flow

**Core Pages** (10-12 total):

| # | Page | Purpose |
|---|------|---------|
| 1 | Home | Authority + primary CTA funnel |
| 2 | Services Overview | Service discovery + routing |
| 3 | Ecommerce Store Setup | Service detail + CTA |
| 4 | Social Media Management | Service detail + CTA |
| 5 | Paid Ads | Service detail + CTA |
| 6 | Branding & Creative | Service detail + CTA |
| 7 | Case Studies | Social proof + trust |
| 8 | About | Team credibility + story |
| 9 | Book Strategy Call | Primary conversion page |
| 10 | Contact | Secondary conversion page |
| 11 | Blog (Phase 2) | SEO + authority content |

Each service page MUST be a standalone page with its own CTA.
Every page MUST contribute to the conversion funnel.

## Governance

This constitution is the authoritative source for all design,
engineering, and content decisions on the Auriv Media website.

**Amendment procedure**:
1. Propose change with rationale and impact assessment.
2. Document in a new constitution version with semantic versioning.
3. Update all dependent artifacts (specs, plans, tasks) to align.

**Versioning policy**: MAJOR.MINOR.PATCH
- MAJOR: Principle removal, redefinition, or backward-incompatible change.
- MINOR: New principle added or existing principle materially expanded.
- PATCH: Wording clarification, typo fix, non-semantic refinement.

**Compliance**: All PRs, code reviews, and design decisions MUST verify
alignment with this constitution. Violations MUST be justified in writing
and tracked as complexity exceptions.

**Version**: 1.0.0 | **Ratified**: 2026-02-17 | **Last Amended**: 2026-02-17

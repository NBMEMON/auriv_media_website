# Tasks: Auriv Media Website

**Input**: Design documents from `/specs/001-auriv-media-website/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: No tests explicitly requested in the feature specification. Test tasks are omitted.

**Organization**: Tasks are grouped by development phase and user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create Next.js 14 project with all dependencies and folder structure

- [x] T001 Create Next.js 14 App Router project with TypeScript in the repository root
- [x] T002 Install dependencies: framer-motion, @studio-freight/lenis, react-hook-form, zod, lucide-react, @radix-ui/react-accordion, @radix-ui/react-dropdown-menu, @radix-ui/react-dialog, clsx, tailwind-merge
- [x] T003 [P] Create folder structure: components/ui/, components/layout/, components/sections/, lib/, data/, constants/
- [x] T004 [P] Configure Plus Jakarta Sans font via next/font in lib/fonts.ts
- [x] T005 Configure Tailwind CSS with custom color tokens (#FFFFFF, #111827, #4B5563, #5B21B6, #9333EA), 8px spacing scale, and typography scale in tailwind.config.ts
- [x] T006 Set up global CSS variables (gradient, glow effects, shadows) in app/globals.css
- [x] T007 [P] Create .env.example with NEXT_PUBLIC_CALENDLY_URL, NEXT_PUBLIC_WEB3FORMS_KEY, NEXT_PUBLIC_SITE_URL
- [x] T008 [P] Create utility functions (cn helper using clsx + tailwind-merge) in lib/utils.ts

**Checkpoint**: Clean base project compiles and runs with `npm run dev` showing default page

---

## Phase 2: Foundational (Design System + Layout — Blocking Prerequisites)

**Purpose**: Design tokens, UI primitives, and site-wide layout that ALL pages depend on

**CRITICAL**: No user story work can begin until this phase is complete

### Design Tokens & Constants

- [x] T009 Define color tokens, gradient values, spacing scale, and breakpoints in constants/index.ts
- [x] T010 [P] Create shared Framer Motion animation variants (fadeInUp, staggerContainer, hoverLift, hoverGlow, buttonHover) in lib/animations.ts

### UI Primitives

- [x] T011 [P] Create Button component (Primary with gradient, Secondary with outline, Ghost) with hover glow animation in components/ui/button.tsx per contract ButtonProps
- [x] T012 [P] Create Input component (text, email, tel, textarea) with label, error message, React Hook Form register support in components/ui/input.tsx per contract InputProps
- [x] T013 [P] Create FAQAccordion component using Radix Accordion with expand/collapse animation in components/ui/accordion.tsx per contract FAQAccordionProps
- [x] T014 [P] Create Badge component for tags/labels in components/ui/badge.tsx

### Layout Components

- [x] T015 Create Container component (max-w-[1280px], responsive padding, polymorphic `as` prop) in components/layout/container.tsx per contract ContainerProps
- [x] T016 Create SectionWrapper component (py-16 md:py-24, Framer Motion viewport fade-in + translateY animation) in components/layout/section-wrapper.tsx per contract SectionWrapperProps
- [x] T017 Create SectionHeader component (title + optional subtitle, left/center alignment) in components/sections/section-header.tsx per contract SectionHeaderProps
- [x] T018 Create CTABlock component (bold heading, gradient button, optional subtitle) in components/sections/cta-block.tsx per contract CTABlockProps

### Data Layer

- [x] T019 [P] Create TypeScript types for all entities (Service, CaseStudy, Testimonial, ContactSubmission, NavigationItem, SiteConfig) in data/types.ts per data-model.md
- [x] T020 [P] Create site configuration data (name, tagline, description, email, WhatsApp, Calendly URL, social links) in data/site-config.ts per SiteConfig schema
- [x] T021 [P] Create navigation data (navbar links with services dropdown, footer links) in data/navigation.ts per NavigationItem schema

### Site-Wide Layout

- [x] T022 Build Navbar component — sticky header, scroll shadow on scroll, logo, services dropdown menu (Radix DropdownMenu), Case Studies/About/Contact links, gradient "Book Call" button, mobile hamburger menu (Radix Dialog) in components/layout/navbar.tsx
- [x] T023 Build Footer component — navigation links, contact info (email, WhatsApp), social icons (Lucide), minimal clean layout in components/layout/footer.tsx
- [x] T024 Create root layout.tsx — integrate Navbar, Footer, Lenis smooth scroll provider, Plus Jakarta Sans font, default metadata (title, description, OG tags) in app/layout.tsx

**Checkpoint**: Foundation ready — running `npm run dev` shows Navbar + Footer on empty page with smooth scroll working. All UI primitives importable. User story implementation can now begin.

---

## Phase 3: User Story 1 — Discover Services and Book a Strategy Call (Priority: P1) MVP

**Goal**: Visitor lands on homepage, scrolls through all 7 sections, clicks CTA, reaches Book Strategy Call page with Calendly embed

**Independent Test**: Navigate from homepage through to Book Strategy Call page. Verify hero, services snapshot, why auriv, process, case study preview, testimonials, final CTA all render. Verify booking page shows headline, qualification lists, and Calendly embed placeholder.

### Data for User Story 1

- [x] T025 [P] [US1] Create services data (4 services: Ecommerce, Social Media, Paid Ads, Branding) with name, slug, shortDescription, icon in data/services.ts per Service schema (full service page content added in US2)
- [x] T026 [P] [US1] Create case studies data (2-3 placeholder case studies with clientName, problem, strategy, results, featured flag) in data/case-studies.ts per CaseStudy schema
- [x] T027 [P] [US1] Create testimonials data (3-4 placeholder testimonials with clientName, role, company, quote) in data/testimonials.ts per Testimonial schema

### Section Components for Homepage

- [x] T028 [P] [US1] Create Hero section component — positioning headline, supporting paragraph, primary CTA (Book Strategy Call), secondary CTA (View Services), purple gradient highlight, subtle radial glow in components/sections/hero.tsx per contract HeroProps
- [x] T029 [P] [US1] Create ServiceCard component — icon (Lucide), title, description, hover lift animation, link to service page in components/sections/service-card.tsx per contract ServiceCardProps
- [x] T030 [P] [US1] Create CaseStudyCard component — cover image placeholder, title, client name, summary, hover effect, link in components/sections/case-study-card.tsx per contract CaseStudyCardProps
- [x] T031 [P] [US1] Create TestimonialCard component — quote, client name, role/company, avatar placeholder in components/sections/testimonial-card.tsx per contract TestimonialCardProps
- [x] T032 [US1] Create ServicesSnapshot section — SectionHeader + 4 ServiceCards in responsive grid (2x2 desktop, 1-col mobile), reads from data/services.ts in components/sections/services-snapshot.tsx
- [x] T033 [US1] Create WhyAuriv section — SectionHeader + 3-4 differentiator cards (AI-powered, structured grid layout) in components/sections/why-auriv.tsx
- [x] T034 [US1] Create ProcessSection — SectionHeader + 4-step visual process with Lucide icons (horizontal layout desktop, vertical stack mobile) in components/sections/process-section.tsx
- [x] T035 [US1] Create CaseStudyPreview section — SectionHeader + 2 featured CaseStudyCards (Problem→Solution→Result snapshot) + CTA link to /case-studies in components/sections/case-study-preview.tsx
- [x] T036 [US1] Create Testimonials section — SectionHeader + TestimonialCards in responsive grid in components/sections/testimonials.tsx

### Home Page Assembly

- [x] T037 [US1] Assemble Home page with all 7 sections in order (Hero, ServicesSnapshot, WhyAuriv, ProcessSection, CaseStudyPreview, Testimonials, CTABlock) with unique metadata in app/page.tsx

### Book Strategy Call Page

- [x] T038 [US1] Build Book Strategy Call page — headline, "Who This Is For" list, "Who This Is Not For" list, Calendly iframe embed with loading state and fallback message, CTA reinforcement, unique metadata in app/book-call/page.tsx

**Checkpoint**: Homepage fully functional with all 7 sections. Book Strategy Call page reachable via navbar and CTAs. Calendly embed placeholder visible. This is the MVP.

---

## Phase 4: User Story 2 — Explore Individual Services (Priority: P2)

**Goal**: Visitor navigates to Services Overview, clicks into any of 4 individual service pages, reads full service content (problem, solution, deliverables, process, results, FAQ), clicks CTA to book

**Independent Test**: Navigate to /services, click each service link, verify all 8 sections render on each service page with service-specific content. Verify CTA links to /book-call.

### Data Completion for US2

- [x] T039 [US2] Extend services data in data/services.ts with full content for all 4 services: headline, heroSubtext, problem (title, description, painPoints), solution (title, description, highlights), deliverables, process steps, results, faqs, metadata

### Service Page Section Components

- [x] T040 [P] [US2] Create ServiceHero section — service-specific headline, subtext, gradient accent in components/sections/service-hero.tsx
- [x] T041 [P] [US2] Create ProblemSection — problem title, description, pain points list with icons in components/sections/problem-section.tsx
- [x] T042 [P] [US2] Create SolutionSection — solution title, description, highlights list in components/sections/solution-section.tsx
- [x] T043 [P] [US2] Create Deliverables section — grid of deliverable cards (title + description) in components/sections/deliverables.tsx
- [x] T044 [P] [US2] Create ResultsSection — results title, outcome statements list in components/sections/results-section.tsx

### Service Pages

- [x] T045 [US2] Build Services Overview page — header, 4 service summaries with ServiceCards linking to dedicated pages, CTA to /book-call, unique metadata in app/services/page.tsx
- [x] T046 [US2] Build Ecommerce Store Setup service page — ServiceHero, ProblemSection, SolutionSection, Deliverables, ProcessSection, ResultsSection, FAQAccordion, CTABlock, reads from data/services.ts, unique metadata in app/services/ecommerce/page.tsx
- [x] T047 [P] [US2] Build Social Media Management service page — same structure as T046, reads from data/services.ts in app/services/social-media/page.tsx
- [x] T048 [P] [US2] Build Paid Ads service page — same structure as T046, reads from data/services.ts in app/services/paid-ads/page.tsx
- [x] T049 [P] [US2] Build Branding & Creative service page — same structure as T046, reads from data/services.ts in app/services/branding/page.tsx

**Checkpoint**: Services Overview + all 4 service pages working. Navbar dropdown navigates correctly. Each service page has unique content and metadata.

---

## Phase 5: User Story 3 — Review Case Studies for Social Proof (Priority: P3)

**Goal**: Visitor browses case studies grid, clicks into a detail page, reads full case study (client overview, problem, strategy, execution, results, visual proof), sees CTA

**Independent Test**: Navigate to /case-studies, verify grid of cards. Click a card, verify detail page with all sections. Verify CTA to /book-call.

- [x] T050 [US3] Build Case Studies grid page — intro header (SectionHeader), CaseStudyCard grid layout, unique metadata in app/case-studies/page.tsx
- [x] T051 [US3] Build Case Study detail dynamic route — client overview, problem, strategy, execution steps, results with metrics, visual proof placeholder, CTABlock, generateStaticParams for SSG, unique metadata per case study in app/case-studies/[slug]/page.tsx

**Checkpoint**: Case Studies grid and detail pages working. Homepage preview links to full case studies.

---

## Phase 6: User Story 4 — Learn About Auriv Media (Priority: P4)

**Goal**: Visitor reads About page with mission, founder philosophy, AI-driven approach, values, and CTA

**Independent Test**: Navigate to /about, verify all 5 sections render. Verify CTA links to /book-call.

- [x] T052 [US4] Build About page — Mission & Vision section, Founder Philosophy section, AI-Driven Approach section, Values section (grid), CTABlock, unique metadata in app/about/page.tsx

**Checkpoint**: About page complete with all sections and CTA.

---

## Phase 7: User Story 5 — Submit a Contact Inquiry (Priority: P5)

**Goal**: Visitor submits validated contact form or uses WhatsApp/email links

**Independent Test**: Fill form with valid data → success message. Fill with invalid data → inline errors. Verify WhatsApp link and email display.

- [x] T053 [US5] Build Contact page — React Hook Form with Zod validation schema (name, email, phone, message), inline error messages, success confirmation state, Web3Forms submission handler, email display, WhatsApp wa.me link, unique metadata in app/contact/page.tsx

**Checkpoint**: Contact form validates correctly, shows errors for invalid input, displays success on submission. WhatsApp and email links work.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Animation consistency, SEO completeness, performance optimization, accessibility

### Animation Polish

- [x] T054 [P] Audit and standardize all animation variants in lib/animations.ts — ensure consistent timing, easing, and delay patterns across all section components
- [x] T055 [P] Verify button hover glow and card hover lift effects work consistently across all components (Button, ServiceCard, CaseStudyCard, TestimonialCard)
- [x] T056 Add subtle gradient radial glow effects to Hero section and CTABlock sections where not yet applied

### SEO & Metadata

- [x] T057 Audit all 10+ page.tsx files to ensure each exports unique metadata with title, description, and openGraph tags per the metadata pattern in contracts/routes.md
- [x] T058 [P] Verify heading hierarchy across all pages — exactly one H1 per page, proper H2/H3 nesting
- [x] T059 [P] Add descriptive alt tags to all image placeholders across all components and pages

### Performance

- [x] T060 [P] Implement lazy loading for below-fold sections on the homepage using dynamic imports or Framer Motion viewport detection
- [x] T061 [P] Ensure all image placeholders use next/image with proper width, height, and placeholder="blur" attributes
- [x] T062 Run Lighthouse audit on all pages and fix any issues to achieve 90+ performance, accessibility, SEO scores

### Accessibility

- [x] T063 Verify keyboard navigation works for Navbar (dropdown, mobile menu), FAQAccordion, all buttons and links
- [x] T064 [P] Add ARIA labels to interactive elements: mobile menu toggle, services dropdown, FAQ accordion items, form inputs

### Deployment Preparation

- [x] T065 [P] Create .env.local.example with all required environment variables documented
- [x] T066 Verify production build succeeds without errors or warnings via `npm run build`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US1 Home + Booking (Phase 3)**: Depends on Phase 2 — can start immediately after
- **US2 Services (Phase 4)**: Depends on Phase 2 — can run in parallel with US1 (but US1 is MVP priority)
- **US3 Case Studies (Phase 5)**: Depends on Phase 2 + T026 (case study data from US1)
- **US4 About (Phase 6)**: Depends on Phase 2 — independent of other stories
- **US5 Contact (Phase 7)**: Depends on Phase 2 — independent of other stories
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: After Phase 2 — no dependencies on other stories. **This is the MVP.**
- **US2 (P2)**: After Phase 2 — extends data/services.ts created in US1 T025
- **US3 (P3)**: After Phase 2 — uses data/case-studies.ts created in US1 T026 and CaseStudyCard from US1 T030
- **US4 (P4)**: After Phase 2 — fully independent
- **US5 (P5)**: After Phase 2 — fully independent

### Within Each User Story

- Data files before section components
- Section components before page assembly
- Shared components (cards) before sections that use them
- Pages after all their dependencies

### Parallel Opportunities

Phase 1:
```
T003, T004, T007, T008 can run in parallel (after T001-T002)
```

Phase 2:
```
T010, T011, T012, T013, T014 can run in parallel
T019, T020, T021 can run in parallel
T015, T016 → T017, T018 (wrappers before section components)
T022, T023 → T024 (navbar/footer before layout)
```

Phase 3 (US1):
```
T025, T026, T027 can run in parallel (data files)
T028, T029, T030, T031 can run in parallel (card/section components)
T032-T036 sequentially (depend on cards)
T037 after all sections
T038 independent (parallel with homepage work)
```

Phase 4 (US2):
```
T040, T041, T042, T043, T044 can run in parallel (section components)
T047, T048, T049 can run in parallel (after T046 pattern established)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 (Home + Book Call)
4. **STOP and VALIDATE**: Test homepage flow and booking page independently
5. Deploy/demo if ready — this is a functional MVP

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1: Home + Booking → Test → Deploy (MVP!)
3. US2: Services pages → Test → Deploy
4. US3: Case Studies → Test → Deploy
5. US4: About → Test → Deploy
6. US5: Contact → Test → Deploy
7. Polish → Final QA → Production deploy

### Single Developer Strategy

Work in priority order (P1 → P2 → P3 → P4 → P5):
1. Complete Setup + Foundational together
2. Build US1 fully (MVP)
3. Build US2 (services pages extend MVP)
4. Build US3 (case studies add social proof)
5. Build US4 + US5 in sequence (about + contact)
6. Polish phase last

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All component contracts defined in contracts/routes.md
- All entity schemas defined in data-model.md
- Total tasks: 66

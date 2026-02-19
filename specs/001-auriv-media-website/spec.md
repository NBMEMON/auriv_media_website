# Feature Specification: Auriv Media Website

**Feature Branch**: `001-auriv-media-website`
**Created**: 2026-02-17
**Status**: Draft
**Input**: User description: "Build a premium, modern, high-converting marketing agency website for Auriv Media targeting the Pakistani market."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover Services and Book a Strategy Call (Priority: P1)

A potential client lands on the Auriv Media homepage. They see a bold, authoritative hero section with a clear positioning headline. They scroll through the services snapshot, understand Auriv's differentiators, and click "Book Strategy Call." They land on a dedicated booking page with a clear form/embed and submit their request.

**Why this priority**: This is the primary conversion funnel. Without a working homepage-to-booking flow, the site has no business value. This is the MVP.

**Independent Test**: Can be fully tested by navigating from the homepage through to the Book Strategy Call page and verifying that the booking flow is accessible and functional.

**Acceptance Scenarios**:

1. **Given** a visitor loads the homepage, **When** the page renders, **Then** they see a hero section with a positioning headline, supporting paragraph, primary CTA ("Book Strategy Call"), and secondary CTA ("View Services").
2. **Given** a visitor is on the homepage, **When** they scroll down, **Then** they see services snapshot cards, "Why Auriv" differentiators, a 4-step process section, case study previews, testimonials, and a final CTA section — each section animating in smoothly.
3. **Given** a visitor clicks "Book Strategy Call" from any page, **When** the booking page loads, **Then** they see a headline, "Who This Is For," "Who This Is Not For," and a Calendly embed placeholder.
4. **Given** a visitor is on any page, **When** they look at the navigation, **Then** they see a sticky navbar with logo, services dropdown, Case Studies, About, Contact, and a gradient "Book Call" button.

---

### User Story 2 - Explore Individual Services (Priority: P2)

A potential client wants to understand a specific service (e.g., Ecommerce Store Setup). They navigate from the Services Overview page or navbar dropdown to a dedicated service page. They read the problem, solution, deliverables, process, results, and FAQ. They click the CTA to book a strategy call.

**Why this priority**: Service pages are the primary trust-building and education mechanism. Each service page independently drives conversions by addressing client pain points.

**Independent Test**: Can be fully tested by navigating to any individual service page and verifying all sections render correctly with service-specific content and a working CTA.

**Acceptance Scenarios**:

1. **Given** a visitor is on the Services Overview page, **When** they click a specific service, **Then** they are taken to that service's dedicated page with a service-specific hero, problem section, solution section, deliverables breakdown, process, results/outcomes, FAQ, and CTA.
2. **Given** a visitor is on any service page, **When** they click the CTA, **Then** they are navigated to the Book Strategy Call page.
3. **Given** a visitor uses the navbar services dropdown, **When** they select a service, **Then** they land on the correct service page: Ecommerce Store Setup, Social Media Management, Paid Ads, or Branding & Creative.

---

### User Story 3 - Review Case Studies for Social Proof (Priority: P3)

A potential client wants validation before reaching out. They visit the Case Studies page, browse a grid of case study cards, and click into a detailed case study showing client overview, problem, strategy, execution, and results.

**Why this priority**: Case studies provide critical social proof and trust. They move prospects from interest to action. However, the site can function as an MVP without them.

**Independent Test**: Can be fully tested by navigating to the Case Studies page, viewing the card grid, and clicking into a detailed case study to verify all sections render.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the Case Studies page, **When** the page loads, **Then** they see an intro header and a grid of case study cards.
2. **Given** a visitor clicks a case study card, **When** the detail view loads, **Then** they see client overview, problem, strategy, execution, results, and visual proof placeholder.
3. **Given** a visitor finishes reading a case study, **When** they look for next steps, **Then** they see a CTA directing them to book a strategy call.

---

### User Story 4 - Learn About Auriv Media (Priority: P4)

A potential client wants to understand who Auriv Media is before engaging. They visit the About page and read the mission, founder philosophy, AI-driven approach, and values.

**Why this priority**: About page builds credibility and humanizes the brand. Important but not blocking for conversions.

**Independent Test**: Can be tested by loading the About page and verifying all sections (Mission & Vision, Founder Philosophy, AI-Driven Approach, Values, CTA) render correctly.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the About page, **When** the page loads, **Then** they see Mission & Vision, Founder Philosophy, AI-Driven Approach, Values, and a CTA section.
2. **Given** a visitor reads the About page, **When** they reach the bottom, **Then** they see a CTA to book a strategy call.

---

### User Story 5 - Submit a Contact Inquiry (Priority: P5)

A potential client prefers to send a message rather than book a call. They visit the Contact page, fill out a validated form, and receive confirmation. Alternatively, they click a WhatsApp link or email directly.

**Why this priority**: Secondary conversion path. Some prospects prefer low-commitment contact before a call.

**Independent Test**: Can be tested by submitting the contact form with valid and invalid data and verifying validation messages and submission confirmation.

**Acceptance Scenarios**:

1. **Given** a visitor is on the Contact page, **When** they fill out all required fields and submit, **Then** the form validates successfully and shows a confirmation message.
2. **Given** a visitor submits the form with missing or invalid fields, **When** validation runs, **Then** clear error messages appear next to the invalid fields.
3. **Given** a visitor is on the Contact page, **When** they look for alternative contact methods, **Then** they see an email address and a WhatsApp link.

---

### Edge Cases

- What happens when a visitor accesses a page on a slow mobile connection? Animations MUST degrade gracefully and content MUST be readable before animations complete.
- What happens when a visitor uses a screen reader? All interactive elements MUST be keyboard-accessible and properly labeled.
- What happens when the Calendly embed fails to load? A fallback message with direct contact information MUST be displayed.
- What happens when a visitor resizes their browser? All layouts MUST be fully responsive across mobile (320px), tablet (768px), and desktop (1280px+).
- What happens when form submission fails (network error)? A clear error message MUST appear with retry guidance.

## Requirements *(mandatory)*

### Functional Requirements

**Navigation & Layout**
- **FR-001**: Site MUST display a sticky navbar with logo, services dropdown, Case Studies, About, Contact, and a gradient "Book Call" button.
- **FR-002**: Navbar MUST show a light shadow on scroll.
- **FR-003**: Site MUST include a consistent footer across all pages.
- **FR-004**: All pages MUST use a max-width container (1200-1280px) with an 8px spacing system.

**Home Page**
- **FR-005**: Home page MUST display 7 sections in order: Hero, Services Snapshot, Why Auriv, Process, Case Study Preview, Testimonials, Final CTA.
- **FR-006**: Hero section MUST contain a positioning headline, supporting paragraph, primary CTA (Book Strategy Call), and secondary CTA (View Services).
- **FR-007**: Services Snapshot MUST display 4 service cards with hover elevation and links to individual service pages.
- **FR-008**: Process section MUST show a 4-step visual process (horizontal on desktop, vertical stack on mobile).
- **FR-009**: Case Study Preview MUST show 2 featured case studies with Problem, Solution, Result snapshots.
- **FR-010**: Testimonials MUST display in a minimal card layout with clean spacing.

**Services**
- **FR-011**: Services Overview page MUST list all 4 services with summaries and links to dedicated pages.
- **FR-012**: Each individual service page MUST contain: Hero, Problem, Solution, Deliverables Breakdown, Process, Results/Outcomes, FAQ, and CTA.
- **FR-013**: Service pages MUST exist for: Ecommerce Store Setup, Social Media Management, Paid Ads, Branding & Creative.

**Case Studies**
- **FR-014**: Case Studies page MUST display case study cards in a grid layout.
- **FR-015**: Each case study MUST include: client overview, problem, strategy, execution, results, and visual proof placeholder.
- **FR-016**: Case study data structure MUST be CMS-ready (content separated from presentation).

**About**
- **FR-017**: About page MUST contain: Mission & Vision, Founder Philosophy, AI-Driven Approach, Values, and CTA sections.

**Book Strategy Call**
- **FR-018**: Booking page MUST display: headline, "Who This Is For," "Who This Is Not For," Calendly embed placeholder, and CTA reinforcement.
- **FR-019**: Booking page MUST show a fallback message if the embed fails to load.

**Contact**
- **FR-020**: Contact page MUST include a validated form with name, email, phone, and message fields.
- **FR-021**: Form validation MUST show inline error messages for invalid inputs.
- **FR-022**: Contact page MUST display an email address and WhatsApp link.

**Design System**
- **FR-023**: Site MUST use a white-dominant layout (80% white space) with purple gradient (#5B21B6 to #9333EA) as accent.
- **FR-024**: Reusable components MUST be built for: Button (Primary, Secondary, Ghost), Section Wrapper, Container, Service Card, Case Study Card, Testimonial Card, FAQ Accordion, Input Field, Navbar, Footer.
- **FR-025**: All section transitions MUST use consistent fade-in with upward motion animations.
- **FR-026**: Button hover states MUST include glow effects; card hover states MUST include lift effects.

**SEO & Performance**
- **FR-027**: Every page MUST have unique metadata (title, description, Open Graph tags).
- **FR-028**: Each page MUST have exactly one H1 heading with a proper heading hierarchy.
- **FR-029**: All images MUST have descriptive alt tags.
- **FR-030**: Site MUST support smooth scrolling across all pages.

**Scalability**
- **FR-031**: Content structure MUST NOT be hardcoded — all page content MUST be organized in a way that allows future CMS integration without structural changes.
- **FR-032**: The folder and component architecture MUST allow adding a blog section, AI chatbot widget, and client dashboard without restructuring existing code.

### Key Entities

- **Service**: Represents an Auriv Media service offering. Attributes: name, slug, headline, problem description, solution description, deliverables list, process steps, results, FAQs.
- **Case Study**: Represents a client success story. Attributes: client name, client overview, problem, strategy, execution steps, results metrics, visual proof assets.
- **Testimonial**: Represents a client review. Attributes: client name, role/company, quote, avatar placeholder.
- **Contact Submission**: Represents a form inquiry. Attributes: name, email, phone, message, submission timestamp.

### Assumptions

- Calendly is the booking tool; integration is via embed (no backend required for MVP).
- WhatsApp contact uses a `wa.me` direct link with a pre-filled message.
- Case studies will use static data initially, structured for future CMS migration.
- No user authentication is needed; the site is fully public.
- Form submissions will use a client-side handler initially (e.g., email service or serverless function); specific backend is deferred.
- Images will use placeholder assets during initial build.
- Blog (Phase 2) is out of scope for this specification but folder structure MUST accommodate it.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can navigate from the homepage to the Book Strategy Call page in 2 clicks or fewer.
- **SC-002**: All 10 pages load and render fully within 3 seconds on a standard broadband connection.
- **SC-003**: Site achieves a Lighthouse performance score of 90+ on all pages.
- **SC-004**: 100% of pages include a visible, above-the-fold or contextually-placed CTA linking to the booking page.
- **SC-005**: Contact form rejects invalid submissions (empty required fields, malformed email) and displays clear inline error messages in under 1 second.
- **SC-006**: All pages render correctly and are fully usable across mobile (320px), tablet (768px), and desktop (1280px+) viewports.
- **SC-007**: Site passes WCAG 2.1 AA accessibility checks for keyboard navigation and screen reader compatibility.
- **SC-008**: Zero visual regression when adding a new service page or case study using the existing component library.

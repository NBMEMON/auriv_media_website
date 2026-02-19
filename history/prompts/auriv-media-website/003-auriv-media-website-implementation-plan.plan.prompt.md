---
id: 003
title: Auriv Media Website Implementation Plan
stage: plan
date: 2026-02-17
surface: agent
model: claude-opus-4-6
feature: auriv-media-website
branch: 001-auriv-media-website
user: architect
command: /sp.plan
labels: ["plan", "architecture", "website", "auriv-media"]
links:
  spec: specs/001-auriv-media-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-auriv-media-website/plan.md
  - specs/001-auriv-media-website/research.md
  - specs/001-auriv-media-website/data-model.md
  - specs/001-auriv-media-website/quickstart.md
  - specs/001-auriv-media-website/contracts/routes.md
tests:
  - N/A
---

## Prompt

/sp.plan — Auriv Media Website: User provided a detailed 15-section development plan covering project initialization, design system creation, core layout, reusable components, home page, services pages, case studies, conversion pages, animation polish, SEO & performance optimization, and deployment. 11 phases (0-10) with deliverables per phase. Quality control checklist and timeline estimate (7-10 days) included.

## Response snapshot

Created 5 planning artifacts at `specs/001-auriv-media-website/`:
- **plan.md**: Full implementation plan with 11 phases (0-10), technical context (Next.js 14 + TS + Tailwind + Framer Motion), constitution check (all 8 gates PASS), and detailed source code structure with `app/`, `components/` (ui/layout/sections), `data/`, `lib/`, `constants/` directories.
- **research.md**: 7 research decisions resolved — font selection (Plus Jakarta Sans), Tailwind strategy, Lenis smooth scroll, form handling (Web3Forms for MVP), Calendly embed approach, CMS-ready data layer (static TS files), image optimization (next/image).
- **data-model.md**: 6 entities defined — Service (full page content model), CaseStudy (with metrics), Testimonial, ContactSubmission (Zod validation), NavigationItem, SiteConfig (singleton). All typed with field-level schema.
- **contracts/routes.md**: 11 page routes mapped, TypeScript interfaces for all components (Button, Input, FAQAccordion, Container, SectionWrapper, Hero, ServiceCard, CaseStudyCard, TestimonialCard, SectionHeader, CTABlock), Zod contact form schema, metadata pattern.
- **quickstart.md**: Setup instructions, project structure overview, content addition guides, environment variables, deployment steps.

## Outcome

- ✅ Impact: Complete architecture plan with all research resolved, data model defined, component contracts specified
- 🧪 Tests: N/A (planning phase)
- 📁 Files: 5 artifacts created (plan.md, research.md, data-model.md, quickstart.md, contracts/routes.md)
- 🔁 Next prompts: /sp.tasks to generate implementation task list
- 🧠 Reflection: User's detailed phase breakdown mapped cleanly to the plan template structure; all constitution gates passed without violations

## Evaluation notes (flywheel)

- Failure modes observed: setup-plan.ps1 detected wrong feature directory (1-premium-todo-app default); update-agent-context.ps1 failed for same reason. Both non-blocking — artifacts created manually.
- Graders run and results (PASS/FAIL): Constitution Check — 8/8 principles PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Fix PowerShell scripts to detect branch-based feature directory

---
id: 004
title: Auriv Media Website Task Generation
stage: tasks
date: 2026-02-17
surface: agent
model: claude-opus-4-6
feature: auriv-media-website
branch: 001-auriv-media-website
user: architect
command: /sp.tasks
labels: ["tasks", "implementation", "website", "auriv-media"]
links:
  spec: specs/001-auriv-media-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-auriv-media-website/tasks.md
tests:
  - N/A
---

## Prompt

/sp.tasks — Generate implementation task list for Auriv Media Website based on plan.md, spec.md, data-model.md, contracts/routes.md, and research.md.

## Response snapshot

Generated `specs/001-auriv-media-website/tasks.md` with 66 tasks across 8 phases:
- **Phase 1 (Setup)**: 8 tasks — project init, dependencies, folder structure, Tailwind config, fonts, env
- **Phase 2 (Foundational)**: 16 tasks — design tokens, animation variants, UI primitives (Button, Input, FAQAccordion, Badge), layout components (Container, SectionWrapper, SectionHeader, CTABlock), data layer (types, site-config, navigation), site layout (Navbar, Footer, root layout)
- **Phase 3 (US1 - MVP)**: 14 tasks — homepage data (services, case studies, testimonials), section components (Hero, ServiceCard, CaseStudyCard, TestimonialCard, ServicesSnapshot, WhyAuriv, ProcessSection, CaseStudyPreview, Testimonials), home page assembly, Book Strategy Call page
- **Phase 4 (US2)**: 11 tasks — full service data, service section components (ServiceHero, ProblemSection, SolutionSection, Deliverables, ResultsSection), Services Overview + 4 individual service pages
- **Phase 5 (US3)**: 2 tasks — Case Studies grid + detail dynamic route
- **Phase 6 (US4)**: 1 task — About page
- **Phase 7 (US5)**: 1 task — Contact page with form validation
- **Phase 8 (Polish)**: 13 tasks — animation audit, SEO metadata, heading hierarchy, alt tags, lazy loading, Lighthouse optimization, accessibility, deployment prep

MVP scope: Phase 1 + 2 + 3 (38 tasks). Parallel opportunities identified in every phase.

## Outcome

- ✅ Impact: 66 executable tasks with exact file paths, organized by user story
- 🧪 Tests: N/A (task generation phase)
- 📁 Files: tasks.md created
- 🔁 Next prompts: /sp.implement to begin building, or manual execution phase-by-phase
- 🧠 Reflection: User stories mapped cleanly to phases; all components traced back to contracts and data model

## Evaluation notes (flywheel)

- Failure modes observed: check-prerequisites.ps1 failed (wrong default directory). Non-blocking.
- Graders run and results (PASS/FAIL): Format validation PASS — all 66 tasks follow checkbox + ID + [P]/[Story] + file path format
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A

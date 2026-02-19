---
id: 002
title: Auriv Media Website Spec Creation
stage: spec
date: 2026-02-17
surface: agent
model: claude-opus-4-6
feature: auriv-media-website
branch: 001-auriv-media-website
user: architect
command: /sp.specify
labels: ["spec", "website", "agency", "auriv-media"]
links:
  spec: specs/001-auriv-media-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-auriv-media-website/spec.md
  - specs/001-auriv-media-website/checklists/requirements.md
tests:
  - N/A
---

## Prompt

/sp.specify — Auriv Media Website: Build a premium, modern, high-converting marketing agency website for Auriv Media targeting the Pakistani market. 10 pages (Phase 1), detailed page-level breakdown including Home (7 sections), Services Overview, 4 individual service pages, Case Studies, About, Book Strategy Call, Contact. Design system with 8px spacing, reusable components, purple gradient accent on white-dominant layout. Animation system using Framer Motion. Modular folder structure. SEO, performance (Lighthouse 90+), and scalability requirements.

## Response snapshot

Created feature branch `001-auriv-media-website` and wrote comprehensive spec at `specs/001-auriv-media-website/spec.md`. Spec contains 5 prioritized user stories (P1: Homepage-to-booking flow, P2: Service pages, P3: Case studies, P4: About page, P5: Contact form), 32 functional requirements, 4 key entities (Service, Case Study, Testimonial, Contact Submission), 8 measurable success criteria, and 5 edge cases. All requirements checklist items pass — zero NEEDS CLARIFICATION markers. Assumptions documented for Calendly embed, WhatsApp links, static case study data, no auth, and placeholder images.

## Outcome

- ✅ Impact: Full feature specification created with 5 user stories, 32 requirements, 8 success criteria
- 🧪 Tests: N/A (specification phase)
- 📁 Files: spec.md, checklists/requirements.md created
- 🔁 Next prompts: /sp.clarify (optional) or /sp.plan to begin architecture planning
- 🧠 Reflection: User provided exceptionally detailed input covering all 10 pages with section-level breakdown; mapped cleanly to user stories without needing clarifications

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell script had a positional parameter error but branch and directory were created successfully
- Graders run and results (PASS/FAIL): Requirements checklist — all 16 items PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A

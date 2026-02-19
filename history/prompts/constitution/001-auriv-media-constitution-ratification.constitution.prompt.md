---
id: 001
title: Auriv Media Constitution Ratification
stage: constitution
date: 2026-02-17
surface: agent
model: claude-opus-4-6
feature: none
branch: master
user: architect
command: /sp.constitution
labels: ["constitution", "project-setup", "governance"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - N/A
---

## Prompt

# sp.constitution — Auriv Media

## 1. Project Identity

Auriv Media is a premium, AI-powered creative marketing agency focused on the Pakistani market.

This website is not a template marketing site.
It is a high-end digital experience designed to:

• Establish authority
• Convert high-quality leads
• Showcase structured case studies
• Position Auriv as modern, bold, and growth-focused
• Feel like a funded startup-level brand

The site must feel intentional, refined, and strategic.

---

## 2. Positioning

Auriv Media is positioned as:

"An AI-powered creative growth partner for ecommerce and modern businesses in Pakistan."

Not a freelancer.
Not a basic agency.
Not a WordPress-only service provider.

Tone:
• Confident
• Strategic
• Direct
• Bold but professional
• No hype language
• No generic marketing clichés

---

## 3. Design Philosophy

The design must follow these principles:

1. White-dominant layout (80% white space)
2. Purple gradient as accent (20%)
3. Clean but bold sections
4. Strong typography hierarchy
5. Clear spacing system
6. Visual rhythm through section separation
7. Modern creative agency feel
8. No clutter
9. No stock-template look
10. Every section must feel intentional

This must look custom-built.

---

## 4. Color System

Base:
• Background: White (#FFFFFF)
• Primary text: Dark charcoal (#111827)
• Secondary text: #4B5563

Primary Gradient:
• #5B21B6 → #9333EA

Usage Rules:
• Gradient only for buttons, highlights, accents
• Never overwhelm layout with gradient
• Use subtle radial glow effects where appropriate
• Maintain visual balance

---

## 5. Typography System

Primary Font:
• Modern geometric sans-serif
• Clean, strong, readable

Hierarchy:
• H1: Bold, large, strong impact
• H2: Semi-bold
• Body: Regular, comfortable spacing
• Tight control over line height
• No decorative fonts

Typography must feel modern, premium, and confident.

---

## 6. Animation Principles (Medium Level)

Animation must feel:
• Smooth
• Professional
• Subtle but noticeable
• Never distracting

Allowed:
• Section fade-in + slight upward motion
• Button hover glow
• Soft scale transitions
• Smooth scroll
• Gradient hover transitions

Not allowed:
• Over-the-top parallax
• Over-rotations
• Heavy 3D effects
• Excessive motion

Motion should enhance clarity, not distract.

---

## 7. Technical Architecture

Framework:
• Next.js 14 (App Router)
• TypeScript
• Component-based architecture

Libraries Allowed:
• Framer Motion (for motion)
• Radix UI
• Shadcn UI
• Lucide Icons
• React Hook Form
• Zod
• Lenis (smooth scroll)

Architecture Rules:
• Reusable components
• Proper folder structure
• Modular design
• SEO structured metadata
• Clean code organization
• Performance optimized

No messy code.
No duplicated components.
No inline chaos.

---

## 8. Page Structure

Total Pages: 10–12

Core Pages:

1. Home
2. Services Overview
3. Ecommerce Store Setup
4. Social Media Management
5. Paid Ads
6. Branding & Creative
7. Case Studies
8. About
9. Book Strategy Call
10. Contact
11. Blog (Phase 2)

Each service must have its own page.

---

## 9. Conversion Philosophy

Every page must:

• Have a clear CTA
• Guide user to book strategy call
• Build trust through structure
• Avoid fluff
• Avoid fake metrics
• Be conversion-focused

This is a sales machine, not a brochure.

---

## 10. Content Standards

Content must be:

• Clear
• Strategic
• Outcome-driven
• Structured
• Free of generic filler text
• Professional English suitable for Pakistan market

No buzzword stuffing.
No AI-sounding fluff.

---

## 11. Performance Requirements

• Fast loading
• Optimized images
• Lazy-loaded animations
• Lighthouse score target 90+
• Clean accessibility structure

Premium feel must not reduce performance.

---

## 12. Future Scalability

The system must allow:

• Blog expansion
• CMS integration
• Client dashboard
• AI chatbot integration
• Lead magnet funnels
• Automation tools

The structure must be scalable from day one.

---

## 13. Brand Feel

Auriv Media must feel:

• Modern
• Bold
• Confident
• Strategic
• AI-forward
• Premium
• Local-market dominant

If it feels like a Fiverr agency, it fails.
If it feels like a startup-backed agency, it succeeds.

End of constitution.

## Response snapshot

Created Auriv Media Constitution v1.0.0 at `.specify/memory/constitution.md`. Mapped user's 13-section input into 8 core principles: Premium Design Language, Conversion-First Architecture, Performance Excellence, Content Integrity, Component-Based Engineering, Motion with Purpose, Brand Authority, and Scalable by Design. Added Technical Architecture & Constraints section, Page Structure & Conversion Flow table, and Governance rules with semantic versioning policy. All dependent templates (plan, spec, tasks) verified — no updates needed. Constitution ratified 2026-02-17.

## Outcome

- ✅ Impact: Project constitution established — all future specs, plans, and tasks governed by 8 principles
- 🧪 Tests: N/A (governance document)
- 📁 Files: .specify/memory/constitution.md (created)
- 🔁 Next prompts: /sp.specify for first feature, or /sp.plan to begin implementation planning
- 🧠 Reflection: User provided comprehensive 13-section input; consolidated into 8 testable principles with clear MUST/MUST NOT language for enforcement

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Manual validation PASS — no unresolved placeholders, version matches report, dates ISO format
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A

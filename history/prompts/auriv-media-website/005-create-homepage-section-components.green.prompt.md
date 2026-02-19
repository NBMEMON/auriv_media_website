---
id: 005
title: Create Homepage Section Components
stage: green
date: 2026-02-17
surface: agent
model: claude-opus-4-6
feature: auriv-media-website
branch: 001-auriv-media-website
user: developer
command: create section components
labels: ["components", "sections", "homepage", "framer-motion"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - components/sections/service-card.tsx
  - components/sections/case-study-card.tsx
  - components/sections/testimonial-card.tsx
  - components/sections/hero.tsx
  - components/sections/services-snapshot.tsx
  - components/sections/why-auriv.tsx
  - components/sections/process-section.tsx
  - components/sections/case-study-preview.tsx
  - components/sections/testimonials.tsx
  - data/services.ts
  - data/case-studies.ts
  - data/testimonials.ts
tests:
  - none
---

## Prompt

Create the following section components for the Auriv Media homepage in E:\Auriv Media Website\components\sections\. Use the Write tool for each file. All components are 'use client' and use Framer Motion for animations.

Import patterns:
- `import { cn } from '@/lib/utils'`
- `import { motion } from 'framer-motion'`
- `import { fadeInUp, staggerContainer, hoverLift, viewportConfig } from '@/lib/animations'`
- `import { Container } from '@/components/layout/container'`
- `import { SectionWrapper } from '@/components/layout/section-wrapper'`
- `import { SectionHeader } from '@/components/sections/section-header'`
- `import { Button } from '@/components/ui/button'`
- Lucide icons from 'lucide-react'

Color system: background #FFFFFF, text #111827, secondary #4B5563, gradient #5B21B6 to #9333EA. Use Tailwind classes. 80% white space, 20% purple accent.

Create these files:

1. components/sections/service-card.tsx - ServiceCard component with props: { name, icon, description, href }. Card with Lucide icon mapping, title, description, link. Hover lift effect.
2. components/sections/case-study-card.tsx - CaseStudyCard with image placeholder, title, client name, summary. Hover lift. Link wrapper.
3. components/sections/testimonial-card.tsx - TestimonialCard with quote mark icon, quote text, name/role/company.
4. components/sections/hero.tsx - Full hero section with H1, subtext, two CTA buttons, purple radial glow.
5. components/sections/services-snapshot.tsx - SectionHeader "What We Do", 4 ServiceCards in responsive grid.
6. components/sections/why-auriv.tsx - 3-4 differentiator items with icons. SectionHeader "Why Auriv Media".
7. components/sections/process-section.tsx - 4-step process with connecting line. SectionHeader "Our Process".
8. components/sections/case-study-preview.tsx - Featured case studies. SectionHeader "Results That Speak".
9. components/sections/testimonials.tsx - TestimonialCards in responsive grid. SectionHeader "What Our Clients Say".

## Response snapshot

Created all 9 section components and 3 supporting data files (services.ts, case-studies.ts, testimonials.ts). All components follow the established patterns using 'use client', Framer Motion animations (fadeInUp, staggerContainer, hoverLift, viewportConfig), Container/SectionWrapper/SectionHeader layout components, and the purple gradient accent color system. ServiceCard uses a static icon mapping for ShoppingCart, Share2, Target, Palette. ProcessSection includes connecting lines between steps (horizontal on desktop, vertical on mobile).

## Outcome

- Impact: 12 new files created implementing all homepage section components and data
- Tests: none
- Files: 9 section components + 3 data files created
- Next prompts: Wire up homepage page.tsx with all sections, add Tailwind config for custom classes if needed
- Reflection: Data files were needed as dependencies for the section components that import from @/data/*

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A

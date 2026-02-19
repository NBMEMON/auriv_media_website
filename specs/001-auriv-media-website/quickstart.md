# Quickstart: Auriv Media Website

**Branch**: `001-auriv-media-website` | **Date**: 2026-02-17

## Prerequisites

- Node.js 20 LTS
- npm or pnpm

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local
# Fill in: NEXT_PUBLIC_CALENDLY_URL, NEXT_PUBLIC_WEB3FORMS_KEY

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/                    → Next.js App Router pages
components/ui/          → Atomic UI components (Button, Input, Accordion)
components/layout/      → Structural (Navbar, Footer, Container, SectionWrapper)
components/sections/    → Page sections (Hero, ServicesSnapshot, etc.)
data/                   → Static data files (services, case studies, testimonials)
lib/                    → Utilities (animations, fonts, helpers)
constants/              → Design tokens (colors, spacing)
```

## Key Commands

```bash
npm run dev        # Start dev server (port 3000)
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
```

## Adding Content

### Add a new service page

1. Add service data to `data/services.ts` following the `Service` type
2. Create `app/services/[new-slug]/page.tsx` (copy existing service page pattern)
3. Add nav entry to `data/navigation.ts`
4. Add metadata export in the new page

### Add a new case study

1. Add case study data to `data/case-studies.ts` following the `CaseStudy` type
2. The dynamic route `app/case-studies/[slug]/page.tsx` handles rendering automatically
3. Set `featured: true` to show on homepage preview

### Add a testimonial

1. Add entry to `data/testimonials.ts` following the `Testimonial` type
2. It appears on the homepage automatically

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_CALENDLY_URL` | Yes | Calendly booking page URL |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Yes | Web3Forms access key for contact form |
| `NEXT_PUBLIC_SITE_URL` | No | Production URL (for OG tags) |

## Deployment

Deploy to Vercel:

```bash
# Via Vercel CLI
npx vercel

# Or connect GitHub repo to Vercel dashboard
```

Set environment variables in Vercel project settings.

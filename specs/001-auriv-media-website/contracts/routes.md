# Page Routes & Component Contracts

**Branch**: `001-auriv-media-website` | **Date**: 2026-02-17

## Page Routes

| Route | Page | Type | Data Source |
|-------|------|------|-------------|
| `/` | Home | Static | services, case-studies, testimonials |
| `/services` | Services Overview | Static | services |
| `/services/ecommerce` | Ecommerce Store Setup | Static | services[0] |
| `/services/social-media` | Social Media Management | Static | services[1] |
| `/services/paid-ads` | Paid Ads | Static | services[2] |
| `/services/branding` | Branding & Creative | Static | services[3] |
| `/case-studies` | Case Studies Grid | Static | case-studies |
| `/case-studies/[slug]` | Case Study Detail | Dynamic (SSG) | case-studies[slug] |
| `/about` | About | Static | — |
| `/book-call` | Book Strategy Call | Static | site-config |
| `/contact` | Contact | Static + Client | site-config |

## Component Contracts

### UI Components

#### Button
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string          // renders as Link if provided
  onClick?: () => void
  children: React.ReactNode
  className?: string
  disabled?: boolean
}
```

#### Input
```typescript
interface InputProps {
  label: string
  name: string
  type?: 'text' | 'email' | 'tel' | 'textarea'
  placeholder?: string
  error?: string
  register: UseFormRegister<any>  // React Hook Form
}
```

#### FAQAccordion
```typescript
interface FAQAccordionProps {
  items: Array<{
    question: string
    answer: string
  }>
}
```

### Layout Components

#### Container
```typescript
interface ContainerProps {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'main'
}
// max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8
```

#### SectionWrapper
```typescript
interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
  id?: string
  animate?: boolean  // default true, fade-in + translateY
}
// py-16 md:py-24 with Framer Motion viewport animation
```

#### Navbar
```typescript
// No props — reads from data/navigation.ts
// Outputs: sticky header, scroll shadow, services dropdown, mobile menu
```

#### Footer
```typescript
// No props — reads from data/navigation.ts + data/site-config.ts
// Outputs: nav links, contact info, social icons
```

### Section Components

#### Hero (Homepage)
```typescript
interface HeroProps {
  headline: string
  subtext: string
  primaryCTA: { label: string; href: string }
  secondaryCTA: { label: string; href: string }
}
```

#### ServiceCard
```typescript
interface ServiceCardProps {
  name: string
  icon: string        // Lucide icon name
  description: string
  href: string
}
```

#### CaseStudyCard
```typescript
interface CaseStudyCardProps {
  title: string
  clientName: string
  summary: string
  coverImage: string
  href: string
}
```

#### TestimonialCard
```typescript
interface TestimonialCardProps {
  quote: string
  clientName: string
  role: string
  company: string
  avatar?: string
}
```

#### SectionHeader
```typescript
interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}
```

#### CTABlock
```typescript
interface CTABlockProps {
  headline: string
  subtitle?: string
  buttonLabel: string
  buttonHref: string
}
```

## Contact Form Schema (Zod)

```typescript
const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})
```

## Metadata Pattern

Each `page.tsx` exports:
```typescript
export const metadata: Metadata = {
  title: 'Page Title | Auriv Media',
  description: 'Page-specific description',
  openGraph: {
    title: 'Page Title | Auriv Media',
    description: 'Page-specific description',
    url: 'https://aurivmedia.com/page-path',
    siteName: 'Auriv Media',
    type: 'website',
  },
}
```

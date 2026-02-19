import type { Metadata } from 'next'
import { Hero } from '@/components/sections/hero'

export const metadata: Metadata = {
  title: 'Auriv Media | AI-Powered Growth for Modern Businesses in Pakistan',
  description: 'We combine strategic thinking with creative execution to help ecommerce and modern brands in Pakistan grow. No templates. No guesswork. Just results.',
  openGraph: {
    title: 'Auriv Media | AI-Powered Growth for Modern Businesses in Pakistan',
    description: 'We combine strategic thinking with creative execution to help ecommerce and modern brands in Pakistan grow.',
  },
}
import { ServicesSnapshot } from '@/components/sections/services-snapshot'
import { WhyAuriv } from '@/components/sections/why-auriv'
import { ProcessSection } from '@/components/sections/process-section'
import { CaseStudyPreview } from '@/components/sections/case-study-preview'
import { Testimonials } from '@/components/sections/testimonials'
import { CTABlock } from '@/components/sections/cta-block'

export default function HomePage() {
  return (
    <>
      <Hero
        headline="AI-Powered Growth for Modern Businesses in Pakistan"
        subtext="We combine strategic thinking with creative execution to help ecommerce and modern brands grow. No templates. No guesswork. Just results."
        primaryCTA={{ label: 'Book a Strategy Call', href: '/book-call' }}
        secondaryCTA={{ label: 'View Our Services', href: '/services' }}
      />
      <ServicesSnapshot />
      <WhyAuriv />
      <ProcessSection />
      <CaseStudyPreview />
      <Testimonials />
      <CTABlock
        headline="Ready to Grow Your Business?"
        subtitle="Book a free strategy call and let us build your growth roadmap."
        buttonLabel="Book a Strategy Call"
        buttonHref="/book-call"
      />
    </>
  )
}

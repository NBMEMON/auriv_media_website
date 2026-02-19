'use client'

import { ServiceHero } from '@/components/sections/service-hero'
import { ProblemSection } from '@/components/sections/problem-section'
import { SolutionSection } from '@/components/sections/solution-section'
import { Deliverables } from '@/components/sections/deliverables'
import { ProcessSection } from '@/components/sections/process-section'
import { ResultsSection } from '@/components/sections/results-section'
import { FAQAccordion } from '@/components/ui/accordion'
import { CTABlock } from '@/components/sections/cta-block'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { Container } from '@/components/layout/container'
import { SectionHeader } from '@/components/sections/section-header'
import { type Service } from '@/data/types'

interface ServicePageLayoutProps {
  service: Service
}

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  return (
    <>
      <ServiceHero headline={service.headline} subtext={service.heroSubtext} />
      <ProblemSection
        title={service.problem.title}
        description={service.problem.description}
        painPoints={service.problem.painPoints}
      />
      <SolutionSection
        title={service.solution.title}
        description={service.solution.description}
        highlights={service.solution.highlights}
      />
      <Deliverables items={service.deliverables} />
      <ProcessSection />
      <ResultsSection
        title={service.results.title}
        outcomes={service.results.outcomes}
      />
      <SectionWrapper>
        <Container>
          <SectionHeader title="Frequently Asked Questions" />
          <div className="max-w-2xl mx-auto">
            <FAQAccordion items={service.faqs} />
          </div>
        </Container>
      </SectionWrapper>
      <CTABlock
        headline="Ready to Get Started?"
        subtitle="Book a free strategy call and let us build your growth plan."
        buttonLabel="Book a Strategy Call"
        buttonHref="/book-call"
      />
    </>
  )
}

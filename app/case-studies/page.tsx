'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { CTABlock } from '@/components/sections/cta-block'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { caseStudies } from '@/data/case-studies'
import Link from 'next/link'

export default function CaseStudiesPage() {
  return (
    <>
      <SectionWrapper className="pt-24 md:pt-32">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-h1 md:text-display text-foreground">Case Studies</h1>
            <p className="mt-4 text-body-lg text-secondary max-w-2xl mx-auto">
              Real results from real partnerships. See how we help businesses in Pakistan grow strategically.
            </p>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {caseStudies.map((study) => (
              <motion.div key={study.id} variants={fadeInUp}>
                <Link href={`/case-studies/${study.slug}`}>
                  <div className="group rounded-2xl border border-border bg-background overflow-hidden shadow-soft dark:shadow-soft-dark hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                    <div className="aspect-video bg-surface relative overflow-hidden" role="img" aria-label={`${study.clientName} project preview`}>
                      <div className="absolute inset-0 bg-gradient-primary opacity-10 group-hover:opacity-20 transition-opacity" />
                    </div>
                    <div className="p-6">
                      <p className="text-body-sm text-primary font-medium mb-1">
                        {study.industry}
                      </p>
                      <h3 className="text-h4 text-foreground mb-2">
                        {study.clientName}
                      </h3>
                      <p className="text-body-sm text-secondary line-clamp-2">
                        {study.clientOverview}
                      </p>
                      <div className="mt-4 flex gap-4">
                        {study.results.slice(0, 2).map((result, i) => (
                          <div key={i}>
                            <p className="text-h4 text-primary font-bold">{result.value}</p>
                            <p className="text-body-sm text-secondary">{result.metric}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </SectionWrapper>

      <CTABlock
        headline="Want Results Like These?"
        subtitle="Every success story starts with a conversation."
        buttonLabel="Book a Strategy Call"
        buttonHref="/book-call"
      />
    </>
  )
}

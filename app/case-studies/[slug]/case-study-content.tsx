'use client'

import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { CTABlock } from '@/components/sections/cta-block'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { type CaseStudy } from '@/data/types'

interface CaseStudyContentProps {
  study: CaseStudy
}

export function CaseStudyContent({ study }: CaseStudyContentProps) {
  return (
    <>
      {/* Header */}
      <SectionWrapper className="pt-24 md:pt-32">
        <Container>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-body-sm text-secondary hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Case Studies
          </Link>
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.p variants={fadeInUp} className="text-body text-primary font-medium mb-2">
              {study.industry}
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-h1 md:text-display text-foreground">
              {study.clientName}
            </motion.h1>
            <motion.p variants={fadeInUp} className="mt-4 text-body-lg text-secondary max-w-2xl">
              {study.clientOverview}
            </motion.p>
          </motion.div>
        </Container>
      </SectionWrapper>

      {/* Visual Proof Placeholder */}
      <SectionWrapper className="py-8">
        <Container>
          <div
            className="aspect-video rounded-2xl bg-surface border border-border overflow-hidden"
            role="img"
            aria-label={`Visual proof for ${study.clientName} case study`}
          >
            <div className="w-full h-full flex items-center justify-center text-secondary">
              Visual Proof
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Problem */}
      <SectionWrapper>
        <Container>
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
            >
              <h2 className="text-h2 text-foreground mb-6">The Challenge</h2>
              <p className="text-body-lg text-secondary">{study.problem}</p>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Strategy */}
      <SectionWrapper className="bg-surface/50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
            >
              <h2 className="text-h2 text-foreground mb-6">Our Strategy</h2>
              <p className="text-body-lg text-secondary">{study.strategy}</p>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Execution */}
      <SectionWrapper>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 text-foreground mb-8">Execution</h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={staggerContainer}
              className="space-y-4"
            >
              {study.execution.map((step, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-body-sm font-bold">
                    {i + 1}
                  </span>
                  <p className="text-body text-secondary">{step}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Results */}
      <SectionWrapper className="bg-surface/50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 text-foreground mb-8 text-center">Results</h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-3 gap-6"
            >
              {study.results.map((result, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="text-center p-6 rounded-2xl bg-background border border-border shadow-soft dark:shadow-soft-dark"
                >
                  <p className="text-h2 text-primary font-bold">{result.value}</p>
                  <p className="text-body-sm text-secondary mt-1">{result.metric}</p>
                  {result.description && (
                    <p className="text-body-sm text-muted mt-2">{result.description}</p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      <CTABlock
        headline="Ready for Results Like These?"
        subtitle="Every success story starts with a strategy call."
        buttonLabel="Book Your Call"
        buttonHref="/book-call"
      />
    </>
  )
}

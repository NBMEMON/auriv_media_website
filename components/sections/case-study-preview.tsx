'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { CaseStudyCard } from '@/components/sections/case-study-card'
import { staggerContainer, fadeInUp, viewportConfig } from '@/lib/animations'
import { caseStudies } from '@/data/case-studies'
import { ArrowRight } from 'lucide-react'

export function CaseStudyPreview() {
  const featured = caseStudies.filter((cs) => cs.featured)

  return (
    <SectionWrapper id="case-studies" className="bg-surface/50">
      <Container>
        <SectionHeader
          title="Results That Speak"
          subtitle="Real results from real clients. See how we help businesses grow."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {featured.map((study) => (
            <CaseStudyCard
              key={study.id}
              title={study.metadata.title.split('|')[0].trim()}
              clientName={study.clientName}
              summary={study.problem}
              coverImage={study.coverImage}
              href={`/case-studies/${study.slug}`}
            />
          ))}
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeInUp}
          className="mt-12 text-center"
        >
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-light dark:text-purple-400 hover:text-primary transition-colors"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

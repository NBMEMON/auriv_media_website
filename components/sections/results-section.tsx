'use client'

import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

interface ResultsSectionProps {
  title: string
  outcomes: string[]
}

export function ResultsSection({ title, outcomes }: ResultsSectionProps) {
  return (
    <SectionWrapper>
      <Container>
        <SectionHeader title={title} />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="max-w-2xl mx-auto space-y-4"
        >
          {outcomes.map((outcome, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="flex items-start gap-3 p-4 rounded-xl bg-green-500/5 border border-green-500/10 dark:bg-green-500/10 dark:border-green-500/20"
            >
              <TrendingUp className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
              <p className="text-body text-foreground font-medium">{outcome}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

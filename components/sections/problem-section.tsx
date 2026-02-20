'use client'

import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

interface ProblemSectionProps {
  title: string
  description: string
  painPoints: string[]
}

export function ProblemSection({ title, description, painPoints }: ProblemSectionProps) {
  return (
    <SectionWrapper>
      <Container>
        <SectionHeader title={title} subtitle={description} />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto"
        >
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="flex items-start gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/10 dark:bg-red-500/10 dark:border-red-500/20"
            >
              <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-body text-secondary">{point}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

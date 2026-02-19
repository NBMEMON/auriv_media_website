'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

interface SolutionSectionProps {
  title: string
  description: string
  highlights: string[]
}

export function SolutionSection({ title, description, highlights }: SolutionSectionProps) {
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
          {highlights.map((highlight, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10"
            >
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-body text-secondary">{highlight}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

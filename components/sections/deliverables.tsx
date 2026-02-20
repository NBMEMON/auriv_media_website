'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

interface DeliverablesProps {
  items: {
    title: string
    description: string
  }[]
}

export function Deliverables({ items }: DeliverablesProps) {
  return (
    <SectionWrapper>
      <Container>
        <SectionHeader title="What You Get" subtitle="Clear deliverables with measurable outcomes" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="p-6 rounded-2xl bg-background border border-border shadow-soft dark:shadow-soft-dark"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white font-bold text-body-sm mb-4">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="text-h4 text-foreground mb-2">{item.title}</h3>
              <p className="text-body-sm text-secondary">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

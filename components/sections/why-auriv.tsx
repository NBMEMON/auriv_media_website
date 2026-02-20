'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { FloatingShapes } from '@/components/illustrations/floating-shapes'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { Sparkles, TrendingUp, Zap, Shield } from 'lucide-react'

const differentiators = [
  {
    icon: Sparkles,
    title: 'AI-Powered Creativity',
    description:
      'We blend artificial intelligence with human creativity to produce campaigns that are both data-informed and emotionally compelling.',
  },
  {
    icon: TrendingUp,
    title: 'Data-Driven Growth',
    description:
      'Every decision is backed by real data. We track, measure, and optimize continuously to maximize your return on investment.',
  },
  {
    icon: Zap,
    title: 'Fast Execution',
    description:
      'We move fast without cutting corners. From strategy to launch, our streamlined process delivers results in weeks, not months.',
  },
  {
    icon: Shield,
    title: 'Premium Quality',
    description:
      'World-class design and strategy at competitive pricing. We hold ourselves to the highest standards on every project.',
  },
]

export function WhyAuriv() {
  return (
    <SectionWrapper id="why-auriv" className="bg-surface/50 relative">
      <FloatingShapes variant="sparse" />
      <Container className="relative">
        <SectionHeader
          title="Why Auriv Media"
          subtitle="What sets us apart from every other agency."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {differentiators.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="mx-auto mb-5 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary-light">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

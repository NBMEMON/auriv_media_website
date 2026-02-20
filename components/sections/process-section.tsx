'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We learn about your business, audience, goals, and challenges through in-depth consultation.',
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'We craft a tailored plan with clear milestones, KPIs, and a roadmap for measurable growth.',
  },
  {
    number: '03',
    title: 'Execution',
    description:
      'Our team brings the strategy to life with precision — from creative production to campaign launch.',
  },
  {
    number: '04',
    title: 'Growth',
    description:
      'We analyze results, optimize continuously, and scale what works to drive compounding returns.',
  },
]

export function ProcessSection() {
  return (
    <SectionWrapper id="process">
      <Container>
        <SectionHeader
          title="Our Process"
          subtitle="A proven four-step approach that turns strategy into measurable results."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="relative flex flex-col lg:flex-row gap-8 lg:gap-0"
        >
          {/* Connecting line - horizontal on desktop, vertical on mobile */}
          <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-gradient-to-r from-purple-300/40 via-purple-400/60 to-purple-300/40 dark:from-purple-800/40 dark:via-purple-600/60 dark:to-purple-800/40" />
          <div className="lg:hidden absolute top-0 bottom-0 left-[1.65rem] w-px bg-gradient-to-b from-purple-300/40 via-purple-400/60 to-purple-300/40 dark:from-purple-800/40 dark:via-purple-600/60 dark:to-purple-800/40" />

          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={fadeInUp}
              className="relative flex lg:flex-col items-start lg:items-center lg:text-center flex-1 pl-14 lg:pl-0 lg:px-4"
            >
              {/* Step number circle */}
              <div className="absolute left-0 lg:relative lg:left-auto flex-shrink-0 w-[3.3rem] h-[3.3rem] rounded-full bg-gradient-to-br from-violet-800 to-purple-600 text-white flex items-center justify-center text-sm font-bold z-10">
                {step.number}
              </div>
              <div className="lg:mt-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

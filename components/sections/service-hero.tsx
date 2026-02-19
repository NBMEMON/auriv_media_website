'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { fadeInUp, staggerContainer } from '@/lib/animations'

interface ServiceHeroProps {
  headline: string
  subtext: string
}

export function ServiceHero({ headline, subtext }: ServiceHeroProps) {
  return (
    <section className="pt-24 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-30" />
      <Container className="relative text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1
            variants={fadeInUp}
            className="text-h1 md:text-display text-foreground max-w-4xl mx-auto"
          >
            {headline}
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mt-6 text-body-lg text-secondary max-w-2xl mx-auto"
          >
            {subtext}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  )
}

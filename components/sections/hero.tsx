'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { HeroIllustration } from '@/components/illustrations/hero-illustration'
import { fadeInUp, staggerContainer } from '@/lib/animations'

interface HeroProps {
  headline: string
  subtext: string
  primaryCTA: { label: string; href: string }
  secondaryCTA: { label: string; href: string }
}

export function Hero({ headline, subtext, primaryCTA, secondaryCTA }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle purple radial glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.08] dark:opacity-[0.15]"
        style={{
          background:
            'radial-gradient(circle, rgba(147,51,234,0.6) 0%, rgba(91,33,182,0.3) 40%, transparent 70%)',
        }}
      />

      <Container className="relative py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-display font-bold text-foreground leading-tight tracking-tight"
            >
              {headline}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 text-lg md:text-xl text-secondary max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {subtext}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Button href={primaryCTA.href} size="lg">
                {primaryCTA.label}
              </Button>
              <Button href={secondaryCTA.href} variant="secondary" size="lg">
                {secondaryCTA.label}
              </Button>
            </motion.div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

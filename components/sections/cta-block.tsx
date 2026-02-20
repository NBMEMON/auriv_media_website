'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { Button } from '@/components/ui/button'
import { CTABackground } from '@/components/illustrations/cta-illustration'
import { fadeInUp, viewportConfig } from '@/lib/animations'

interface CTABlockProps {
  headline: string
  subtitle?: string
  buttonLabel: string
  buttonHref: string
}

export function CTABlock({
  headline,
  subtitle,
  buttonLabel,
  buttonHref,
}: CTABlockProps) {
  return (
    <SectionWrapper className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-glow opacity-50" />
      <CTABackground />
      <Container className="relative text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeInUp}
        >
          <h2 className="text-h2 md:text-h1 text-foreground max-w-3xl mx-auto">
            {headline}
          </h2>
          {subtitle && (
            <p className="mt-4 text-body-lg text-secondary max-w-xl mx-auto">
              {subtitle}
            </p>
          )}
          <div className="mt-8">
            <Button href={buttonHref} size="lg">
              {buttonLabel}
            </Button>
          </div>
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

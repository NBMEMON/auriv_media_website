'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { CTABlock } from '@/components/sections/cta-block'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { services } from '@/data/services'
import { ShoppingCart, Share2, Target, Palette } from 'lucide-react'
import Link from 'next/link'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingCart,
  Share2,
  Target,
  Palette,
}

export default function ServicesPage() {
  return (
    <>
      <SectionWrapper className="pt-24 md:pt-32">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-h1 md:text-display text-foreground">Our Services</h1>
            <p className="mt-4 text-body-lg text-secondary max-w-2xl mx-auto">
              Strategic solutions built for growth. Every service is designed to move your business forward.
            </p>
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {services.map((service) => {
              const Icon = iconMap[service.icon]
              return (
                <motion.div key={service.id} variants={fadeInUp}>
                  <Link href={`/services/${service.slug}`}>
                    <div className="group p-8 rounded-2xl bg-background border border-border shadow-soft dark:shadow-soft-dark hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                      {Icon && (
                        <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      )}
                      <h3 className="text-h3 text-foreground mb-3">{service.name}</h3>
                      <p className="text-body text-secondary mb-4">
                        {service.shortDescription}
                      </p>
                      <span className="text-body-sm text-primary font-semibold group-hover:underline">
                        Learn More &rarr;
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </Container>
      </SectionWrapper>

      <CTABlock
        headline="Not Sure Which Service You Need?"
        subtitle="Book a free strategy call and we will help you figure it out."
        buttonLabel="Book a Strategy Call"
        buttonHref="/book-call"
      />
    </>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { ServiceCard } from '@/components/sections/service-card'
import { staggerContainer, viewportConfig } from '@/lib/animations'
import { services } from '@/data/services'

export function ServicesSnapshot() {
  return (
    <SectionWrapper id="services">
      <Container>
        <SectionHeader
          title="What We Do"
          subtitle="AI-powered creative services designed to help your business grow, convert, and stand out."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              name={service.name}
              icon={service.icon}
              description={service.shortDescription}
              href={`/services/${service.slug}`}
            />
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

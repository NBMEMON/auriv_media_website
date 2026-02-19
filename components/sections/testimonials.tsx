'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { TestimonialCard } from '@/components/sections/testimonial-card'
import { staggerContainer, viewportConfig } from '@/lib/animations'
import { testimonials } from '@/data/testimonials'

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials">
      <Container>
        <SectionHeader
          title="What Our Clients Say"
          subtitle="Don't just take our word for it. Hear from the businesses we've helped grow."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className={`grid grid-cols-1 md:grid-cols-2 ${
            testimonials.length >= 3 ? 'lg:grid-cols-3' : ''
          } gap-6`}
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              quote={testimonial.quote}
              clientName={testimonial.clientName}
              role={testimonial.role}
              company={testimonial.company}
              avatar={testimonial.avatar}
            />
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  )
}

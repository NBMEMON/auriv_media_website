'use client'

import { motion } from 'framer-motion'
import { Sparkles, Target, Users, Heart } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { SectionHeader } from '@/components/sections/section-header'
import { CTABlock } from '@/components/sections/cta-block'
import { AboutIllustration } from '@/components/illustrations/about-illustration'
import { FloatingShapes } from '@/components/illustrations/floating-shapes'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'

const values = [
  {
    icon: Target,
    title: 'Strategy Over Tactics',
    description: 'Every decision is backed by data and aligned with your business goals. We build systems, not shortcuts.',
  },
  {
    icon: Sparkles,
    title: 'AI-Forward Thinking',
    description: 'We integrate AI tools and automation into every workflow to deliver faster, smarter, and more efficient results.',
  },
  {
    icon: Users,
    title: 'Partnership, Not Service',
    description: 'We operate as an extension of your team. Your growth is our growth. Every project is personal.',
  },
  {
    icon: Heart,
    title: 'Quality Without Compromise',
    description: 'Premium output is non-negotiable. From design to copy to execution, every detail is intentional.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Mission & Vision */}
      <SectionWrapper className="pt-24 md:pt-32 relative">
        <FloatingShapes variant="sparse" />
        <Container className="text-center relative">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.h1 variants={fadeInUp} className="text-h1 md:text-display text-foreground">
              Building Brands That{' '}
              <span className="gradient-text">Dominate</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="mt-6 text-body-lg text-secondary max-w-2xl mx-auto">
              Auriv Media exists to bridge the gap between ambition and execution
              for businesses in Pakistan. We combine AI-powered strategy with
              creative excellence to build brands that grow, convert, and lead.
            </motion.p>
          </motion.div>
        </Container>
      </SectionWrapper>

      {/* AI Illustration */}
      <SectionWrapper className="py-8">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AboutIllustration />
          </motion.div>
        </Container>
      </SectionWrapper>

      {/* Founder Philosophy */}
      <SectionWrapper>
        <Container>
          <div className="max-w-3xl mx-auto">
            <SectionHeader title="Founder Philosophy" align="left" />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
              className="space-y-6 text-body-lg text-secondary"
            >
              <p>
                Most agencies in Pakistan sell deliverables. We sell outcomes.
                The difference is everything.
              </p>
              <p>
                Auriv Media was founded on a simple belief: businesses in Pakistan
                deserve the same level of strategic marketing that funded startups
                and global brands receive. Not recycled templates. Not copy-paste
                campaigns. Real strategy, real execution, real growth.
              </p>
              <p>
                We built this agency to be the growth partner we wished existed
                when we were building our own brands. Every system, every process,
                every deliverable is designed to move the needle.
              </p>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      {/* AI-Driven Approach */}
      <SectionWrapper className="bg-surface/50">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              title="AI-Driven Approach"
              subtitle="We do not use AI as a buzzword. We use it as a competitive advantage."
            />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
              className="space-y-4 text-body text-secondary text-left"
            >
              <p>
                From content generation workflows to ad performance prediction,
                data analysis to creative testing — AI is embedded into how we
                operate. This means faster turnaround, sharper insights, and
                strategies that adapt in real time.
              </p>
              <p>
                But AI is a tool, not a replacement. Every output is reviewed,
                refined, and elevated by our team of strategists and creatives.
                The result: human-quality work at AI-powered speed.
              </p>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper>
        <Container>
          <SectionHeader
            title="Our Values"
            subtitle="The principles that drive every decision we make"
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {values.map((value, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-background border border-border shadow-soft dark:shadow-soft-dark"
              >
                <value.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-h4 text-foreground mb-2">{value.title}</h3>
                <p className="text-body text-secondary">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </SectionWrapper>

      <CTABlock
        headline="Ready to Build Something Great?"
        subtitle="Let us show you what strategic marketing looks like."
        buttonLabel="Book a Strategy Call"
        buttonHref="/book-call"
      />
    </>
  )
}

'use client'

import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { Button } from '@/components/ui/button'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { siteConfig } from '@/data/site-config'

const forYou = [
  'Ecommerce brands ready to scale beyond basic sales',
  'Businesses spending on ads but not seeing ROI',
  'Brands that want a strategic growth partner, not a task executor',
  'Companies ready to invest in long-term positioning',
]

const notForYou = [
  'Brands looking for the cheapest option available',
  'Businesses not ready to commit to a structured strategy',
  'Companies expecting overnight results without process',
  'Anyone looking for quick social media hacks',
]

export default function BookCallPage() {
  return (
    <>
      <SectionWrapper className="pt-24 md:pt-32">
        <Container className="text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1
              variants={fadeInUp}
              className="text-h1 md:text-display text-foreground max-w-3xl mx-auto"
            >
              Book Your{' '}
              <span className="gradient-text">Strategy Call</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mt-6 text-body-lg text-secondary max-w-2xl mx-auto"
            >
              A focused 30-minute session to understand your business,
              identify growth opportunities, and outline a clear path
              forward. No fluff. No hard sell.
            </motion.p>
          </motion.div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
            >
              <h2 className="text-h3 text-foreground mb-6 flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                This Is For You If
              </h2>
              <ul className="space-y-4">
                {forYou.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-body text-secondary">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
            >
              <h2 className="text-h3 text-foreground mb-6 flex items-center gap-2">
                <XCircle className="h-6 w-6 text-red-400" />
                This Is Not For You If
              </h2>
              <ul className="space-y-4">
                {notForYou.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-body text-secondary">
                    <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper>
        <Container className="max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="rounded-2xl border border-border overflow-hidden bg-white"
          >
            <div className="p-8 text-center">
              <h2 className="text-h3 text-foreground mb-4">
                Schedule Your Call
              </h2>
              <p className="text-body text-secondary mb-8">
                Pick a time that works for you. We will handle the rest.
              </p>
            </div>
            <div className="relative min-h-[600px] bg-gray-50">
              <iframe
                src={siteConfig.calendlyUrl}
                width="100%"
                height="600"
                frameBorder="0"
                title="Schedule a Strategy Call with Auriv Media"
                className="w-full"
                loading="lazy"
              />
              <noscript>
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 p-8 text-center">
                  <div>
                    <p className="text-body text-secondary mb-4">
                      Unable to load the booking calendar. Please contact us directly:
                    </p>
                    <p className="text-body font-medium">{siteConfig.email}</p>
                    <a
                      href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\+/g, '')}`}
                      className="text-primary hover:underline mt-2 inline-block"
                    >
                      Message us on WhatsApp
                    </a>
                  </div>
                </div>
              </noscript>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="mt-12 text-center"
          >
            <p className="text-body text-secondary mb-4">
              Prefer to reach out directly?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href={`mailto:${siteConfig.email}`} variant="secondary">
                Email Us
              </Button>
              <Button
                href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                variant="ghost"
              >
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </Container>
      </SectionWrapper>
    </>
  )
}

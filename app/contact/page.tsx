'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Mail, Phone, CheckCircle } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { siteConfig } from '@/data/site-config'
import { type ContactSubmission } from '@/data/types'

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactSubmission>()

  const onSubmit = async (data: ContactSubmission) => {
    try {
      setSubmitError('')
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...data,
          subject: `New inquiry from ${data.name}`,
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        reset()
      } else {
        setSubmitError('Something went wrong. Please try again or contact us directly.')
      }
    } catch {
      setSubmitError('Network error. Please try again or reach out via WhatsApp.')
    }
  }

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`

  return (
    <>
      <SectionWrapper className="pt-24 md:pt-32">
        <Container className="text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.h1 variants={fadeInUp} className="text-h1 md:text-display text-foreground">
              Get in <span className="gradient-text">Touch</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="mt-6 text-body-lg text-secondary max-w-xl mx-auto">
              Have a question or ready to start? Reach out and we will get back
              to you within 24 hours.
            </motion.p>
          </motion.div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-3"
            >
              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-green-500/5 border border-green-500/10 dark:bg-green-500/10 dark:border-green-500/20 text-center">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h2 className="text-h3 text-foreground mb-2">Message Sent</h2>
                  <p className="text-body text-secondary">
                    Thank you for reaching out. We will get back to you within 24 hours.
                  </p>
                  <Button
                    variant="secondary"
                    className="mt-6"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <Input
                    label="Name"
                    name="name"
                    placeholder="Your full name"
                    register={register}
                    error={errors.name?.message}
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    register={register}
                    error={errors.email?.message}
                  />
                  <Input
                    label="Phone"
                    name="phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    register={register}
                    error={errors.phone?.message}
                  />
                  <Input
                    label="Message"
                    name="message"
                    type="textarea"
                    placeholder="Tell us about your project or question..."
                    register={register}
                    error={errors.message?.message}
                  />
                  {submitError && (
                    <p className="text-body-sm text-red-500">{submitError}</p>
                  )}
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h3 className="text-h4 text-foreground mb-4">Other Ways to Reach Us</h3>
                <div className="space-y-4">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-body text-secondary hover:text-foreground transition-colors"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                    {siteConfig.email}
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-body text-secondary hover:text-foreground transition-colors"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                <h3 className="text-h4 text-foreground mb-2">Prefer a Call?</h3>
                <p className="text-body-sm text-secondary mb-4">
                  Book a free 30-minute strategy session to discuss your goals.
                </p>
                <Button href="/book-call" variant="secondary" size="sm">
                  Book Strategy Call
                </Button>
              </div>
            </motion.div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  )
}

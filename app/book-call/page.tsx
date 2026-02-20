'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, MessageCircle, Mail } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { SectionWrapper } from '@/components/layout/section-wrapper'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { fadeInUp, staggerContainer, viewportConfig } from '@/lib/animations'
import { siteConfig } from '@/data/site-config'
import { type BookingSubmission } from '@/data/types'
import { BookingIllustration } from '@/components/illustrations/booking-illustration'
import { FloatingShapes } from '@/components/illustrations/floating-shapes'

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

const serviceOptions = [
  'Ecommerce Store Setup',
  'Social Media Management',
  'Paid Ads (Meta / Google / TikTok)',
  'Branding & Creative',
  'Multiple Services',
  'Not Sure — Need Guidance',
]

const timeSlots = [
  'Morning (9 AM - 12 PM)',
  'Afternoon (12 PM - 4 PM)',
  'Evening (4 PM - 7 PM)',
]

export default function BookCallPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingSubmission>()

  const buildWhatsAppMessage = (data: BookingSubmission) => {
    let message = siteConfig.bookingWhatsappMessage
    message = message.replace('{{name}}', data.name)
    message = message.replace('{{email}}', data.email)
    message = message.replace('{{phone}}', data.phone)
    message = message.replace('{{businessName}}', data.businessName)
    message = message.replace('{{serviceInterest}}', data.serviceInterest)
    message = message.replace('{{preferredDate}}', data.preferredDate)
    message = message.replace('{{preferredTime}}', data.preferredTime)
    message = message.replace('{{description}}', data.description || 'Not provided')
    return message
  }

  const onSubmit = async (data: BookingSubmission) => {
    try {
      setSubmitError('')

      // Send email backup via Web3Forms
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...data,
          subject: `Strategy Call Booking from ${data.name} — ${data.businessName}`,
        }),
      })

      // Open WhatsApp with pre-filled message
      const message = buildWhatsAppMessage(data)
      const whatsappNumber = siteConfig.whatsappNumber.replace(/\+/g, '')
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')

      setIsSubmitted(true)
      reset()
    } catch {
      setSubmitError('Something went wrong. Please try again or contact us directly.')
    }
  }

  return (
    <>
      <SectionWrapper className="pt-24 md:pt-32 relative">
        <FloatingShapes variant="sparse" />
        <Container className="text-center relative">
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
          {isSubmitted ? (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="p-8 rounded-2xl bg-green-500/5 border border-green-500/10 dark:bg-green-500/10 dark:border-green-500/20 text-center"
            >
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h2 className="text-h3 text-foreground mb-2">Booking Request Sent!</h2>
              <p className="text-body text-secondary mb-2">
                We have received your details. Please complete the conversation on WhatsApp
                to confirm your slot.
              </p>
              <p className="text-body-sm text-muted mb-6">
                We will confirm your preferred time within 24 hours.
              </p>
              <Button variant="secondary" onClick={() => setIsSubmitted(false)}>
                Book Another Call
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
              className="rounded-2xl border border-border bg-background p-8 md:p-10"
            >
              <div className="text-center mb-8">
                <BookingIllustration />
                <h2 className="text-h3 text-foreground mb-2 mt-6">
                  Schedule Your Call
                </h2>
                <p className="text-body text-secondary">
                  Fill in your details and we will connect on WhatsApp to confirm.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Full Name"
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Phone / WhatsApp"
                    name="phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    register={register}
                    error={errors.phone?.message}
                  />
                  <Input
                    label="Business Name"
                    name="businessName"
                    placeholder="Your business name"
                    register={register}
                    error={errors.businessName?.message}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="serviceInterest" className="block text-body-sm font-medium text-foreground">
                    Service Interest
                  </label>
                  <select
                    id="serviceInterest"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    {...register('serviceInterest')}
                  >
                    <option value="">Select a service...</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {errors.serviceInterest?.message && (
                    <p className="text-body-sm text-red-500" role="alert">
                      {errors.serviceInterest.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="preferredDate" className="block text-body-sm font-medium text-foreground">
                      Preferred Date
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      {...register('preferredDate')}
                    />
                    {errors.preferredDate?.message && (
                      <p className="text-body-sm text-red-500" role="alert">
                        {errors.preferredDate.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="preferredTime" className="block text-body-sm font-medium text-foreground">
                      Preferred Time
                    </label>
                    <select
                      id="preferredTime"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      {...register('preferredTime')}
                    >
                      <option value="">Select time slot...</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                    {errors.preferredTime?.message && (
                      <p className="text-body-sm text-red-500" role="alert">
                        {errors.preferredTime.message}
                      </p>
                    )}
                  </div>
                </div>

                <Input
                  label="Brief Project Description"
                  name="description"
                  type="textarea"
                  placeholder="Tell us about your business and what you're looking to achieve..."
                  register={register}
                  error={errors.description?.message}
                />

                {submitError && (
                  <p className="text-body-sm text-red-500">{submitError}</p>
                )}

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Sending...' : 'Book via WhatsApp'}
                </Button>

                <p className="text-center text-body-sm text-muted">
                  Your details will also be sent to our email as a backup.
                </p>
              </form>
            </motion.div>
          )}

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
                <Mail className="w-4 h-4 mr-2" />
                Email Us
              </Button>
              <Button
                href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                variant="ghost"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </Container>
      </SectionWrapper>
    </>
  )
}

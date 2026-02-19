'use client'

import { ServicePageLayout } from '@/components/sections/service-page-layout'
import { services } from '@/data/services'

export default function BrandingPage() {
  const service = services.find((s) => s.slug === 'branding')
  if (!service) return null
  return <ServicePageLayout service={service} />
}

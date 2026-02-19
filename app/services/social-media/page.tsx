'use client'

import { ServicePageLayout } from '@/components/sections/service-page-layout'
import { services } from '@/data/services'

export default function SocialMediaPage() {
  const service = services.find((s) => s.slug === 'social-media')
  if (!service) return null
  return <ServicePageLayout service={service} />
}

'use client'

import { ServicePageLayout } from '@/components/sections/service-page-layout'
import { services } from '@/data/services'

export default function EcommercePage() {
  const service = services.find((s) => s.slug === 'ecommerce')
  if (!service) return null
  return <ServicePageLayout service={service} />
}

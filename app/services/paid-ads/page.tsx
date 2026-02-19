'use client'

import { ServicePageLayout } from '@/components/sections/service-page-layout'
import { services } from '@/data/services'

export default function PaidAdsPage() {
  const service = services.find((s) => s.slug === 'paid-ads')
  if (!service) return null
  return <ServicePageLayout service={service} />
}

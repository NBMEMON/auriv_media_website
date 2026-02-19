import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Strategic marketing solutions built for growth — Ecommerce Store Setup, Social Media Management, Paid Ads Management, and Branding & Creative services.',
  openGraph: {
    title: 'Our Services | Auriv Media',
    description: 'Strategic marketing solutions built for growth — from ecommerce to social media, paid ads, and branding.',
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}

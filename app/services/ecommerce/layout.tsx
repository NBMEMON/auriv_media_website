import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ecommerce Store Setup',
  description: 'We build high-converting Shopify and WooCommerce stores designed for Pakistani buyers — optimized for COD, mobile-first, and ready to scale.',
  openGraph: {
    title: 'Ecommerce Store Setup | Auriv Media',
    description: 'High-converting online stores built for Pakistani buyers — COD integration, mobile-first design, and conversion optimization.',
  },
}

export default function EcommerceLayout({ children }: { children: React.ReactNode }) {
  return children
}

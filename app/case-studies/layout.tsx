import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Real results from real partnerships. See how Auriv Media helps businesses in Pakistan grow with strategic marketing, ecommerce, and paid advertising.',
  openGraph: {
    title: 'Case Studies | Auriv Media',
    description: 'Real results from real partnerships. See how Auriv Media helps businesses in Pakistan grow strategically.',
  },
}

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children
}

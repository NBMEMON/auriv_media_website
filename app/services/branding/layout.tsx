import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Branding & Creative',
  description: 'Premium brand identity and creative services for Pakistani businesses — logo design, brand guidelines, visual systems, and creative production.',
  openGraph: {
    title: 'Branding & Creative | Auriv Media',
    description: 'Premium brand identity and creative services — logo design, brand guidelines, visual systems, and creative production.',
  },
}

export default function BrandingLayout({ children }: { children: React.ReactNode }) {
  return children
}

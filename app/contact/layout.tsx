import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Auriv Media. Send us a message, email us, or reach out via WhatsApp. We respond within 24 hours.',
  openGraph: {
    title: 'Contact Us | Auriv Media',
    description: 'Get in touch with Auriv Media. Send us a message, email us, or reach out via WhatsApp.',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}

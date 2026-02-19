import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Book a Strategy Call',
  description: 'Book a free 30-minute strategy session with Auriv Media. We will discuss your business goals, identify growth opportunities, and outline a clear path forward.',
  openGraph: {
    title: 'Book a Strategy Call | Auriv Media',
    description: 'Book a free 30-minute strategy session with Auriv Media to discuss your business goals and growth opportunities.',
  },
}

export default function BookCallLayout({ children }: { children: React.ReactNode }) {
  return children
}

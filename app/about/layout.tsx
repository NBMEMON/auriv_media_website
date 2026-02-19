import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Auriv Media — our mission, founder philosophy, AI-driven approach, and the values that drive premium marketing for Pakistani businesses.',
  openGraph: {
    title: 'About Us | Auriv Media',
    description: 'Learn about Auriv Media — our mission, founder philosophy, AI-driven approach, and the values that drive premium marketing for Pakistani businesses.',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}

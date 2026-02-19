import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Social Media Management',
  description: 'Strategic social media management for Pakistani brands — content strategy, community management, and growth-driven campaigns across Instagram, Facebook, and TikTok.',
  openGraph: {
    title: 'Social Media Management | Auriv Media',
    description: 'Strategic social media management for Pakistani brands — content strategy, community management, and growth campaigns.',
  },
}

export default function SocialMediaLayout({ children }: { children: React.ReactNode }) {
  return children
}

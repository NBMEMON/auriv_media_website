import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Paid Ads Management',
  description: 'Data-driven paid advertising on Meta, Google, and TikTok for Pakistani businesses. Maximize ROAS with strategic ad campaigns that convert.',
  openGraph: {
    title: 'Paid Ads Management | Auriv Media',
    description: 'Data-driven paid advertising for Pakistani businesses. Maximize ROAS with strategic campaigns that convert.',
  },
}

export default function PaidAdsLayout({ children }: { children: React.ReactNode }) {
  return children
}

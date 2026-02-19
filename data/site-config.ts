import { type SiteConfig } from './types'

export const siteConfig: SiteConfig = {
  name: 'Auriv Media',
  tagline: 'AI-Powered Creative Growth Partner',
  description:
    'Auriv Media is an AI-powered creative marketing agency helping ecommerce and modern businesses in Pakistan grow with strategic branding, paid ads, social media, and store setup.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://aurivmedia.com',
  email: 'aurivmediaservices@gmail.com',
  whatsappNumber: '+923283491691',
  whatsappMessage: 'Hi Auriv Media, I want to discuss a project.',
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    'https://calendly.com/aurivmedia/strategy-call',
  socialLinks: {
    instagram: 'https://instagram.com/auriv_media',
    facebook: 'https://facebook.com/aurivmedia',
    linkedin: 'https://linkedin.com/company/aurivmedia',
  },
}

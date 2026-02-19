export const colors = {
  background: '#FFFFFF',
  foreground: '#111827',
  secondary: '#4B5563',
  muted: '#9CA3AF',
  border: '#E5E7EB',
  primary: {
    DEFAULT: '#5B21B6',
    light: '#9333EA',
    dark: '#4C1D95',
  },
  gradient: {
    start: '#5B21B6',
    end: '#9333EA',
  },
} as const

export const spacing = {
  xs: '0.25rem',  // 4px
  sm: '0.5rem',   // 8px
  md: '1rem',     // 16px
  lg: '1.5rem',   // 24px
  xl: '2rem',     // 32px
  '2xl': '3rem',  // 48px
  '3xl': '4rem',  // 64px
  '4xl': '6rem',  // 96px
} as const

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
} as const

export const siteMetadata = {
  title: 'Auriv Media | AI-Powered Creative Growth Partner',
  description: 'Auriv Media is an AI-powered creative marketing agency helping ecommerce and modern businesses in Pakistan grow with strategic branding, paid ads, social media, and store setup.',
  url: 'https://aurivmedia.com',
  ogImage: '/og-image.png',
} as const

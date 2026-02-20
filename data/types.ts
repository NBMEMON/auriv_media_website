export interface Service {
  id: string
  name: string
  slug: string
  shortDescription: string
  headline: string
  heroSubtext: string
  icon: string
  problem: {
    title: string
    description: string
    painPoints: string[]
  }
  solution: {
    title: string
    description: string
    highlights: string[]
  }
  deliverables: {
    title: string
    description: string
  }[]
  process: {
    step: number
    title: string
    description: string
  }[]
  results: {
    title: string
    outcomes: string[]
  }
  faqs: {
    question: string
    answer: string
  }[]
  metadata: {
    title: string
    description: string
    ogImage?: string
  }
}

export interface CaseStudy {
  id: string
  slug: string
  clientName: string
  clientOverview: string
  industry: string
  coverImage: string
  problem: string
  strategy: string
  execution: string[]
  results: {
    metric: string
    value: string
    description?: string
  }[]
  visualProof?: string
  featured: boolean
  metadata: {
    title: string
    description: string
  }
}

export interface Testimonial {
  id: string
  clientName: string
  role: string
  company: string
  quote: string
  avatar?: string
}

export interface ContactSubmission {
  name: string
  email: string
  phone: string
  message: string
}

export interface BookingSubmission {
  name: string
  email: string
  phone: string
  businessName: string
  serviceInterest: string
  preferredDate: string
  preferredTime: string
  description: string
}

export interface NavigationItem {
  label: string
  href: string
  children?: NavigationItem[]
}

export interface SiteConfig {
  name: string
  tagline: string
  description: string
  url: string
  email: string
  whatsappNumber: string
  whatsappMessage: string
  bookingWhatsappMessage: string
  socialLinks?: {
    instagram?: string
    facebook?: string
    linkedin?: string
    twitter?: string
  }
}

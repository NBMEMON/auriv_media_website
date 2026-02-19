import { type NavigationItem } from './types'

export const mainNavigation: NavigationItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Ecommerce Store Setup', href: '/services/ecommerce' },
      { label: 'Social Media Management', href: '/services/social-media' },
      { label: 'Paid Ads', href: '/services/paid-ads' },
      { label: 'Branding & Creative', href: '/services/branding' },
    ],
  },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerNavigation: NavigationItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Book a Call', href: '/book-call' },
]

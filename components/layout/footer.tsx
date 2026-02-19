import Link from 'next/link'
import { Mail, Phone, Instagram, Facebook, Linkedin } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { footerNavigation } from '@/data/navigation'
import { siteConfig } from '@/data/site-config'

export function Footer() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`

  return (
    <footer className="bg-foreground text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="text-h4 font-bold" aria-label="Auriv Media — Home">
              Auriv<span className="text-primary-light">Media</span>
            </Link>
            <p className="mt-4 text-body-sm text-gray-400 max-w-xs">
              {siteConfig.tagline}. Helping ecommerce and modern businesses in
              Pakistan grow strategically.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-body font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-body font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-body-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-body-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {siteConfig.socialLinks?.instagram && (
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {siteConfig.socialLinks?.facebook && (
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {siteConfig.socialLinks?.linkedin && (
                <a
                  href={siteConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-body-sm text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}

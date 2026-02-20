import type { Metadata } from 'next'
import { plusJakartaSans } from '@/lib/fonts'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { siteMetadata } from '@/constants'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: siteMetadata.title,
    template: '%s | Auriv Media',
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url,
    siteName: 'Auriv Media',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-18">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeInUp, hoverLift } from '@/lib/animations'
import { ShoppingCart, Share2, Target, Palette, type LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  Share2,
  Target,
  Palette,
}

interface ServiceCardProps {
  name: string
  icon: string
  description: string
  href: string
  className?: string
}

export function ServiceCard({
  name,
  icon,
  description,
  href,
  className,
}: ServiceCardProps) {
  const IconComponent = iconMap[icon]

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={hoverLift}
      className={cn(
        'group relative bg-background rounded-2xl shadow-soft dark:shadow-soft-dark border border-border p-6 md:p-8 transition-shadow duration-300 hover:shadow-lg',
        className
      )}
    >
      <Link href={href} className="block h-full">
        <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-violet-800 to-purple-600 text-white">
          {IconComponent && <IconComponent className="w-6 h-6" />}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{name}</h3>
        <p className="text-secondary text-sm leading-relaxed">{description}</p>
        <span className="mt-4 inline-flex items-center text-sm font-medium text-primary-light dark:text-purple-400 group-hover:text-primary transition-colors">
          Learn more
          <svg
            className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </Link>
    </motion.div>
  )
}

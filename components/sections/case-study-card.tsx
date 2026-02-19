'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeInUp, hoverLift } from '@/lib/animations'

interface CaseStudyCardProps {
  title: string
  clientName: string
  summary: string
  coverImage: string
  href: string
  className?: string
}

export function CaseStudyCard({
  title,
  clientName,
  summary,
  coverImage,
  href,
  className,
}: CaseStudyCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={hoverLift}
      className={cn(
        'group bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-lg',
        className
      )}
    >
      <Link href={href} className="block">
        <div className="aspect-video bg-gray-100 relative overflow-hidden" role="img" aria-label={`${clientName} project thumbnail`}>
          {coverImage ? (
            <Image
              src={coverImage}
              alt={`${clientName} case study cover`}
              fill
              unoptimized
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <span className="text-gray-400 text-sm">{clientName}</span>
            </div>
          )}
        </div>
        <div className="p-6 md:p-8">
          <p className="text-xs font-medium uppercase tracking-wider text-purple-700 mb-2">
            {clientName}
          </p>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-purple-800 transition-colors">
            {title}
          </h3>
          <p className="text-secondary text-sm leading-relaxed line-clamp-2">
            {summary}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

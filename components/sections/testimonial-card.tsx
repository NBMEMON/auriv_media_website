'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeInUp } from '@/lib/animations'
import { Quote } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  clientName: string
  role: string
  company: string
  avatar?: string
  className?: string
}

export function TestimonialCard({
  quote,
  clientName,
  role,
  company,
  className,
}: TestimonialCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        'bg-background rounded-2xl border border-border p-6 md:p-8 flex flex-col',
        className
      )}
    >
      <Quote className="w-8 h-8 text-purple-400 dark:text-purple-500 mb-4 flex-shrink-0" />
      <blockquote className="text-foreground text-sm md:text-base leading-relaxed flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-800 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
          {clientName.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{clientName}</p>
          <p className="text-xs text-secondary">
            {role}, {company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

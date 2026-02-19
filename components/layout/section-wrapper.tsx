'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeInUp, viewportConfig } from '@/lib/animations'

interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
  id?: string
  animate?: boolean
}

export function SectionWrapper({
  children,
  className,
  id,
  animate = true,
}: SectionWrapperProps) {
  if (!animate) {
    return (
      <section id={id} className={cn('py-16 md:py-24', className)}>
        {children}
      </section>
    )
  }

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={fadeInUp}
      className={cn('py-16 md:py-24', className)}
    >
      {children}
    </motion.section>
  )
}

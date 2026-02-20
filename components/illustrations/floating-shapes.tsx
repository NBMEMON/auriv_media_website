'use client'

import { motion } from 'framer-motion'

interface FloatingShapesProps {
  className?: string
  variant?: 'default' | 'sparse'
}

export function FloatingShapes({ className = '', variant = 'default' }: FloatingShapesProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Circle top-left */}
      <motion.div
        className="absolute top-[10%] left-[5%] w-16 h-16 rounded-full border border-primary/10"
        animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      {/* Small dot */}
      <motion.div
        className="absolute top-[20%] right-[10%] w-3 h-3 rounded-full bg-primary/20"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      {/* Triangle shape */}
      <motion.div
        className="absolute bottom-[15%] left-[8%] w-0 h-0"
        style={{
          borderLeft: '12px solid transparent',
          borderRight: '12px solid transparent',
          borderBottom: '20px solid rgba(147, 51, 234, 0.1)',
        }}
        animate={{ y: [5, -10, 5], rotate: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      {variant === 'default' && (
        <>
          {/* Large circle */}
          <motion.div
            className="absolute top-[50%] right-[3%] w-24 h-24 rounded-full border border-primary/5"
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          {/* Dots bottom right */}
          <motion.div
            className="absolute bottom-[25%] right-[15%] w-2 h-2 rounded-full bg-primary/15"
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-[35%] left-[15%] w-2 h-2 rounded-full bg-primary/10"
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </>
      )}
    </div>
  )
}

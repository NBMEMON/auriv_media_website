'use client'

import { motion } from 'framer-motion'

export function CTABackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 400" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        {/* Geometric grid pattern */}
        <motion.circle
          cx="100" cy="100" r="80" stroke="#9333EA" strokeWidth="0.5" opacity="0.1"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.circle
          cx="1100" cy="300" r="120" stroke="#5B21B6" strokeWidth="0.5" opacity="0.08"
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.circle
          cx="600" cy="50" r="40" stroke="#9333EA" strokeWidth="0.5" opacity="0.1"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.circle
          cx="900" cy="350" r="60" stroke="#5B21B6" strokeWidth="0.5" opacity="0.06"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        {/* Dots pattern */}
        {[200, 400, 600, 800, 1000].map((x) => (
          <motion.circle
            key={x}
            cx={x} cy="200" r="2" fill="#9333EA" opacity="0.15"
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3 + (x % 3), repeat: Infinity }}
          />
        ))}
      </svg>
    </div>
  )
}

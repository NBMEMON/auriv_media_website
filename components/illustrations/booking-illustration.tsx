'use client'

import { motion } from 'framer-motion'

export function BookingIllustration() {
  return (
    <div className="relative w-full max-w-xs mx-auto">
      <svg viewBox="0 0 300 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <defs>
          <linearGradient id="bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B21B6" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>

        {/* Calendar base */}
        <motion.rect
          x="40" y="40" width="220" height="200" rx="16"
          className="fill-surface stroke-border"
          strokeWidth="1.5"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* Calendar header */}
        <motion.rect
          x="40" y="40" width="220" height="50" rx="16"
          fill="url(#bookGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
        <rect x="40" y="74" width="220" height="16" fill="url(#bookGrad)" />

        {/* Calendar dots for days */}
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4, 5, 6].map((col) => (
            <motion.circle
              key={`${row}-${col}`}
              cx={70 + col * 28}
              cy={115 + row * 24}
              r="4"
              className="fill-muted/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2, delay: 0.4 + (row * 7 + col) * 0.02 }}
            />
          ))
        )}

        {/* Highlighted day */}
        <motion.circle
          cx={70 + 3 * 28}
          cy={115 + 2 * 24}
          r="10"
          fill="url(#bookGrad)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 1 }}
        />

        {/* Chat bubble */}
        <motion.g
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <rect x="180" y="180" width="100" height="60" rx="12" fill="#25D366" fillOpacity="0.15" stroke="#25D366" strokeWidth="1.5" />
          <path d="M200 230 L195 245 L210 230" fill="#25D366" fillOpacity="0.15" stroke="#25D366" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Chat lines */}
          <rect x="195" y="195" width="60" height="4" rx="2" fill="#25D366" fillOpacity="0.4" />
          <rect x="195" y="205" width="45" height="4" rx="2" fill="#25D366" fillOpacity="0.3" />
          <rect x="195" y="215" width="55" height="4" rx="2" fill="#25D366" fillOpacity="0.2" />
        </motion.g>

        {/* Floating decorative dots */}
        <motion.circle
          cx="25" cy="80" r="3" fill="#9333EA" opacity="0.3"
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.circle
          cx="285" cy="120" r="2" fill="#5B21B6" opacity="0.2"
          animate={{ y: [2, -4, 2] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </svg>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        {/* Background glow */}
        <defs>
          <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B21B6" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
          <linearGradient id="heroGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5B21B6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Rising bars chart */}
        <motion.rect
          x="80" y="280" width="50" height="80" rx="8"
          fill="url(#heroGrad2)" stroke="url(#heroGrad1)" strokeWidth="1.5"
          initial={{ height: 0, y: 360 }}
          animate={{ height: 80, y: 280 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <motion.rect
          x="150" y="220" width="50" height="140" rx="8"
          fill="url(#heroGrad2)" stroke="url(#heroGrad1)" strokeWidth="1.5"
          initial={{ height: 0, y: 360 }}
          animate={{ height: 140, y: 220 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
        <motion.rect
          x="220" y="180" width="50" height="180" rx="8"
          fill="url(#heroGrad2)" stroke="url(#heroGrad1)" strokeWidth="1.5"
          initial={{ height: 0, y: 360 }}
          animate={{ height: 180, y: 180 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
        <motion.rect
          x="290" y="120" width="50" height="240" rx="8"
          fill="url(#heroGrad1)" fillOpacity="0.3" stroke="url(#heroGrad1)" strokeWidth="1.5"
          initial={{ height: 0, y: 360 }}
          animate={{ height: 240, y: 120 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />
        <motion.rect
          x="360" y="80" width="50" height="280" rx="8"
          fill="url(#heroGrad1)" fillOpacity="0.4" stroke="url(#heroGrad1)" strokeWidth="2"
          initial={{ height: 0, y: 360 }}
          animate={{ height: 280, y: 80 }}
          transition={{ duration: 0.8, delay: 1 }}
        />

        {/* Trend line */}
        <motion.path
          d="M105 270 L175 200 L245 165 L315 110 L385 60"
          stroke="url(#heroGrad1)" strokeWidth="3" strokeLinecap="round" fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        />

        {/* Orbiting circles */}
        <motion.circle
          cx="385" cy="60" r="8" fill="#9333EA"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 2 }}
        />
        <motion.circle
          cx="385" cy="60" r="16" stroke="#9333EA" strokeWidth="1" fill="none" opacity="0.4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 2.2 }}
        />

        {/* Decorative dots */}
        <motion.circle
          cx="50" cy="150" r="4" fill="#9333EA" opacity="0.3"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.circle
          cx="440" cy="200" r="6" fill="#5B21B6" opacity="0.2"
          animate={{ y: [5, -5, 5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.circle
          cx="420" cy="320" r="3" fill="#9333EA" opacity="0.4"
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </svg>
    </div>
  )
}

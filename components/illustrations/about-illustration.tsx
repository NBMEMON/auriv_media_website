'use client'

import { motion } from 'framer-motion'

export function AboutIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <defs>
          <linearGradient id="aboutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B21B6" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>

        {/* Central brain/AI node */}
        <motion.circle
          cx="200" cy="150" r="45"
          fill="url(#aboutGrad)" fillOpacity="0.1"
          stroke="url(#aboutGrad)" strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        />
        <motion.circle
          cx="200" cy="150" r="25"
          fill="url(#aboutGrad)" fillOpacity="0.2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        />

        {/* AI sparkle in center */}
        <motion.path
          d="M200 135 L203 145 L213 148 L203 151 L200 161 L197 151 L187 148 L197 145Z"
          fill="#9333EA"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        />

        {/* Connected nodes */}
        {[
          { cx: 80, cy: 80, delay: 0.6 },
          { cx: 320, cy: 80, delay: 0.7 },
          { cx: 80, cy: 220, delay: 0.8 },
          { cx: 320, cy: 220, delay: 0.9 },
          { cx: 200, cy: 40, delay: 1.0 },
          { cx: 200, cy: 260, delay: 1.1 },
        ].map((node, i) => (
          <motion.g key={i}>
            <motion.line
              x1="200" y1="150" x2={node.cx} y2={node.cy}
              stroke="#9333EA" strokeWidth="1" strokeDasharray="4 4" opacity="0.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: node.delay }}
            />
            <motion.circle
              cx={node.cx} cy={node.cy} r="12"
              className="fill-surface"
              stroke="#9333EA" strokeWidth="1.5" opacity="0.6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: node.delay + 0.2 }}
            />
            <motion.circle
              cx={node.cx} cy={node.cy} r="5"
              fill="url(#aboutGrad)" fillOpacity="0.4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2, delay: node.delay + 0.3 }}
            />
          </motion.g>
        ))}

        {/* Floating dots */}
        <motion.circle
          cx="50" cy="150" r="3" fill="#9333EA" opacity="0.2"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.circle
          cx="350" cy="150" r="4" fill="#5B21B6" opacity="0.15"
          animate={{ y: [3, -3, 3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </svg>
    </div>
  )
}

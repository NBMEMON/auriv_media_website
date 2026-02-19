import { type Variants } from 'framer-motion'

export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export const hoverLift = {
  y: -6,
  transition: { duration: 0.3, ease: 'easeOut' as const },
}

export const hoverGlow = {
  boxShadow: '0 0 20px rgba(147, 51, 234, 0.3)',
  transition: { duration: 0.3, ease: 'easeOut' as const },
}

export const buttonHover = {
  scale: 1.02,
  boxShadow: '0 0 25px rgba(147, 51, 234, 0.4)',
  transition: { duration: 0.2, ease: 'easeOut' as const },
}

export const buttonTap = {
  scale: 0.98,
}

export const viewportConfig = {
  once: true,
  margin: '-50px',
  amount: 0.2 as const,
}

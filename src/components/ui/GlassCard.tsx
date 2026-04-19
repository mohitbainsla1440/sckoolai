'use client'
import { motion } from 'framer-motion'
import { scaleIn } from '@/lib/animations'

interface Props {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: 'purple' | 'blue' | 'green'
  delay?: number
}

const glowColors = {
  purple: 'rgba(167,139,250,0.4)',
  blue: 'rgba(56,189,248,0.4)',
  green: 'rgba(52,211,153,0.4)',
}

export function GlassCard({ children, className = '', hover = true, glow, delay = 0 }: Props) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      custom={delay}
      whileHover={
        hover
          ? {
              scale: 1.02,
              boxShadow: glow
                ? `0 0 32px ${glowColors[glow]}`
                : '0 0 32px rgba(167,139,250,0.2)',
            }
          : undefined
      }
      transition={{ duration: 0.3 }}
      className={`rounded-2xl border border-white/[0.08] bg-white/[0.05] backdrop-blur-xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}

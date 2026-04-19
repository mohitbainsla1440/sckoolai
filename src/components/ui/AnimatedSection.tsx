'use client'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

interface Props {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function AnimatedSection({ children, className = '', delay = 0 }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  )
}

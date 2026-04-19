'use client'
import { motion } from 'framer-motion'

interface Props {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  'aria-label'?: string
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export function GradientButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  'aria-label': ariaLabel,
}: Props) {
  const base = `inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 ${sizes[size]} ${className}`
  const primary = 'bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:opacity-90 hover:scale-105'
  const outline = 'border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:scale-105 backdrop-blur-sm'
  const cls = `${base} ${variant === 'primary' ? primary : outline}`

  if (href) {
    return (
      <motion.a href={href} className={cls} whileTap={{ scale: 0.97 }} aria-label={ariaLabel}>
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button onClick={onClick} className={cls} whileTap={{ scale: 0.97 }} aria-label={ariaLabel}>
      {children}
    </motion.button>
  )
}

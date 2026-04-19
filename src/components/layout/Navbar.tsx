'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { GradientText } from '@/components/ui/GradientText'

const links = [
  { label: 'Home', href: '#' },
  { label: 'Apps', href: '#apps' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex h-16 items-center justify-between">
        <a href="#" className="text-xl font-black tracking-tight text-white" aria-label="Sckool AI home">
          Sckool<GradientText>AI</GradientText>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <GradientButton
            href="https://github.com/mohitbainsla1440/mathworld-ai"
            size="sm"
            aria-label="Try MathWorld AI on GitHub"
          >
            Try MathWorld AI
          </GradientButton>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-black/80 backdrop-blur-xl border-b border-white/5 px-4 py-4 flex flex-col gap-4"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
            <GradientButton href="https://github.com/mohitbainsla1440/mathworld-ai" size="sm">
              Try MathWorld AI
            </GradientButton>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

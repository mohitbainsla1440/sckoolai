'use client'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { GradientText } from '@/components/ui/GradientText'
import { Badge } from '@/components/ui/Badge'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { SITE } from '@/lib/constants'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl animate-[glow-pulse_4s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl animate-[glow-pulse_4s_ease-in-out_infinite_1s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-green-600/15 blur-3xl animate-[glow-pulse_4s_ease-in-out_infinite_2s]" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6"
      >
        <motion.div variants={fadeUp} custom={0}>
          <Badge variant="new">Now Live — MathWorld AI</Badge>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          custom={0.1}
          className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none"
        >
          <GradientText gradient="purple-blue">AI-Powered</GradientText>
          <br />
          Learning
          <br />
          for Every Child
        </motion.h1>

        <motion.p variants={fadeUp} custom={0.2} className="max-w-2xl text-lg md:text-xl text-slate-400">
          {SITE.description}
        </motion.p>

        <motion.div variants={fadeUp} custom={0.3} className="flex flex-wrap gap-4 justify-center">
          <GradientButton href="#apps" size="lg" variant="primary" aria-label="Explore our apps">
            Explore Our Apps
          </GradientButton>
          <GradientButton href={SITE.github} size="lg" variant="outline" aria-label="View on GitHub">
            View on GitHub
          </GradientButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 animate-bounce"
        aria-hidden="true"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  )
}

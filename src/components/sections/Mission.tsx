'use client'
import { motion } from 'framer-motion'
import { GradientText } from '@/components/ui/GradientText'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { fadeUp, staggerContainer } from '@/lib/animations'

const stats = [
  { value: '1', label: 'App Live' },
  { value: '∞', label: 'Kids Can Learn' },
  { value: '0', label: 'Excuses Needed' },
]

export function Mission() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <AnimatedSection>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-tight mb-6">
            &ldquo;Every child deserves a brilliant tutor.
            <br />
            <GradientText gradient="purple-blue">We&apos;re making that possible with AI.&rdquo;</GradientText>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
            Built by Mohit Bainsla — a developer passionate about making quality education accessible to every
            kid, everywhere. Sckool AI is on a mission to put an AI tutor in every child&apos;s pocket.
          </p>
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-3 gap-8"
        >
          {stats.map((s, i) => (
            <motion.div key={s.label} variants={fadeUp} custom={i * 0.1} className="text-center">
              <div className="text-5xl md:text-6xl font-black text-white mb-2">
                <GradientText>{s.value}</GradientText>
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

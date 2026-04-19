'use client'
import { Brain, User, TrendingUp, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientText } from '@/components/ui/GradientText'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Tutoring',
    description: 'Claude & OpenAI under the hood — real intelligence, not scripts.',
  },
  {
    icon: User,
    title: 'Designed for Kids',
    description: 'Simple interfaces, encouraging feedback, age-appropriate content.',
  },
  {
    icon: TrendingUp,
    title: 'Personalized Learning',
    description: "Adapts to each child's pace and learning style.",
  },
  {
    icon: Zap,
    title: 'Instant Explanations',
    description: 'No waiting — step-by-step answers in seconds.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why <GradientText>Sckool AI</GradientText>?
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <GlassCard key={f.title} hover glow="blue" delay={i * 0.1}>
              <f.icon className="h-8 w-8 text-purple-400 mb-4" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

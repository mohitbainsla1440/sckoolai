'use client'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientText } from '@/components/ui/GradientText'
import { Badge } from '@/components/ui/Badge'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { APPS, SITE } from '@/lib/constants'

export function ComingSoon() {
  const upcoming = APPS.filter((a) => a.status === 'coming-soon')

  return (
    <section id="coming-soon" className="py-24 px-4 sm:px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <GradientText gradient="blue-green">Coming Soon</GradientText>
          </h2>
          <p className="text-slate-400 text-lg">The next generation of AI learning apps.</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {upcoming.map((app, i) => (
            <GlassCard key={app.id} hover={false} delay={i * 0.1} className="opacity-70">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <span className="text-2xl" aria-hidden="true">🔜</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{app.name}</h3>
                  <Badge variant="coming-soon">Coming Soon</Badge>
                </div>
              </div>
              <p className="text-slate-400 text-sm">{app.description}</p>
            </GlassCard>
          ))}
        </div>

        <AnimatedSection className="max-w-xl mx-auto text-center">
          <p className="text-slate-300 mb-4">Be the first to know when the next app launches →</p>
          <form
            action={`https://formsubmit.co/${SITE.email}`}
            method="POST"
            className="flex flex-col sm:flex-row gap-3"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="email"
              name="email"
              required
              placeholder="your@email.com"
              aria-label="Email address"
              className="flex-1 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-purple-500/50 transition-colors"
            />
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </form>
        </AnimatedSection>
      </div>
    </section>
  )
}

'use client'
import Image from 'next/image'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientButton } from '@/components/ui/GradientButton'
import { GradientText } from '@/components/ui/GradientText'
import { Badge } from '@/components/ui/Badge'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { APPS } from '@/lib/constants'

export function AppsShowcase() {
  return (
    <section id="apps" className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <GradientText>Apps</GradientText>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            AI-powered learning experiences built for curious kids.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {APPS.map((app, i) => (
            <GlassCard key={app.id} hover glow="purple" delay={i * 0.1}>
              <div className="flex items-start gap-4 mb-4">
                <div className="relative h-16 w-16 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                  <Image src={app.icon} alt={`${app.name} icon`} fill className="object-cover" unoptimized />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-xl font-semibold text-white">{app.name}</h3>
                    <Badge variant={app.status === 'live' ? 'live' : 'coming-soon'}>
                      {app.status === 'live' ? 'Live' : 'Coming Soon'}
                    </Badge>
                  </div>
                  <GradientText
                    gradient={app.accentColor.includes('green') ? 'blue-green' : 'purple-blue'}
                    className="text-sm font-medium"
                  >
                    {app.tagline}
                  </GradientText>
                </div>
              </div>

              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{app.description}</p>

              <ul className="space-y-1.5 mb-5">
                {app.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="text-purple-400" aria-hidden="true">✦</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-5">
                {app.platforms.map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-white/5 border border-white/10 px-3 py-0.5 text-xs text-slate-400"
                  >
                    {p}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {app.downloadUrl && (
                  <GradientButton href={app.downloadUrl} size="sm" variant="primary">
                    Download
                  </GradientButton>
                )}
                {app.githubUrl && (
                  <GradientButton href={app.githubUrl} size="sm" variant="outline">
                    View on GitHub
                  </GradientButton>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

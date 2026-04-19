import { GitBranch, Mail } from 'lucide-react'
import { GradientText } from '@/components/ui/GradientText'
import { SITE } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent mb-12" aria-hidden="true" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-xl font-black tracking-tight text-white mb-2">
              Sckool<GradientText>AI</GradientText>
            </div>
            <p className="text-sm text-slate-400">{SITE.tagline}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2">
              {[['Home', '#'], ['Apps', '#apps'], ['About', '#about'], ['Contact', '#contact']].map(
                ([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                      {label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-widest">Connect</h3>
            <div className="flex gap-4">
              <a href={SITE.github} aria-label="GitHub" className="text-slate-400 hover:text-white transition-colors">
                <GitBranch size={20} />
              </a>
              <a href={`mailto:${SITE.email}`} aria-label="Email" className="text-slate-400 hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 text-center text-xs text-slate-500">
          © 2026 Sckool AI · Built with ❤️ for kids
        </p>
      </div>
    </footer>
  )
}

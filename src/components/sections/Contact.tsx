import { GitBranch, Mail } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { GradientText } from '@/components/ui/GradientText'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SITE } from '@/lib/constants'

export function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto text-center">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Have an idea? <GradientText>Let&apos;s talk.</GradientText>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Want to collaborate or have feedback? Reach out anytime.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <GradientButton href={`mailto:${SITE.email}`} size="md" variant="primary" aria-label="Send email">
              <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
              Send a Message
            </GradientButton>
            <GradientButton href={SITE.github} size="md" variant="outline" aria-label="View GitHub">
              <GitBranch className="mr-2 h-4 w-4" aria-hidden="true" />
              GitHub
            </GradientButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

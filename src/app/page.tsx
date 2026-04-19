import { Hero } from '@/components/sections/Hero'
import { AppsShowcase } from '@/components/sections/AppsShowcase'
import { Features } from '@/components/sections/Features'
import { Mission } from '@/components/sections/Mission'
import { ComingSoon } from '@/components/sections/ComingSoon'
import { Contact } from '@/components/sections/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <AppsShowcase />
      <Features />
      <Mission />
      <ComingSoon />
      <Contact />
    </main>
  )
}

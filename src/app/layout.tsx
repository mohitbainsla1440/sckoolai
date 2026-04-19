import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk-var' })

export const metadata: Metadata = {
  title: { default: 'Sckool AI — AI Learning Apps for Kids', template: '%s | Sckool AI' },
  description:
    'We build AI learning apps that make education magical for kids. From math to science — powered by AI, designed for children.',
  keywords: ['AI learning app for kids', 'math app for kids', 'AI tutor children', 'MathWorld AI', 'educational AI app'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#0a0a0f] text-white antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}

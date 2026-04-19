import { Metadata } from 'next'
import { SITE } from './constants'

export const defaultMetadata: Metadata = {
  title: { default: 'Sckool AI — AI Learning Apps for Kids', template: '%s | Sckool AI' },
  description: SITE.description,
  keywords: ['AI learning app for kids', 'math app for kids', 'AI tutor children', 'MathWorld AI', 'educational AI app', 'kids learning app India'],
  authors: [{ name: 'Mohit Bainsla' }],
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: `${SITE.url}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', site: SITE.twitter },
  robots: { index: true, follow: true },
}

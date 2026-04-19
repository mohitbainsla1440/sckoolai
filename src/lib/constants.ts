import { App } from '@/types'

export const APPS: App[] = [
  {
    id: 'mathworld-ai',
    name: 'MathWorld AI',
    tagline: 'Your AI Math Tutor',
    description: 'Step-by-step AI explanations for any math problem. Built for kids who want to understand, not just get answers.',
    features: ['Instant problem solving', 'Step-by-step explanations', 'Personalized learning plans', 'AI Tutor & Question Bank'],
    status: 'live',
    platforms: ['Android'],
    icon: '/apps/mathworld-ai.png',
    accentColor: 'from-purple-500 to-blue-500',
    githubUrl: 'https://github.com/mohitbainsla1440/mathworld-ai',
  },
  {
    id: 'science-ai',
    name: 'ScienceWorld AI',
    tagline: 'Explore the Universe with AI',
    description: 'Interactive AI-powered science experiments and explanations for curious young minds.',
    features: ['Virtual experiments', 'AI explanations', 'Quiz mode', 'Visual learning'],
    status: 'coming-soon',
    platforms: ['Android', 'iOS'],
    icon: '/apps/science-ai.png',
    accentColor: 'from-blue-500 to-green-500',
  },
]

export const SITE = {
  name: 'Sckool AI',
  tagline: 'AI-Powered Learning for Every Child',
  description: 'We build AI learning apps that make education magical for kids. From math to science — powered by AI, designed for children.',
  url: 'https://sckoolai.com',
  twitter: '@sckoolai',
  github: 'https://github.com/mohitbainsla1440',
  email: 'mohit.singh010491@gmail.com',
}

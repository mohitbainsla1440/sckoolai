export interface App {
  id: string
  name: string
  tagline: string
  description: string
  features: string[]
  status: 'live' | 'coming-soon'
  platforms: string[]
  icon: string
  accentColor: string
  downloadUrl?: string
  githubUrl?: string
}

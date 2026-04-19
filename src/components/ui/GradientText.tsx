interface Props {
  children: React.ReactNode
  gradient?: 'purple-blue' | 'blue-green' | 'purple-green'
  className?: string
}

const gradients = {
  'purple-blue': 'from-purple-400 to-blue-400',
  'blue-green': 'from-blue-400 to-green-400',
  'purple-green': 'from-purple-400 to-green-400',
}

export function GradientText({ children, gradient = 'purple-blue', className = '' }: Props) {
  return (
    <span className={`bg-gradient-to-r ${gradients[gradient]} bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  )
}

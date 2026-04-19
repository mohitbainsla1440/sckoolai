interface Props {
  children: React.ReactNode
  variant: 'live' | 'coming-soon' | 'new'
}

export function Badge({ children, variant }: Props) {
  if (variant === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 border border-green-500/20 px-3 py-1 text-xs font-medium text-green-400 tracking-widest uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
        {children}
      </span>
    )
  }
  if (variant === 'new') {
    return (
      <span className="inline-flex items-center rounded-full bg-purple-500/10 border border-purple-500/20 px-3 py-1 text-xs font-medium text-purple-400 tracking-widest uppercase">
        {children}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-slate-400 tracking-widest uppercase">
      {children}
    </span>
  )
}

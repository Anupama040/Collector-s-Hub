interface Props {
  title: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, message, actionLabel, onAction }: Props) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 border border-dashed border-line rounded-card bg-card/50">
      <div className="w-12 h-12 rounded-full border border-line flex items-center justify-center mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-inkSoft">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M9 9h.01M15 9h.01M9.5 15.5c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1" />
        </svg>
      </div>
      <h3 className="font-display text-lg text-ink mb-1">{title}</h3>
      <p className="text-sm text-inkSoft max-w-sm">{message}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-secondary mt-5">
          {actionLabel}
        </button>
      )}
    </div>
  )
}

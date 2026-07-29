interface Props {
  message?: string
  onRetry: () => void
}

export function ErrorState({ message = 'This couldn\'t be loaded.', onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 border border-seal/30 rounded-card bg-seal/5">
      <div className="w-12 h-12 rounded-full border border-seal/40 flex items-center justify-center mb-4">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-seal">
          <path d="M12 9v4M12 17h.01" />
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        </svg>
      </div>
      <h3 className="font-display text-lg text-ink mb-1">Something went wrong</h3>
      <p className="text-sm text-inkSoft max-w-sm mb-5">{message}</p>
      <button onClick={onRetry} className="btn-primary">
        Try again
      </button>
    </div>
  )
}

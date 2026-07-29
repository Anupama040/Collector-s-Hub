import { useApp } from '../../context/AppContext'

const toneStyles: Record<string, string> = {
  success: 'border-verdigris/40 bg-verdigris text-wall',
  error: 'border-seal/40 bg-seal text-wall',
  info: 'border-line bg-ink text-wall',
}

export function ToastStack() {
  const { toasts, dismissToast } = useApp()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 items-center w-full px-4 sm:px-0 sm:w-auto">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`${toneStyles[toast.tone]} border rounded-card shadow-lift px-4 py-2.5 text-sm font-medium flex items-center gap-3 w-full sm:w-auto justify-between animate-[fadeIn_0.15s_ease-out]`}
        >
          <span>{toast.text}</span>
          <button onClick={() => dismissToast(toast.id)} aria-label="Dismiss" className="opacity-70 hover:opacity-100">
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}

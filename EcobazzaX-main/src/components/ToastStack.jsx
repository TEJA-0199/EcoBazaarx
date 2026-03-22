import { useApp } from '../hooks/useApp'

function tone(type) {
  if (type === 'success') return 'bg-eco-highlight text-eco-bg'
  if (type === 'error') return 'bg-eco-primary text-eco-bg'
  return 'bg-eco-hover text-eco-bg'
}

export function ToastStack() {
  const { state, dispatch } = useApp()
  const toasts = state.ui.toasts

  if (!toasts.length) return null

  return (
    <div className="fixed right-4 top-4 z-[60] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-sm shadow-soft animate-slideUp ${tone(
            t.type,
          )}`}
        >
          <div className="min-w-0">
            <div className="line-clamp-2">{t.message}</div>
          </div>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => dispatch({ type: 'TOAST_DISMISS', payload: { id: t.id } })}
            className="rounded-lg bg-eco-bg/15 px-2 py-1 text-xs font-semibold transition-colors duration-300 hover:bg-eco-bg/25"
          >
            Close
          </button>
        </div>
      ))}
    </div>
  )
}


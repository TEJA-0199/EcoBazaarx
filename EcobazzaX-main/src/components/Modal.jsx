import { useEffect } from 'react'

export function Modal({ open, title, children, onClose, closing = false }) {
  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 md:items-center">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className={`absolute inset-0 bg-eco-primary/40 transition-opacity duration-300 ${
          closing ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Dialog'}
        className={`relative w-full max-w-lg overflow-hidden rounded-xl bg-eco-bg shadow-soft ${
          closing ? 'animate-fadeScaleOut' : 'animate-fadeScaleIn'
        }`}
      >
        {title ? (
          <div className="border-b border-eco-section/70 px-5 py-4">
            <div className="text-sm font-semibold text-eco-primary">{title}</div>
          </div>
        ) : null}
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  )
}


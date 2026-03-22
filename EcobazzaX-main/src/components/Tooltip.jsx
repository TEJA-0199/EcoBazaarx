import { useId, useState } from 'react'

export function Tooltip({ content, children }) {
  const id = useId()
  const [open, setOpen] = useState(false)

  if (!content) return children

  return (
    <span className="relative inline-flex">
      <span
        aria-describedby={id}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {children}
      </span>
      {open ? (
        <span
          id={id}
          role="tooltip"
          className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-max max-w-[240px] -translate-x-1/2 rounded-xl bg-eco-primary px-3 py-2 text-xs text-eco-bg shadow-soft animate-fadeScaleIn"
        >
          {content}
        </span>
      ) : null}
    </span>
  )
}


import { createElement } from 'react'

export function Button({
  as = 'button',
  variant = 'primary',
  className = '',
  disabled,
  ...props
}) {
  const base =
    'tap-highlight-none inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 focus-ring active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60'

  const variants = {
    primary: 'bg-eco-primary text-eco-bg shadow-softSm hover:bg-eco-hover hover:shadow-soft',
    subtle: 'bg-eco-section/40 text-eco-primary hover:bg-eco-section/55',
    ghost: 'bg-transparent text-eco-primary hover:bg-eco-section/35',
    danger: 'bg-eco-hover text-eco-bg hover:bg-eco-primary',
  }

  const mergedClassName = `${base} ${variants[variant] || variants.primary} ${className}`
  const extra = typeof as === 'string' && as === 'button' ? { disabled } : {}
  return createElement(as, { className: mergedClassName, ...extra, ...props })
}


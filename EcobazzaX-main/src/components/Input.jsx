export function Input({
  label,
  hint,
  error,
  className = '',
  inputClassName = '',
  ...props
}) {
  return (
    <label className={`block ${className}`}>
      {label ? <div className="mb-1 text-sm font-medium text-eco-primary">{label}</div> : null}
      <input
        className={`w-full rounded-xl border border-eco-section bg-eco-bg/70 px-3 py-2 text-sm text-eco-primary shadow-softSm transition-all duration-300 placeholder:text-eco-primary/55 focus:border-eco-highlight focus:ring-2 focus:ring-eco-highlight/30 ${inputClassName}`}
        {...props}
      />
      {error ? (
        <div className="mt-1 text-xs font-medium text-eco-hover">{error}</div>
      ) : hint ? (
        <div className="mt-1 text-xs text-eco-primary/70">{hint}</div>
      ) : null}
    </label>
  )
}


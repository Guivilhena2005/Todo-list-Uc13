
const VARIANTES = {
  primary:
    'bg-primary text-on-surface shadow-md enabled:hover:bg-primary-pressed enabled:active:shadow-pressed enabled:active:translate-y-0.5',
  secondary:
    'bg-secondary text-on-surface shadow-md enabled:active:shadow-pressed enabled:active:translate-y-0.5',
  ghost:
    'bg-transparent text-on-surface-muted enabled:hover:bg-surface enabled:hover:text-on-surface',
  danger:
    'bg-danger text-on-surface shadow-md enabled:active:shadow-pressed enabled:active:translate-y-0.5',
}

const TAMANHOS = {
  sm: 'px-3.5 py-1.5 text-sm',
  md: 'px-3.5 py-1.5 text-sm',
  lg: 'px-3.5 py-1.5 text-sm',
}

function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={
        'inline-flex items-center justify-center gap-2 font-display font-medium rounded-full cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed ' +
        VARIANTES[variant] +
        ' ' +
        TAMANHOS[size] +
        ' ' +
        className
      }
      {...props}
    >
      {children}
    </button>
  )
}

export { Button }

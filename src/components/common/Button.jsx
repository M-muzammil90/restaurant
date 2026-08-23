// ─── Button Component ─────────────────────────────────────────────────────────
import { Loader2 } from 'lucide-react'

const variants = {
  primary:   'bg-primary text-white hover:bg-primary-dark active:scale-95 shadow-md hover:shadow-lg',
  secondary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white active:scale-95',
  dark:      'bg-secondary text-white hover:bg-secondary/80 active:scale-95',
  ghost:     'bg-transparent text-primary hover:bg-primary/10 active:scale-95',
  danger:    'bg-error text-white hover:bg-red-700 active:scale-95',
  white:     'bg-white text-secondary hover:bg-surface-alt active:scale-95 shadow-sm',
}

const sizes = {
  sm:  'px-4 py-2 text-sm rounded-md',
  md:  'px-6 py-3 text-sm rounded-lg',
  lg:  'px-8 py-4 text-base rounded-xl',
  xl:  'px-10 py-5 text-lg rounded-xl',
  icon:'p-2.5 rounded-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  leftIcon,
  rightIcon,
  ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium transition-smooth focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none'
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  )
}

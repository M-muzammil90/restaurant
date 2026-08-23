// ─── Badge ────────────────────────────────────────────────────────────────────
const variants = {
  primary:  'bg-primary/10  text-primary border border-primary/20',
  success:  'bg-green-50    text-green-700 border border-green-200',
  warning:  'bg-amber-50    text-amber-700 border border-amber-200',
  error:    'bg-red-50      text-red-600   border border-red-200',
  dark:     'bg-secondary   text-white',
  new:      'bg-primary     text-white',
}

export default function Badge({ children, variant = 'primary', className = '' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

// ─── Rating Component ─────────────────────────────────────────────────────────
import { Star } from 'lucide-react'

export default function Rating({ value = 0, count, size = 14, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(value) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 fill-gray-100'}
        />
      ))}
      {count !== undefined && (
        <span className="text-xs text-text-muted ml-1">({count})</span>
      )}
    </div>
  )
}

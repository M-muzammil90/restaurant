// ─── Breadcrumb ───────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            {idx < items.length - 1 ? (
              <>
                <Link
                  to={item.path}
                  className="text-text-muted hover:text-primary transition-smooth"
                >
                  {item.label}
                </Link>
                <ChevronRight size={14} className="text-text-muted/50" />
              </>
            ) : (
              <span className="text-secondary font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

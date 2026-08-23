import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SectionHeader({
  title,
  subtitle,
  image,
  link = '/menu',
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      
      <div className="flex items-center gap-3">
        {image && (
          <img
            src={image}
            alt=""
            className="h-12 w-12 object-contain"
          />
        )}

        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-secondary">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-sm text-gray-500">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <Link
        to={link}
        className="hidden sm:flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
      >
        View All
        <ArrowRight size={16} />
      </Link>
    </div>
  )
}
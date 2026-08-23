// ─── SectionHeading ───────────────────────────────────────────────────────────
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,   // for dark backgrounds
  className = '',
}) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-primary mb-3">
          <span className="inline-block w-6 h-px bg-primary" />
          {eyebrow}
          <span className="inline-block w-6 h-px bg-primary" />
        </span>
      )}
      {title && (
        <h2 className={`text-section font-bold leading-tight ${light ? 'text-white' : 'text-secondary'}`}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p className={`mt-4 text-subheading max-w-2xl ${centered ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-text-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

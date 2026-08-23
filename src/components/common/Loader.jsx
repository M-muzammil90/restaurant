// ─── Loader ───────────────────────────────────────────────────────────────────
export default function Loader({ fullPage = false, size = 'md' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }

  const spinner = (
    <div
      className={`${sizes[size]} rounded-full border-2 border-primary/20 border-t-primary animate-spin`}
      role="status"
      aria-label="Loading"
    />
  )

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-[250] flex items-center justify-center bg-bg">
        <div className="flex flex-col items-center gap-4">
          {spinner}
          <p className="text-sm text-text-muted">Loading…</p>
        </div>
      </div>
    )
  }

  return <div className="flex items-center justify-center py-12">{spinner}</div>
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
import Button from './Button'

export default function EmptyState({ icon, title, description, action, actionLabel }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-6">
      {icon && (
        <div className="w-20 h-20 rounded-full bg-surface-alt flex items-center justify-center mb-6 text-3xl">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-secondary mb-2">{title}</h3>
      {description && (
        <p className="text-text-muted max-w-xs mb-6">{description}</p>
      )}
      {action && (
        <Button onClick={action}>{actionLabel ?? 'Go Back'}</Button>
      )}
    </div>
  )
}

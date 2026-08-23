// ─── Form Input Components ────────────────────────────────────────────────────
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

const baseInput =
  'w-full px-4 py-3 rounded-xl border border-border bg-surface text-secondary placeholder:text-text-muted/60 transition-smooth focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary disabled:opacity-50 disabled:bg-surface-alt text-sm'

const errorClass = 'border-error focus:ring-error/30 focus:border-error'

export function Input({ label, error, hint, className = '', required, ...props }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-secondary">
          {label}{required && <span className="text-error ml-0.5">*</span>}
        </label>
      )}
      <input className={`${baseInput} ${error ? errorClass : ''}`} {...props} />
      {error && <p className="text-xs text-error">{error}</p>}
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  )
}

export function PasswordInput({ label, error, hint, className = '', required, ...props }) {
  const [show, setShow] = useState(false)
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-secondary">
          {label}{required && <span className="text-error ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          className={`${baseInput} pr-12 ${error ? errorClass : ''}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-secondary transition-smooth"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && <p className="text-xs text-error">{error}</p>}
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  )
}

export function Select({ label, error, className = '', required, children, ...props }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-secondary">
          {label}{required && <span className="text-error ml-0.5">*</span>}
        </label>
      )}
      <select className={`${baseInput} cursor-pointer ${error ? errorClass : ''}`} {...props}>
        {children}
      </select>
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  )
}

export function Textarea({ label, error, className = '', required, rows = 4, ...props }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-secondary">
          {label}{required && <span className="text-error ml-0.5">*</span>}
        </label>
      )}
      <textarea rows={rows} className={`${baseInput} resize-none ${error ? errorClass : ''}`} {...props} />
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  )
}

export function Checkbox({ label, error, className = '', ...props }) {
  return (
    <label className={`flex items-start gap-3 cursor-pointer ${className}`}>
      <input
        type="checkbox"
        className="w-4 h-4 mt-0.5 rounded border-border text-primary accent-[var(--color-primary)] cursor-pointer"
        {...props}
      />
      {label && <span className="text-sm text-text-muted leading-snug">{label}</span>}
      {error && <p className="text-xs text-error mt-0.5">{error}</p>}
    </label>
  )
}

export function Radio({ label, className = '', ...props }) {
  return (
    <label className={`flex items-center gap-3 cursor-pointer ${className}`}>
      <input
        type="radio"
        className="w-4 h-4 border-border text-primary accent-[var(--color-primary)] cursor-pointer"
        {...props}
      />
      {label && <span className="text-sm text-secondary">{label}</span>}
    </label>
  )
}

export function SearchBar({ placeholder = 'Search…', value, onChange, onClear, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
        🔍
      </span>
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-11 pr-10 py-3 rounded-xl border border-border bg-surface text-secondary placeholder:text-text-muted/60 transition-smooth focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm"
      />
      {value && onClear && (
        <button
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-secondary transition-smooth text-sm"
        >
          ✕
        </button>
      )}
    </div>
  )
}

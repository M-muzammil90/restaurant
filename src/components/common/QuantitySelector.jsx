// ─── QuantitySelector ─────────────────────────────────────────────────────────
import { Minus, Plus } from 'lucide-react'

export default function QuantitySelector({ value, onIncrease, onDecrease, min = 1, max = 99, size = 'md' }) {
  const sm = size === 'sm'
  return (
    <div className="inline-flex items-center border border-border rounded-lg overflow-hidden">
      <button
        onClick={onDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center transition-smooth hover:bg-surface-alt disabled:opacity-30 disabled:cursor-not-allowed ${sm ? 'w-7 h-7' : 'w-9 h-9'}`}
      >
        <Minus size={sm ? 12 : 14} />
      </button>
      <span className={`border-x border-border text-center font-medium select-none ${sm ? 'w-8 text-sm' : 'w-10 text-base'}`}>
        {value}
      </span>
      <button
        onClick={onIncrease}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex items-center justify-center transition-smooth hover:bg-surface-alt disabled:opacity-30 disabled:cursor-not-allowed ${sm ? 'w-7 h-7' : 'w-9 h-9'}`}
      >
        <Plus size={sm ? 12 : 14} />
      </button>
    </div>
  )
}

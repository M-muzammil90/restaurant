// ─── Reservation CTA Section ──────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { Calendar, ShoppingBag } from 'lucide-react'
import Button from '../../../components/common/Button'

export default function ReservationCTA() {
  return (
    <section
      className="relative py-24 sm:py-32 overflow-hidden"
      aria-labelledby="reservation-cta-heading"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=1600&q=80"
          alt="Lahori Darbar elegant outdoor dining terrace at night"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-secondary/80" />
        {/* Gold gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-2 text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-5">
          <span className="w-8 h-px bg-primary" />
          Reserve Your Moment
          <span className="w-8 h-px bg-primary" />
        </span>

        <h2 id="reservation-cta-heading" className="font-display font-bold text-section text-white leading-tight mb-5">
          Make Your Dining Experience <span className="text-gold-gradient">Unforgettable</span>
        </h2>

        <p className="text-white/70 text-lg leading-relaxed mb-10">
          Whether it&apos;s a family celebration, a romantic evening, or a corporate gathering —
          Lahori Darbar is your destination for premium Pakistani dining.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="primary"
            size="xl"
            leftIcon={<Calendar size={20} />}
            onClick={() => window.location.href = '/reservation'}
          >
            Reserve a Table
          </Button>
          <Button
            variant="white"
            size="xl"
            leftIcon={<ShoppingBag size={20} />}
            onClick={() => window.location.href = '/menu'}
          >
            Order Online
          </Button>
        </div>
      </div>
    </section>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Button from '../../../components/common/Button'

export default function HeroSection() {
  const scrollDown = () => window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' })

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=1920&q=85"
          alt="Premium BBQ platter with assorted meats and sides"
          className="w-full h-full object-cover object-center scale-105"
          fetchPriority="high"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-secondary/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'both', opacity: 0 }}>
            <span className="w-6 h-px bg-primary" />
            <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
              Est. 2008 · Pakistan&apos;s Finest
            </span>
            <span className="w-6 h-px bg-primary" />
          </div>

          {/* Headline */}
          <h1
            className="text-hero text-white mb-6 animate-fade-up"
            style={{ animationDelay: '0.25s', animationFillMode: 'both', opacity: 0 }}
          >
            Authentic Flavours,{' '}
            <span className="text-gold-gradient">Timeless</span>{' '}
            Traditions
          </h1>

          {/* Description */}
          <p
            className="text-white/75 text-lg leading-relaxed max-w-xl mb-8 animate-fade-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'both', opacity: 0 }}
          >
            From the legendary BBQ pits of Lahore to your table — experience the rich heritage
            of Pakistani cuisine, crafted with passion by Ustad Manzoor Hussain and his team.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: '0.55s', animationFillMode: 'both', opacity: 0 }}
          >
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={18} />}
              onClick={() => window.location.href = '/menu'}
            >
              Order Online
            </Button>
            <Button
              variant="white"
              size="lg"
              onClick={() => window.location.href = '/menu'}
            >
              View Full Menu
            </Button>
          </div>

          {/* Stats strip */}
          <div
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg animate-fade-up"
            style={{ animationDelay: '0.7s', animationFillMode: 'both', opacity: 0 }}
          >
            {[
              { value: '15+',  label: 'Years Legacy' },
              { value: '60+',  label: 'Signature Dishes' },
              { value: '12',   label: 'Branches' },
              { value: '150K+', label: 'Happy Guests' },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-display text-2xl font-bold text-primary">{stat.value}</p>
                <p className="text-white/50 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white transition-smooth animate-bounce"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  )
}

// ─── About Section (Home) ─────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Users, MapPin, Utensils } from 'lucide-react'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'
import Button from '../../../components/common/Button'

const stats = [
  { icon: Award,    value: '15+',   label: 'Years of Legacy' },
  { icon: Utensils, value: '60+',   label: 'Signature Dishes' },
  { icon: MapPin,   value: '12',    label: 'Branches' },
  { icon: Users,    value: '150K+', label: 'Happy Customers' },
]

export default function AboutSection() {
  return (
    <section className="section-py bg-bg" aria-labelledby="about-heading">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image stack */}
          <div className="relative">
            <div className="aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Lahori Darbar premium dining hall with warm lighting"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-secondary rounded-2xl p-4 sm:p-5 shadow-xl max-w-[160px]">
              <p className="font-display text-3xl sm:text-4xl font-bold text-primary">15+</p>
              <p className="text-white/60 text-xs mt-1 leading-snug">Years of culinary excellence</p>
            </div>
            {/* Gold ring accent */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full border-4 border-primary/30 hidden sm:block" />
          </div>

          {/* Content */}
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Born in Lahore, Built for Pakistan"
              id="about-heading"
            />
            <div className="mt-6 space-y-4 text-text-muted leading-relaxed">
              <p>
                Lahori Darbar was founded in 2008 by the Qureshi family with a single, unwavering
                belief: authentic Pakistani food deserves a premium setting.
              </p>
              <p>
                Under the mastery of Ustad Manzoor Hussain, whose family BBQ recipes date back
                three generations, we have served over 150,000 guests across 12 branches and
                counting.
              </p>
              <p>
                Every ingredient is sourced fresh daily. Every dish is made to order. Every meal
                is crafted with the same love and precision as the very first day we opened our doors.
              </p>
            </div>

            {/* Stats grid */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center p-4 bg-surface-alt rounded-2xl border border-border">
                  <Icon size={20} className="mx-auto text-primary mb-2" />
                  <p className="font-display font-bold text-xl text-secondary">{value}</p>
                  <p className="text-text-muted text-xs mt-0.5 leading-snug">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => window.location.href = '/about'}
              >
                Our Full Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

// ─── Why Choose Us Section ────────────────────────────────────────────────────
import { Leaf, Award, ChefHat, ShieldCheck, Zap, Heart } from 'lucide-react'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'

const features = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'All produce is sourced fresh daily from trusted local farms and premium suppliers.',
  },
  {
    icon: Award,
    title: 'Authentic Taste',
    description: 'Heritage recipes passed down through generations — unchanged, uncompromised.',
  },
  {
    icon: ChefHat,
    title: 'Expert Chefs',
    description: 'Led by Ustad Manzoor Hussain with 28 years of mastery in the art of Pakistani cuisine.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Kitchen',
    description: 'HACCP-certified kitchens with daily deep cleaning and food safety protocols.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Hot food at your door in 30–45 minutes. Real-time order tracking included.',
  },
  {
    icon: Heart,
    title: 'Family Dining',
    description: 'A warm, welcoming environment designed for families, couples, and celebrations.',
  },
]

export default function WhyChooseSection() {
  return (
    <section className="section-py bg-surface-alt" aria-labelledby="why-choose-heading">
      <Container>
        <SectionHeading
          eyebrow="Why Lahori Darbar"
          title="The Difference Is in the Detail"
          subtitle="We don't just cook food — we create memorable dining experiences grounded in quality, authenticity, and warmth."
          centered
          className="mb-14"
          id="why-choose-heading"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-surface rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-smooth"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                <Icon size={22} className="text-primary" />
              </div>
              <h3 className="font-semibold text-secondary text-base mb-2">{title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

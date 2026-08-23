// ─── Locations Preview ────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react'
import { locationsData } from '../../../data/mockData'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'

function LocationCard({ loc }) {
  return (
    <article className="group bg-surface rounded-2xl overflow-hidden border border-border card-hover">
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={loc.image}
          alt={`${loc.name} branch`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        {loc.isMain && (
          <span className="inline-flex items-center text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 mb-2">
            ★ Main Branch
          </span>
        )}
        <h3 className="font-semibold text-secondary leading-snug">{loc.name}</h3>
        <div className="mt-3 space-y-2">
          <div className="flex items-start gap-2 text-sm text-text-muted">
            <MapPin size={14} className="shrink-0 mt-0.5 text-primary/60" />
            {loc.address}
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Phone size={14} className="shrink-0 text-primary/60" />
            <a href={`tel:${loc.phone}`} className="hover:text-primary transition-smooth">{loc.phone}</a>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Clock size={14} className="shrink-0 text-primary/60" />
            {loc.hours.weekday}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <a
            href={loc.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2 text-center text-xs font-medium border border-border rounded-lg hover:border-primary hover:text-primary transition-smooth"
          >
            View Map
          </a>
          <Link
            to="/menu"
            className="flex-1 py-2 text-center text-xs font-medium bg-primary text-white rounded-lg hover:bg-primary-dark transition-smooth"
          >
            Order
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function LocationsPreview() {
  return (
    <section className="section-py bg-bg" aria-labelledby="locations-heading">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeading
            eyebrow="Our Branches"
            title="Find Us Near You"
            subtitle="12 premium locations across Pakistan — find your nearest Lahori Darbar."
            id="locations-heading"
          />
          <Link
            to="/locations"
            className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-3 transition-all shrink-0"
          >
            All Locations <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {locationsData.map((loc) => (
            <LocationCard key={loc.id} loc={loc} />
          ))}
        </div>
      </Container>
    </section>
  )
}

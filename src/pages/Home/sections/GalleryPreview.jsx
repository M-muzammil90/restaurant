// ─── Gallery Preview ──────────────────────────────────────────────────────────
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ZoomIn, ArrowRight } from 'lucide-react'
import { galleryData } from '../../../data/mockData'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'
import Modal from '../../../components/common/Modal'

export default function GalleryPreview() {
  const [lightbox, setLightbox] = useState(null)
  const preview = galleryData.slice(0, 8)

  return (
    <section className="section-py bg-surface-alt" aria-labelledby="gallery-heading">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeading
            eyebrow="Gallery"
            title="A Feast for the Eyes"
            subtitle="A glimpse into our world — the food, the team, the stories."
            id="gallery-heading"
          />
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-3 transition-all shrink-0"
          >
            Full Gallery <ArrowRight size={16} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {preview.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightbox(item)}
              aria-label={`View ${item.caption}`}
              className="group relative rounded-xl overflow-hidden aspect-square focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/50 transition-smooth flex items-center justify-center">
                <ZoomIn
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-smooth scale-90 group-hover:scale-100"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-secondary/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-smooth">
                <p className="text-white text-xs font-medium">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      <Modal isOpen={!!lightbox} onClose={() => setLightbox(null)} size="lg">
        {lightbox && (
          <div>
            <img
              src={lightbox.image}
              alt={lightbox.caption}
              className="w-full max-h-[80vh] object-contain rounded-b-2xl"
            />
            <p className="text-center text-sm text-text-muted py-3">{lightbox.caption}</p>
          </div>
        )}
      </Modal>
    </section>
  )
}

// ─── Reviews Section (Carousel) ───────────────────────────────────────────────
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { reviewsData } from '../../../data/mockData'
import Rating from '../../../components/common/Rating'
import SectionHeading from '../../../components/common/SectionHeading'
import Container from '../../../components/common/Container'

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + reviewsData.length) % reviewsData.length)
  const next = () => setCurrent((c) => (c + 1) % reviewsData.length)

  const review = reviewsData[current]

  return (
    <section className="section-py bg-surface-alt" aria-labelledby="reviews-heading">
      <Container>
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Loved by 150,000+ Guests"
          subtitle="Real words from real diners who've experienced the Lahori Darbar difference."
          centered
          className="mb-14"
          id="reviews-heading"
        />

        <div className="max-w-3xl mx-auto">
          {/* Review card */}
          <div
            key={current}
            className="bg-surface rounded-3xl p-8 sm:p-12 shadow-md border border-border text-center animate-fade-in"
          >
            <Quote size={40} className="text-primary/20 mx-auto mb-6" />

            <p className="text-lg sm:text-xl text-secondary leading-relaxed font-medium mb-8">
              &ldquo;{review.review}&rdquo;
            </p>

            <div className="flex items-center justify-center gap-4">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
              />
              <div className="text-left">
                <p className="font-semibold text-secondary">{review.name}</p>
                <p className="text-text-muted text-sm">{review.location}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Rating value={review.rating} size={13} />
                  <span className="text-xs text-text-muted">{review.date}</span>
                </div>
              </div>
            </div>

            {review.verified && (
              <div className="mt-5 inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                ✓ Verified Customer
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full border border-border hover:border-primary hover:text-primary flex items-center justify-center text-text-muted transition-smooth"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviewsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Review ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-border hover:bg-primary/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next review"
              className="w-10 h-10 rounded-full border border-border hover:border-primary hover:text-primary flex items-center justify-center text-text-muted transition-smooth"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}

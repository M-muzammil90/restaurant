// ─── Experience Section ───────────────────────────────────────────────────────
import Container from '../../../components/common/Container'
import SectionHeading from '../../../components/common/SectionHeading'

const images = [
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', alt: 'Elegant restaurant interior with warm lighting', span: 'lg:col-span-2 lg:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&q=80', alt: 'Chef preparing a signature dish' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80', alt: 'Family dining at Lahori Darbar' },
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80', alt: 'Tandoor flames and BBQ preparation' },
  { src: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500&q=80', alt: 'BBQ platter presentation' },
]

export default function ExperienceSection() {
  return (
    <section className="section-py bg-bg" aria-labelledby="experience-heading">
      <Container>
        <SectionHeading
          eyebrow="The Experience"
          title="More Than Just a Meal"
          subtitle="Step into Lahori Darbar — where every corner tells a story, every aroma draws you in, and every meal becomes a memory."
          centered
          className="mb-12"
          id="experience-heading"
        />

        {/* Image grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px] sm:auto-rows-[220px] lg:auto-rows-[200px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span ?? ''}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/20 transition-smooth" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

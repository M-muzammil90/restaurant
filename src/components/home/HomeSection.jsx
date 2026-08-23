import Container from '../common/Container'
import SectionHeader from './SectionHeader'
import ProductCarousel from './ProductCarousel'

export default function HomeSection({
  title,
  subtitle,
  image,
  products,
}) {
  return (
    <section className="py-8 sm:py-10 lg:py-12">
      <Container>
        <SectionHeader
          title={title}
          subtitle={subtitle}
          image={image}
        />

        <ProductCarousel products={products} />
      </Container>
    </section>
  )
}
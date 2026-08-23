import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const banners = [
  {
    id: 1,
    image: '/assets/home/banners/banner-1.jpg',
    alt: 'Special deals',
  },
  {
    id: 2,
    image: '/assets/home/banners/banner-2.jpg',
    alt: 'Burger deals',
  },
  {
    id: 3,
    image: '/assets/home/banners/banner-3.jpg',
    alt: 'Family deals',
  },
]

export default function HeroSlider() {
  return (
    <section className="w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        navigation
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
        }}
        loop
        speed={700}
        className="hero-slider"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <img
              src={banner.image}
              alt={banner.alt}
              className="block h-auto w-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
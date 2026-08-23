import { Link } from 'react-router-dom'

const categories = [
  {
    id: 1,
    name: 'Burgers',
    image: '/assets/categories/burger.png',
  },
  {
    id: 2,
    name: 'Sando',
    image: '/assets/categories/sando.png',
  },
  {
    id: 3,
    name: 'Deals',
    image: '/assets/categories/deals.png',
  },
  {
    id: 4,
    name: 'Rolls',
    image: '/assets/categories/rolls.png',
  },
  {
    id: 5,
    name: 'Wings',
    image: '/assets/categories/wings.png',
  },
  {
    id: 6,
    name: 'Desserts',
    image: '/assets/categories/desserts.png',
  },
]

export default function CategoryNav() {
  return (
    <section className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex gap-5 overflow-x-auto py-4 scrollbar-hide">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/menu?category=${category.name.toLowerCase()}`}
              className="group flex min-w-[72px] flex-col items-center gap-2"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 border border-gray-100 group-hover:border-primary group-hover:bg-primary/5 transition-all">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-12 w-12 object-contain transition-transform group-hover:scale-110"
                />
              </div>

              <span className="whitespace-nowrap text-xs font-semibold text-gray-700 group-hover:text-primary">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
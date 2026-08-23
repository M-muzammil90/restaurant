// ─── Menu Page ────────────────────────────────────────────────────────────────
import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { foodData, categoryData } from '../../data/mockData'
import { CATEGORIES } from '../../constants'
import FoodCard, { FoodCardSkeleton } from '../../components/food/FoodCard'
import SectionHeading from '../../components/common/SectionHeading'
import Container from '../../components/common/Container'
import Breadcrumb from '../../components/common/Breadcrumb'
import { SearchBar } from '../../components/forms/FormComponents'
import PageHero from '../../components/sections/PageHero'

const SORT_OPTIONS = [
  { value: 'popular',    label: 'Most Popular' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
]

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initCategory = searchParams.get('category') ?? 'all'
  const initQuery    = searchParams.get('q') ?? ''

  const [query,    setQuery]    = useState(initQuery)
  const [category, setCategory] = useState(initCategory)
  const [sort,     setSort]     = useState('popular')
  const [maxPrice, setMaxPrice] = useState(5000)

  const filtered = useMemo(() => {
    let list = [...foodData]

    if (category !== 'all')
      list = list.filter((f) => f.category === category)

    if (query.trim())
      list = list.filter((f) =>
        f.name.toLowerCase().includes(query.toLowerCase()) ||
        f.description.toLowerCase().includes(query.toLowerCase())
      )

    list = list.filter((f) => f.price <= maxPrice)

    switch (sort) {
      case 'price_asc':  list.sort((a, b) => a.price - b.price); break
      case 'price_desc': list.sort((a, b) => b.price - a.price); break
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break
      case 'popular':
      default:
        list.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0)); break
    }

    return list
  }, [category, query, sort, maxPrice])

  const clearFilters = () => {
    setQuery(''); setCategory('all'); setSort('popular'); setMaxPrice(5000)
    setSearchParams({})
  }

  const hasFilters = category !== 'all' || query.trim() || sort !== 'popular' || maxPrice < 5000

  return (
    <>
      <PageHero
        title="Our Full Menu"
        subtitle="From legendary BBQ to heritage curries — explore our complete collection of 60+ dishes."
        image="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1600&q=80"
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Menu', path: '/menu' }]}
      />

      <section className="section-py bg-bg">
        <Container>
          {/* ── Toolbar ── */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <SearchBar
              placeholder="Search dishes…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery('')}
              className="flex-1"
            />
            <div className="flex gap-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort by"
                className="px-4 py-3 rounded-xl border border-border bg-surface text-sm text-secondary focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Price range */}
          <div className="flex items-center gap-4 mb-6">
            <label className="text-sm text-text-muted whitespace-nowrap">
              Max Price: <span className="text-secondary font-medium">Rs.{maxPrice.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min={200}
              max={5000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="flex-1 accent-[var(--color-primary)]"
              aria-label="Maximum price filter"
            />
          </div>

          {/* ── Category Pills ── */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                aria-pressed={category === cat.id}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-smooth shrink-0 ${
                  category === cat.id
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface text-text-muted border-border hover:border-primary hover:text-primary'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Clear filters */}
          {hasFilters && (
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm text-text-muted">{filtered.length} results</span>
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-error hover:underline"
              >
                <X size={12} /> Clear filters
              </button>
            </div>
          )}

          {/* ── Food Grid ── */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center py-20 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-secondary mb-2">No dishes found</h3>
              <p className="text-text-muted mb-6">Try adjusting your search or filters</p>
              <button onClick={clearFilters} className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-medium">
                Clear Filters
              </button>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}

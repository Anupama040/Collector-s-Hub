import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import type { Category, Condition, Product } from '../types'
import { SearchBar } from '../components/common/SearchBar'
import { FilterChips } from '../components/common/FilterChips'
import { SortSelect } from '../components/common/SortSelect'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorState } from '../components/common/ErrorState'
import { CardSkeletonGrid } from '../components/common/Loader'
import { ProductCard } from '../components/marketplace/ProductCard'
import { ProductDetailModal } from '../components/marketplace/ProductDetailModal'
import { useDebounce } from '../hooks/useDebounce'

const CATEGORIES: Category[] = ['Coins', 'Stamps', 'Trading Cards', 'Comics', 'Vinyl Records', 'Action Figures', 'Vintage Watches', 'Antique Books']
const CONDITIONS: Condition[] = ['Mint', 'Near Mint', 'Good', 'Fair', 'Poor']

export function Marketplace() {
  const { products, reloadProducts } = useApp()
  const [params, setParams] = useSearchParams()
  const [selected, setSelected] = useState<Product | null>(null)

  const search = params.get('q') ?? ''
  const category = params.get('category')
  const condition = params.get('condition')
  const sort = params.get('sort') ?? 'newest'

  const debouncedSearch = useDebounce(search, 250)

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
    })
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    let list = products.data.filter((p) => {
      if (debouncedSearch && !p.title.toLowerCase().includes(debouncedSearch.toLowerCase())) return false
      if (category && p.category !== category) return false
      if (condition && p.condition !== condition) return false
      return true
    })
    list = [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime()
    })
    return list
  }, [products.data, debouncedSearch, category, condition, sort])

  const hasActiveFilters = Boolean(search || category || condition)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="eyebrow">Browse</span>
        <h1 className="font-display text-3xl text-ink mt-1">Marketplace</h1>
        <p className="text-sm text-inkSoft mt-1">Collectibles listed by the community, catalogued lot by lot.</p>
      </div>

      <div className="flex flex-col gap-4 catalog-card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchBar value={search} onChange={(v) => update({ q: v || null })} placeholder="Search listings by title…" />
          <SortSelect
            value={sort}
            onChange={(v) => update({ sort: v })}
            options={[
              { value: 'newest', label: 'Newest' },
              { value: 'price-asc', label: 'Price: Low to High' },
              { value: 'price-desc', label: 'Price: High to Low' },
            ]}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <FilterChips label="Category" options={CATEGORIES} selected={category} onSelect={(v) => update({ category: v })} />
          <FilterChips label="Condition" options={CONDITIONS} selected={condition} onSelect={(v) => update({ condition: v })} />
        </div>
        {hasActiveFilters && (
          <button onClick={() => update({ q: null, category: null, condition: null })} className="btn-ghost self-start !px-0 underline text-xs">
            Clear all filters
          </button>
        )}
      </div>

      {products.status === 'loading' && <CardSkeletonGrid />}

      {products.status === 'error' && <ErrorState message="We couldn't load marketplace listings." onRetry={reloadProducts} />}

      {products.status === 'success' && filtered.length === 0 && (
        <EmptyState
          title={hasActiveFilters ? 'No listings match your search' : 'No listings yet'}
          message={
            hasActiveFilters
              ? 'Try a different keyword or clear a filter to see more results.'
              : 'Check back soon, new collectibles are added regularly.'
          }
          actionLabel={hasActiveFilters ? 'Clear filters' : undefined}
          onAction={hasActiveFilters ? () => update({ q: null, category: null, condition: null }) : undefined}
        />
      )}

      {products.status === 'success' && filtered.length > 0 && (
        <>
          <p className="text-xs text-inkSoft -mt-2">{filtered.length} listing{filtered.length === 1 ? '' : 's'}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} lotNumber={i + 1} onOpen={setSelected} />
            ))}
          </div>
        </>
      )}

      <ProductDetailModal product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

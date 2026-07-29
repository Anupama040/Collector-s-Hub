import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import type { CollectionItem, CollectionType, Category } from '../types'
import { SearchBar } from '../components/common/SearchBar'
import { FilterChips } from '../components/common/FilterChips'
import { SortSelect } from '../components/common/SortSelect'
import { EmptyState } from '../components/common/EmptyState'
import { CollectionItemCard } from '../components/collection/CollectionItemCard'
import { MoveItemModal } from '../components/collection/MoveItemModal'
import { useDebounce } from '../hooks/useDebounce'

const TABS: { key: CollectionType; label: string }[] = [
  { key: 'owned', label: 'Owned' },
  { key: 'wishlist', label: 'Wishlist' },
  { key: 'selling', label: 'Selling' },
]

const CATEGORIES: Category[] = ['Coins', 'Stamps', 'Trading Cards', 'Comics', 'Vinyl Records', 'Action Figures', 'Vintage Watches', 'Antique Books']

export function MyCollection() {
  const { collections, removeFromCollection } = useApp()
  const [params, setParams] = useSearchParams()
  const [moveTarget, setMoveTarget] = useState<CollectionItem | null>(null)

  const tab = (params.get('tab') as CollectionType) ?? 'owned'
  const search = params.get('q') ?? ''
  const category = params.get('category')
  const sort = params.get('sort') ?? 'recent'
  const debouncedSearch = useDebounce(search, 250)

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
    })
    setParams(next, { replace: true })
  }

  const items = collections[tab]

  const filtered = useMemo(() => {
    let list = items.filter((i) => {
      if (debouncedSearch && !i.title.toLowerCase().includes(debouncedSearch.toLowerCase())) return false
      if (category && i.category !== category) return false
      return true
    })
    list = [...list].sort((a, b) => {
      if (sort === 'value-desc') return b.estimatedValue - a.estimatedValue
      if (sort === 'value-asc') return a.estimatedValue - b.estimatedValue
      if (sort === 'title') return a.title.localeCompare(b.title)
      return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    })
    return list
  }, [items, debouncedSearch, category, sort])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="eyebrow">Manage</span>
        <h1 className="font-display text-3xl text-ink mt-1">My Collection</h1>
        <p className="text-sm text-inkSoft mt-1">Everything you own, want, and are letting go of.</p>
      </div>

      <div className="flex gap-1 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => update({ tab: t.key })}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === t.key ? 'border-verdigris text-ink' : 'border-transparent text-inkSoft hover:text-ink'
            }`}
          >
            {t.label}
            <span className="ml-1.5 text-xs text-inkSoft">{collections[t.key].length}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 catalog-card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchBar value={search} onChange={(v) => update({ q: v || null })} placeholder="Search this collection…" />
          <SortSelect
            value={sort}
            onChange={(v) => update({ sort: v })}
            options={[
              { value: 'recent', label: 'Recently Added' },
              { value: 'value-desc', label: 'Value: High to Low' },
              { value: 'value-asc', label: 'Value: Low to High' },
              { value: 'title', label: 'Title A–Z' },
            ]}
          />
        </div>
        <FilterChips label="Category" options={CATEGORIES} selected={category} onSelect={(v) => update({ category: v })} />
      </div>

      {items.length === 0 && (
        <EmptyState
          title={`Your ${TABS.find((t) => t.key === tab)!.label.toLowerCase()} list is empty`}
          message={
            tab === 'owned'
              ? 'Add items from the Marketplace to start tracking what you own.'
              : tab === 'wishlist'
                ? 'Save listings you\'re hoping to add later by tapping the heart icon.'
                : 'Move items here once you decide to sell them.'
          }
        />
      )}

      {items.length > 0 && filtered.length === 0 && (
        <EmptyState
          title="No items match your search"
          message="Try a different keyword or clear a filter."
          actionLabel="Clear filters"
          onAction={() => update({ q: null, category: null })}
        />
      )}

      {filtered.length > 0 && (
        <>
          <p className="text-xs text-inkSoft -mt-2">{filtered.length} item{filtered.length === 1 ? '' : 's'}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <CollectionItemCard
                key={item.id}
                item={item}
                onRemove={() => removeFromCollection(item.id, tab)}
                onMove={() => setMoveTarget(item)}
              />
            ))}
          </div>
        </>
      )}

      <MoveItemModal item={moveTarget} onClose={() => setMoveTarget(null)} />
    </div>
  )
}

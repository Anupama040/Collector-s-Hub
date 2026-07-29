import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import type { Category, Post } from '../types'
import { SearchBar } from '../components/common/SearchBar'
import { FilterChips } from '../components/common/FilterChips'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorState } from '../components/common/ErrorState'
import { CardSkeletonGrid } from '../components/common/Loader'
import { PostCard } from '../components/community/PostCard'
import { PostDetailModal } from '../components/community/PostDetailModal'
import { useDebounce } from '../hooks/useDebounce'

const CATEGORIES: Category[] = ['Coins', 'Stamps', 'Trading Cards', 'Comics', 'Vinyl Records', 'Action Figures', 'Vintage Watches', 'Antique Books']

export function Community() {
  const { posts, reloadPosts } = useApp()
  const [params, setParams] = useSearchParams()
  const [selected, setSelected] = useState<Post | null>(null)

  const search = params.get('q') ?? ''
  const category = params.get('category')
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
    return posts.data
      .filter((p) => {
        if (debouncedSearch && !p.caption.toLowerCase().includes(debouncedSearch.toLowerCase()) && !p.user.name.toLowerCase().includes(debouncedSearch.toLowerCase())) return false
        if (category && p.category !== category) return false
        return true
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [posts.data, debouncedSearch, category])

  const hasActiveFilters = Boolean(search || category)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="eyebrow">Discover</span>
        <h1 className="font-display text-3xl text-ink mt-1">Community Feed</h1>
        <p className="text-sm text-inkSoft mt-1">Finds, restorations, and stories from fellow collectors.</p>
      </div>

      <div className="flex flex-col gap-4 catalog-card p-4">
        <SearchBar value={search} onChange={(v) => update({ q: v || null })} placeholder="Search posts or people…" />
        <FilterChips label="Category" options={CATEGORIES} selected={category} onSelect={(v) => update({ category: v })} />
        {hasActiveFilters && (
          <button onClick={() => update({ q: null, category: null })} className="btn-ghost self-start !px-0 underline text-xs">
            Clear all filters
          </button>
        )}
      </div>

      {posts.status === 'loading' && <CardSkeletonGrid count={6} />}

      {posts.status === 'error' && <ErrorState message="We couldn't load the community feed." onRetry={reloadPosts} />}

      {posts.status === 'success' && filtered.length === 0 && (
        <EmptyState
          title={hasActiveFilters ? 'No posts match your search' : 'No posts yet'}
          message={hasActiveFilters ? 'Try a different keyword or clear a filter.' : 'Be the first to share something from your collection.'}
          actionLabel={hasActiveFilters ? 'Clear filters' : undefined}
          onAction={hasActiveFilters ? () => update({ q: null, category: null }) : undefined}
        />
      )}

      {posts.status === 'success' && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} onOpen={setSelected} />
          ))}
        </div>
      )}

      <PostDetailModal post={selected} onClose={() => setSelected(null)} />
    </div>
  )
}

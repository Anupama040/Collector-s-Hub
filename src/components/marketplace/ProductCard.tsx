import type { Product } from '../../types'
import { formatPrice, isNewListing } from '../../utils/format'
import { SafeImage } from '../common/SafeImage'
import { useApp } from '../../context/AppContext'

interface Props {
  product: Product
  lotNumber: number
  onOpen: (product: Product) => void
}

export function ProductCard({ product, lotNumber, onOpen }: Props) {
  const { addToCollection, isInCollection } = useApp()
  const owned = isInCollection(product.id, 'owned')
  const wishlisted = isInCollection(product.id, 'wishlist')

  return (
    <div className="catalog-card overflow-hidden flex flex-col">
      <button onClick={() => onOpen(product)} className="text-left">
        <div className="relative aspect-[4/3]">
          <SafeImage src={product.image} alt={product.title} className="w-full h-full object-cover" />
          <span className="absolute top-2 left-2 lot-tag bg-card/95">Lot {String(lotNumber).padStart(3, '0')}</span>
          {isNewListing(product.listedAt) && (
            <span className="absolute top-2 right-2 text-[11px] font-medium bg-verdigris text-wall px-2 py-0.5 rounded-full">
              New
            </span>
          )}
        </div>
      </button>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <span className="eyebrow">{product.category} · {product.condition}</span>
        <button onClick={() => onOpen(product)} className="text-left">
          <h3 className="font-display text-base leading-snug text-ink line-clamp-2">{product.title}</h3>
        </button>
        <p className="text-xs text-inkSoft mt-auto pt-1">
          {product.sellerName} · {product.location}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-mono text-sm text-ink">{formatPrice(product.price)}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => addToCollection(product, 'wishlist')}
              aria-label={wishlisted ? 'Already in wishlist' : 'Add to wishlist'}
              className={`btn-ghost !px-2 ${wishlisted ? 'text-seal' : ''}`}
              title="Add to Wishlist"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
            </button>
            <button
              onClick={() => addToCollection(product, 'owned')}
              disabled={owned}
              className="btn-secondary !px-3 !py-1.5 text-xs"
            >
              {owned ? 'In Collection' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

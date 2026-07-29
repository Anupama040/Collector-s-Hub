import { useEffect } from 'react'
import type { Product } from '../../types'
import { formatDate, formatPrice } from '../../utils/format'
import { SafeImage } from '../common/SafeImage'
import { useApp } from '../../context/AppContext'

interface Props {
  product: Product | null
  onClose: () => void
}

export function ProductDetailModal({ product, onClose }: Props) {
  const { addToCollection, isInCollection } = useApp()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!product) return null
  const owned = isInCollection(product.id, 'owned')
  const wishlisted = isInCollection(product.id, 'wishlist')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-line rounded-card shadow-lift max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 btn-ghost !px-2 z-10 bg-card/80">
          ✕
        </button>
        <div className="aspect-[16/9]">
          <SafeImage src={product.image} alt={product.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 flex flex-col gap-3">
          <span className="eyebrow">{product.category} · Condition: {product.condition}</span>
          <h2 className="font-display text-2xl text-ink">{product.title}</h2>
          <p className="text-sm text-inkSoft leading-relaxed">{product.description}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-inkSoft pt-1">
            <span>Seller: <span className="text-ink">{product.sellerName}</span></span>
            <span>Location: <span className="text-ink">{product.location}</span></span>
            <span>Listed: <span className="text-ink">{formatDate(product.listedAt)}</span></span>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-line mt-2">
            <span className="font-mono text-xl text-ink">{formatPrice(product.price)}</span>
            <div className="flex gap-2">
              <button onClick={() => addToCollection(product, 'wishlist')} disabled={wishlisted} className="btn-secondary">
                {wishlisted ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              <button onClick={() => addToCollection(product, 'owned')} disabled={owned} className="btn-primary">
                {owned ? 'In Collection' : 'Add to Collection'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

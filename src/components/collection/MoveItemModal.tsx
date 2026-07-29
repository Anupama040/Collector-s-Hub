import type { CollectionItem, CollectionType } from '../../types'
import { useApp } from '../../context/AppContext'

interface Props {
  item: CollectionItem | null
  onClose: () => void
}

const labels: Record<CollectionType, string> = { owned: 'Owned', wishlist: 'Wishlist', selling: 'Selling' }

export function MoveItemModal({ item, onClose }: Props) {
  const { moveItem } = useApp()
  if (!item) return null

  const options = (['owned', 'wishlist', 'selling'] as CollectionType[]).filter((t) => t !== item.collectionType)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-line rounded-card shadow-lift max-w-sm w-full p-6">
        <h3 className="font-display text-lg text-ink mb-1">Move "{item.title}"</h3>
        <p className="text-sm text-inkSoft mb-4">Choose where this item should go.</p>
        <div className="flex flex-col gap-2">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                moveItem(item.id, item.collectionType, opt)
                onClose()
              }}
              className="btn-secondary w-full justify-start"
            >
              Move to {labels[opt]}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="btn-ghost w-full mt-3">
          Cancel
        </button>
      </div>
    </div>
  )
}

import type { CollectionItem } from '../../types'
import { formatDate, formatPrice } from '../../utils/format'
import { SafeImage } from '../common/SafeImage'

interface Props {
  item: CollectionItem
  onRemove: () => void
  onMove: () => void
}

export function CollectionItemCard({ item, onRemove, onMove }: Props) {
  return (
    <div className="catalog-card overflow-hidden flex flex-col">
      <div className="aspect-[4/3]">
        <SafeImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <span className="eyebrow">{item.category}</span>
        <h3 className="font-display text-base leading-snug text-ink line-clamp-2">{item.title}</h3>
        <p className="text-xs text-inkSoft">Added {formatDate(item.dateAdded)}</p>
        <p className="font-mono text-sm text-ink pt-1">Est. {formatPrice(item.estimatedValue)}</p>
        <div className="flex items-center gap-2 pt-3 mt-auto">
          <button onClick={onMove} className="btn-secondary flex-1 !py-1.5 text-xs">
            Move
          </button>
          <button onClick={onRemove} className="btn-ghost !py-1.5 text-xs text-seal hover:bg-seal/10">
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}

interface Props {
  count?: number
}

export function CardSkeletonGrid({ count = 8 }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="catalog-card overflow-hidden animate-pulse">
          <div className="aspect-[4/3] bg-wallDim" />
          <div className="p-4 space-y-2">
            <div className="h-3 w-16 bg-wallDim rounded" />
            <div className="h-4 w-4/5 bg-wallDim rounded" />
            <div className="h-3 w-2/5 bg-wallDim rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}

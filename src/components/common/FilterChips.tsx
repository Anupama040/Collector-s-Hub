interface Props {
  label: string
  options: string[]
  selected: string | null
  onSelect: (value: string | null) => void
}

export function FilterChips({ label, options, selected, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <span className="eyebrow">{label}</span>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => onSelect(null)} className={`chip ${selected === null ? 'chip-active' : 'hover:border-verdigris hover:text-ink'}`}>
          All
        </button>
        {options.map((opt) => (
          <button key={opt} onClick={() => onSelect(opt)} className={`chip ${selected === opt ? 'chip-active' : 'hover:border-verdigris hover:text-ink'}`}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

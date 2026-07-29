interface Option {
  value: string
  label: string
}

interface Props {
  value: string
  onChange: (value: string) => void
  options: Option[]
}

export function SortSelect({ value, onChange, options }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm sm:justify-end">
      <span className="eyebrow whitespace-nowrap">Sort</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field h-11 w-full min-w-[180px] cursor-pointer pr-8 sm:w-auto"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  )
}

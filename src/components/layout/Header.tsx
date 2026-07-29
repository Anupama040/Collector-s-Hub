import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/community', label: 'Community' },
  { to: '/collection', label: 'My Collection' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium px-3.5 py-2 rounded-full transition-all duration-200 ${
      isActive ? 'text-ink bg-wallDim shadow-sm' : 'text-inkSoft hover:text-ink hover:bg-wallDim/70'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-wall/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <NavLink to="/marketplace" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-verdigris text-sm font-semibold text-wall shadow-sm">C</span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-tight text-ink">Collector's Hub</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-inkSoft">Curated collecting</span>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="rounded-full border border-line/80 bg-card/80 p-2 text-ink shadow-sm md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line/70 bg-card/90 px-4 py-3 shadow-sm md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={`${navClass({ isActive: false })} mb-1 block`} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

import { NavLink, Link } from 'react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { profile } from '@/data/content'

const navItems = [
  { to: '/', label: 'Work' },
  // Playground temporarily hidden — re-add to restore it
  { to: '/about', label: 'About' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-1 py-2 text-sm tracking-wide transition-colors duration-200 hover:text-foreground ${
      isActive
        ? 'text-foreground after:absolute after:inset-x-1 after:bottom-0 after:h-px after:bg-accent'
        : 'text-muted-foreground'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between px-5 md:px-10">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-tight transition-colors hover:text-accent"
        >
          {profile.name}
          <span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 cursor-pointer items-center justify-center md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-border/70 bg-background px-5 pb-6 pt-2 md:hidden"
          aria-label="Mobile"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 font-display text-2xl font-medium ${
                  isActive ? 'text-accent' : 'text-foreground'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

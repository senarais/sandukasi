import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, PenLine, Search } from 'lucide-react'
import { Button } from './ui'
import { author } from '../data/mock'
import { Avatar } from './ui'

const links = [
  { to: '/materi', label: 'Materi' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/forum', label: 'Forum' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100/80 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
          <span className="font-display text-xl font-600 tracking-tight text-ink">
            Sandukasi
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'text-sky-700' : 'text-ink-soft hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-sky-100"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-sky-50 hover:text-sky-700"
            aria-label="Cari"
          >
            <Search size={18} />
          </button>
          <Button as={Link} to="/tulis" variant="primary">
            <PenLine size={16} /> Tulis
          </Button>
          <Link to="/profil" aria-label="Profil" className="ml-1">
            <Avatar person={{ avatar: author.avatar, color: '#0ea5e9' }} size={38} />
          </Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full text-ink md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-sky-100 bg-paper md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive ? 'bg-sky-100 text-sky-700' : 'text-ink'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2">
                <Button as={Link} to="/tulis" onClick={() => setOpen(false)} className="flex-1">
                  <PenLine size={16} /> Tulis Konten
                </Button>
                <Button
                  as={Link}
                  to="/profil"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="flex-1"
                >
                  Profil
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#lg)" />
      <path
        d="M44 18.5v27c0 0-3.4-2.2-9-2.2S26 45.5 26 45.5v-27s3.4 2.2 9 2.2 9-2.2 9-2.2z"
        fill="#fff"
      />
      <path d="M20 22v23.8s2.6-2 6-2.3V19.7c-3.4.3-6 2.3-6 2.3z" fill="#e0f2fe" />
    </svg>
  )
}

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Container, SectionLabel } from '../components/ui'
import { Reveal, MaterialCard } from '../components/cards'
import { materials, categories } from '../data/mock'

const sortOptions = [
  { id: 'populer', label: 'Terpopuler' },
  { id: 'rating', label: 'Rating Tertinggi' },
  { id: 'judul', label: 'Judul A–Z' },
]

export default function Materi() {
  const [active, setActive] = useState('semua')
  const [sort, setSort] = useState('populer')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    let arr = materials.filter((m) => (active === 'semua' ? true : m.category === active))
    if (q.trim()) {
      const s = q.toLowerCase()
      arr = arr.filter(
        (m) => m.title.toLowerCase().includes(s) || m.tags.some((t) => t.includes(s)),
      )
    }
    arr = [...arr]
    if (sort === 'populer') arr.sort((a, b) => b.readers - a.readers)
    if (sort === 'rating') arr.sort((a, b) => b.rating - a.rating)
    if (sort === 'judul') arr.sort((a, b) => a.title.localeCompare(b.title))
    return arr
  }, [active, sort, q])

  return (
    <Container className="py-12 sm:py-16">
      <Reveal>
        <SectionLabel>Materi Pembelajaran</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-600 text-ink sm:text-5xl text-balance">
          Pelajari apa pun, dari mana pun.
        </h1>
        <p className="mt-3 max-w-xl text-ink-soft">
          Jelajahi materi terstruktur dari berbagai kategori dan topik. Pilih, baca, lalu beri
          rating atau komentar untuk membantu pembelajar lain.
        </p>
      </Reveal>

      {/* Search + sort */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari materi atau tag…"
            className="w-full rounded-full border border-sky-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-sky-400"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-full border border-sky-200 bg-white px-4 py-3 text-sm font-medium outline-none focus:border-sky-400"
        >
          {sortOptions.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Category chips */}
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        <Chip active={active === 'semua'} onClick={() => setActive('semua')}>
          Semua
        </Chip>
        {categories.map((c) => (
          <Chip key={c.id} active={active === c.id} onClick={() => setActive(c.id)} color={c.color}>
            {c.label}
          </Chip>
        ))}
      </div>

      {/* Grid */}
      {list.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 0.06}>
              <MaterialCard m={m} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-ink-soft">
          Tidak ada materi yang cocok dengan pencarianmu.
        </p>
      )}
    </Container>
  )
}

function Chip({ active, color = '#0ea5e9', children, ...props }) {
  return (
    <button
      {...props}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
        active
          ? 'border-transparent text-white'
          : 'border-sky-200 bg-white text-ink-soft hover:border-sky-300'
      }`}
      style={active ? { background: color } : undefined}
    >
      {children}
    </button>
  )
}

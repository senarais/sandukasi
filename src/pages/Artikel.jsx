import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark } from 'lucide-react'
import { Container, SectionLabel } from '../components/ui'
import { Reveal, ArticleCard } from '../components/cards'
import { articles, categories } from '../data/mock'
import { useStore } from '../store'

const tabs = [
  { id: 'terbaru', label: 'Terbaru' },
  { id: 'populer', label: 'Populer' },
  { id: 'tersimpan', label: 'Tersimpan' },
]

export default function Artikel() {
  const [active, setActive] = useState('semua')
  const [tab, setTab] = useState('terbaru')
  const { savedArticles } = useStore()

  const list = useMemo(() => {
    let arr = articles.filter((a) => (active === 'semua' ? true : a.category === active))
    if (tab === 'tersimpan') arr = arr.filter((a) => savedArticles.includes(a.id))
    arr = [...arr]
    if (tab === 'populer') arr.sort((a, b) => b.popularity - a.popularity)
    return arr
  }, [active, tab, savedArticles])

  return (
    <Container className="py-12 sm:py-16">
      <Reveal>
        <SectionLabel>Artikel Edukasi</SectionLabel>
        <h1 className="mt-4 font-display text-4xl font-600 text-ink sm:text-5xl text-balance">
          Bacaan dari para kontributor.
        </h1>
        <p className="mt-3 max-w-xl text-ink-soft">
          Jelajahi artikel dari berbagai penulis, filter sesuai minat, dan simpan favoritmu
          ke koleksi pribadi untuk dibaca nanti.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-col gap-4 border-b border-sky-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                tab === t.id ? 'bg-sky-600 text-white' : 'text-ink-soft hover:bg-sky-50'
              }`}
            >
              {t.id === 'tersimpan' && <Bookmark size={14} />}
              {t.label}
              {t.id === 'tersimpan' && savedArticles.length > 0 && (
                <span
                  className={`rounded-full px-1.5 text-xs ${
                    tab === t.id ? 'bg-white/25' : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  {savedArticles.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        <Chip active={active === 'semua'} onClick={() => setActive('semua')}>
          Semua Topik
        </Chip>
        {categories.map((c) => (
          <Chip key={c.id} active={active === c.id} onClick={() => setActive(c.id)} color={c.color}>
            {c.label}
          </Chip>
        ))}
      </div>

      {list.length ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {list.map((a, i) => (
            <Reveal key={a.id} delay={(i % 2) * 0.06}>
              <ArticleCard a={a} featured={tab === 'terbaru' && active === 'semua' && i === 0} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-3xl border border-dashed border-sky-200 bg-white/60 py-16 text-center">
          {tab === 'tersimpan' ? (
            <>
              <Bookmark className="mx-auto text-sky-300" size={36} />
              <p className="mt-3 font-semibold text-ink">Koleksimu masih kosong</p>
              <p className="mt-1 text-sm text-ink-soft">
                Tekan ikon bookmark pada artikel untuk menyimpannya ke sini.
              </p>
            </>
          ) : (
            <p className="text-ink-soft">Belum ada artikel untuk kategori ini.</p>
          )}
        </div>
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

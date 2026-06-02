import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Clock,
  ArrowLeft,
  Share2,
  BookOpen,
  Send,
  Check,
} from 'lucide-react'
import { Container, Button, CategoryPill, Stars, Avatar } from '../components/ui'
import { MaterialCard } from '../components/cards'
import { materials } from '../data/mock'
import { useStore } from '../store'

export default function MateriDetail() {
  const { id } = useParams()
  const m = materials.find((x) => x.id === id)
  const { ratings, rate, comments, addComment } = useStore()
  const [hover, setHover] = useState(0)
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)

  if (!m)
    return (
      <Container className="py-24 text-center">
        <p className="text-ink-soft">Materi tidak ditemukan.</p>
        <Button as={Link} to="/materi" className="mt-4">
          Kembali ke daftar materi
        </Button>
      </Container>
    )

  const myRating = ratings[m.id] || 0
  const list = comments[m.id] || []
  const related = materials.filter((x) => x.category === m.category && x.id !== m.id).slice(0, 3)

  const share = () => {
    navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addComment(m.id, text.trim())
    setText('')
  }

  return (
    <article className="pb-10">
      {/* Cover */}
      <div className="relative h-64 sm:h-80" style={{ background: m.cover }}>
        <div className="absolute inset-0 bg-grain opacity-40" />
        <BookOpen
          size={220}
          strokeWidth={0.8}
          className="absolute -bottom-10 right-6 text-white/15"
        />
        <Container className="relative flex h-full flex-col justify-end pb-8">
          <Link
            to="/materi"
            className="mb-auto mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-sm font-semibold text-ink backdrop-blur transition-colors hover:bg-white"
          >
            <ArrowLeft size={15} /> Semua Materi
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <CategoryPill id={m.category} className="bg-white/90" />
            <span className="rounded-full bg-white/85 px-2.5 py-1 text-xs font-bold text-ink backdrop-blur">
              {m.level}
            </span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-600 leading-tight text-white sm:text-5xl text-balance">
            {m.title}
          </h1>
        </Container>
      </div>

      <Container className="grid gap-10 pt-10 lg:grid-cols-[1fr_300px]">
        {/* Main */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-6">
            <div className="flex items-center gap-3">
              <Avatar person={m.author} size={44} />
              <div>
                <p className="font-semibold text-ink">{m.author.name}</p>
                <p className="text-sm text-ink-soft">
                  {m.readers.toLocaleString('id-ID')} pembaca
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-ink-soft">
              <span className="flex items-center gap-1.5">
                <Clock size={15} /> {m.duration}
              </span>
              <Button variant="outline" onClick={share}>
                {copied ? <Check size={15} /> : <Share2 size={15} />}
                {copied ? 'Tersalin' : 'Bagikan'}
              </Button>
            </div>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{m.excerpt}</p>

          {m.sections.map((s, i) => (
            <section key={i} className="mt-8">
              <h2 className="font-display text-2xl font-600 text-ink">{s.heading}</h2>
              <p className="mt-3 leading-[1.85] text-ink-soft">{s.body}</p>
            </section>
          ))}

          {/* Tags */}
          <div className="mt-8 flex flex-wrap gap-2">
            {m.tags.map((t) => (
              <span key={t} className="rounded-full bg-sky-50 px-3 py-1 text-sm text-sky-700">
                #{t}
              </span>
            ))}
          </div>

          {/* References */}
          <div className="mt-8 rounded-2xl border border-sky-100 bg-paper-warm p-5">
            <h3 className="font-display text-lg font-600 text-ink">Referensi</h3>
            <ul className="mt-3 space-y-2">
              {m.references.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-soft">
                  <span className="text-sky-500">›</span> {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Rating */}
          <div className="mt-10 rounded-3xl border border-sky-100 bg-white p-6 card-soft">
            <h3 className="font-display text-xl font-600 text-ink">Beri rating materi ini</h3>
            <p className="mt-1 text-sm text-ink-soft">
              Penilaianmu membantu pembaca lain menemukan materi terbaik.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    onMouseEnter={() => setHover(i)}
                    onClick={() => rate(m.id, i)}
                    className="px-0.5"
                    aria-label={`Beri ${i} bintang`}
                  >
                    <svg width="34" height="34" viewBox="0 0 24 24">
                      <path
                        d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.8 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"
                        fill={i <= (hover || myRating) ? '#f59e0b' : '#e2e8f0'}
                        className="transition-colors"
                      />
                    </svg>
                  </button>
                ))}
              </div>
              {myRating > 0 && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm font-semibold text-emerald-600"
                >
                  Terima kasih! Kamu memberi {myRating} bintang.
                </motion.span>
              )}
            </div>
          </div>

          {/* Comments */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-600 text-ink">
              Komentar ({list.length})
            </h3>
            <form onSubmit={submit} className="mt-4 flex gap-3">
              <Avatar person={{ avatar: 'Ku', color: '#0ea5e9' }} size={40} />
              <div className="flex flex-1 gap-2">
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Tulis komentar atau pertanyaan…"
                  className="flex-1 rounded-full border border-sky-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-sky-400"
                />
                <Button type="submit" disabled={!text.trim()}>
                  <Send size={15} /> Kirim
                </Button>
              </div>
            </form>

            <div className="mt-6 space-y-4">
              {list.length === 0 && (
                <p className="text-sm text-ink-soft">
                  Belum ada komentar. Jadilah yang pertama berdiskusi!
                </p>
              )}
              {list.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <Avatar person={{ avatar: c.avatar, color: '#0ea5e9' }} size={40} />
                  <div className="flex-1 rounded-2xl rounded-tl-sm bg-sky-50 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-ink">{c.name}</span>
                      <span className="text-xs text-ink-soft">{c.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-ink-soft">{c.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-3xl border border-sky-100 bg-white p-5 card-soft">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-700 text-ink">{m.rating}</span>
              <Stars value={m.rating} size={16} />
            </div>
            <p className="mt-1 text-sm text-ink-soft">{m.ratingCount} penilaian</p>
            <div className="mt-4 space-y-2">
              {[5, 4, 3, 2, 1].map((n) => (
                <div key={n} className="flex items-center gap-2 text-xs text-ink-soft">
                  <span className="w-3">{n}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sky-50">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${barWidth(n, m.rating)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </Container>

      {/* Related */}
      {related.length > 0 && (
        <Container className="mt-16">
          <h2 className="font-display text-2xl font-600 text-ink">Materi terkait</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <MaterialCard key={r.id} m={r} />
            ))}
          </div>
        </Container>
      )}
    </article>
  )
}

function barWidth(star, avg) {
  // distribusi visual sederhana di sekitar rata-rata
  const diff = Math.abs(star - avg)
  return Math.max(6, Math.round(100 - diff * 38))
}

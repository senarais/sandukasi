import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Bookmark, Share2, Check, Twitter, Facebook, Link2 } from 'lucide-react'
import { Container, Button, CategoryPill, Avatar } from '../components/ui'
import { ArticleCard } from '../components/cards'
import { articles } from '../data/mock'
import { useStore } from '../store'

export default function ArtikelDetail() {
  const { id } = useParams()
  const a = articles.find((x) => x.id === id)
  const { isSaved, toggleSave } = useStore()
  const [liked, setLiked] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!a)
    return (
      <Container className="py-24 text-center">
        <p className="text-ink-soft">Artikel tidak ditemukan.</p>
        <Button as={Link} to="/artikel" className="mt-4">
          Kembali ke artikel
        </Button>
      </Container>
    )

  const saved = isSaved(a.id)
  const related = articles.filter((x) => x.category === a.category && x.id !== a.id).slice(0, 2)

  const copy = () => {
    navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <article className="pb-10">
      <Container className="max-w-3xl pt-10">
        <Link
          to="/artikel"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:gap-2.5"
        >
          <ArrowLeft size={15} /> Semua Artikel
        </Link>

        <div className="mt-6">
          <CategoryPill id={a.category} />
        </div>
        <h1 className="mt-4 font-display text-4xl font-600 leading-tight text-ink sm:text-5xl text-balance">
          {a.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{a.excerpt}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-sky-100 py-4">
          <div className="flex items-center gap-3">
            <Avatar person={a.author} size={46} />
            <div>
              <p className="font-semibold text-ink">{a.author.name}</p>
              <p className="text-sm text-ink-soft">
                {a.date} · {a.readTime} baca
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLiked((l) => !l)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-all ${
                liked ? 'bg-rose-50 text-rose-600' : 'bg-sky-50 text-ink-soft hover:bg-sky-100'
              }`}
            >
              <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
              {a.likes + (liked ? 1 : 0)}
            </button>
            <button
              onClick={() => toggleSave(a.id)}
              className={`grid h-9 w-9 place-items-center rounded-full transition-all ${
                saved ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-600 hover:bg-sky-100'
              }`}
              aria-label="Simpan"
            >
              <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </Container>

      {/* Cover */}
      <Container className="max-w-4xl">
        <div
          className="mt-8 h-56 overflow-hidden rounded-3xl sm:h-80"
          style={{ background: a.cover }}
        >
          <div className="h-full w-full bg-grain opacity-40" />
        </div>
      </Container>

      {/* Body */}
      <Container className="max-w-3xl">
        <div className="prose-content mt-10 space-y-6">
          {a.body.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className={`leading-[1.9] text-ink-soft ${
                i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-700 first-letter:leading-[0.8] first-letter:text-sky-600' : ''
              }`}
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* Share bar */}
        <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-sky-100 bg-paper-warm p-6 text-center">
          <Share2 className="text-sky-500" size={22} />
          <p className="font-display text-lg font-600 text-ink">
            Bagikan ilmu ini ke lebih banyak orang
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <ShareBtn icon={Twitter} label="Twitter" />
            <ShareBtn icon={Facebook} label="Facebook" />
            <button
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
            >
              {copied ? <Check size={15} /> : <Link2 size={15} />}
              {copied ? 'Tautan tersalin' : 'Salin tautan'}
            </button>
          </div>
        </div>

        {/* Author card */}
        <div className="mt-10 flex items-center gap-4 rounded-3xl border border-sky-100 bg-white p-6 card-soft">
          <Avatar person={a.author} size={60} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">Penulis</p>
            <p className="mt-0.5 font-display text-xl font-600 text-ink">{a.author.name}</p>
            <p className="mt-1 text-sm text-ink-soft">
              Kontributor aktif Sandukasi yang gemar berbagi gagasan seputar {a.category}.
            </p>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <Container className="mt-16">
          <h2 className="font-display text-2xl font-600 text-ink">Artikel lain serupa</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <ArticleCard key={r.id} a={r} />
            ))}
          </div>
        </Container>
      )}
    </article>
  )
}

function ShareBtn({ icon: Icon, label }) {
  return (
    <button className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-sky-400 hover:text-sky-700">
      <Icon size={15} /> {label}
    </button>
  )
}

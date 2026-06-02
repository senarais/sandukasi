import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, BookOpen, Heart, Bookmark, MessageCircle, ArrowUp, CheckCircle2 } from 'lucide-react'
import { Avatar, CategoryPill, Stars } from './ui'
import { useStore } from '../store'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MaterialCard({ m }) {
  return (
    <Link
      to={`/materi/${m.id}`}
      className="card-soft card-hover group flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white"
    >
      <div className="relative h-40 overflow-hidden" style={{ background: m.cover }}>
        <div className="absolute inset-0 bg-grain opacity-40" />
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-ink backdrop-blur">
            {m.level}
          </span>
        </div>
        <BookOpen
          className="absolute -bottom-3 right-3 text-white/25 transition-transform duration-500 group-hover:scale-110"
          size={92}
          strokeWidth={1}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <CategoryPill id={m.category} className="self-start" />
        <h3 className="mt-3 font-display text-lg font-600 leading-snug text-ink text-balance">
          {m.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{m.excerpt}</p>
        <div className="mt-4 flex items-center gap-2">
          <Stars value={m.rating} />
          <span className="text-xs font-semibold text-ink">{m.rating}</span>
          <span className="text-xs text-ink-soft">({m.ratingCount})</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-sky-50 pt-4">
          <div className="flex items-center gap-2">
            <Avatar person={m.author} size={28} />
            <span className="text-xs font-medium text-ink-soft">{m.author.name}</span>
          </div>
          <span className="flex items-center gap-1 text-xs text-ink-soft">
            <Clock size={13} /> {m.duration}
          </span>
        </div>
      </div>
    </Link>
  )
}

export function ArticleCard({ a, featured = false }) {
  const { isSaved, toggleSave } = useStore()
  const saved = isSaved(a.id)
  return (
    <article
      className={`card-soft card-hover group relative flex overflow-hidden rounded-3xl border border-sky-100 bg-white ${
        featured ? 'flex-col md:col-span-2 md:flex-row' : 'flex-col'
      }`}
    >
      <Link
        to={`/artikel/${a.id}`}
        className={`relative overflow-hidden ${featured ? 'md:w-1/2 h-48 md:h-auto' : 'h-44'}`}
        style={{ background: a.cover }}
      >
        <div className="absolute inset-0 bg-grain opacity-40" />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <CategoryPill id={a.category} />
          <button
            onClick={() => toggleSave(a.id)}
            className={`grid h-9 w-9 place-items-center rounded-full transition-all ${
              saved ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-600 hover:bg-sky-100'
            }`}
            aria-label={saved ? 'Hapus dari koleksi' : 'Simpan ke koleksi'}
          >
            <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <Link to={`/artikel/${a.id}`}>
          <h3
            className={`mt-3 font-display font-600 leading-snug text-ink text-balance transition-colors group-hover:text-sky-700 ${
              featured ? 'text-2xl' : 'text-lg'
            }`}
          >
            {a.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{a.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="flex items-center gap-2">
            <Avatar person={a.author} size={30} />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-ink">{a.author.name}</p>
              <p className="text-[11px] text-ink-soft">
                {a.date} · {a.readTime}
              </p>
            </div>
          </div>
          <span className="flex items-center gap-1 text-xs text-ink-soft">
            <Heart size={13} /> {a.likes}
          </span>
        </div>
      </div>
    </article>
  )
}

export function ForumCard({ t }) {
  const { hasVoted, toggleVote } = useStore()
  const key = `topic:${t.id}`
  const voted = hasVoted(key)
  return (
    <div className="card-soft group flex gap-4 rounded-2xl border border-sky-100 bg-white p-4 transition-colors hover:border-sky-200 sm:p-5">
      <button
        onClick={() => toggleVote(key)}
        className={`flex h-fit flex-col items-center gap-0.5 rounded-xl px-3 py-2 text-sm font-bold transition-all ${
          voted ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
        }`}
        aria-label="Upvote"
      >
        <ArrowUp size={16} />
        {t.upvotes + (voted ? 1 : 0)}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryPill id={t.category} />
          {t.solved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 size={12} /> Terjawab
            </span>
          )}
        </div>
        <Link to={`/forum/${t.id}`}>
          <h3 className="mt-2 font-display text-lg font-600 leading-snug text-ink transition-colors group-hover:text-sky-700">
            {t.title}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-1 text-sm text-ink-soft">{t.body}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-ink-soft">
          <span className="flex items-center gap-1.5">
            <Avatar person={t.author} size={22} /> {t.author.name}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle size={13} /> {t.replies} balasan
          </span>
          <span>{t.time}</span>
        </div>
      </div>
    </div>
  )
}

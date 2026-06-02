import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Newspaper,
  MessagesSquare,
  Heart,
  Bookmark,
  Share2,
  PenLine,
  Trash2,
  FileText,
  Calendar,
} from 'lucide-react'
import { Container, Button, CategoryPill, Avatar } from '../components/ui'
import { ArticleCard } from '../components/cards'
import { author, materials, articles } from '../data/mock'
import { useStore } from '../store'

const tabs = [
  { id: 'konten', label: 'Konten Saya', icon: FileText },
  { id: 'tersimpan', label: 'Tersimpan', icon: Bookmark },
  { id: 'aktivitas', label: 'Aktivitas', icon: MessagesSquare },
]

export default function Profil() {
  const { drafts, removeDraft, savedArticles } = useStore()
  const [tab, setTab] = useState('konten')

  const saved = articles.filter((a) => savedArticles.includes(a.id))

  const stats = [
    { icon: BookOpen, label: 'Materi', value: 1 + drafts.filter((d) => d.type === 'materi').length, color: '#0ea5e9' },
    { icon: Newspaper, label: 'Artikel', value: 1 + drafts.filter((d) => d.type === 'artikel').length, color: '#7c3aed' },
    { icon: MessagesSquare, label: 'Diskusi', value: 18, color: '#0d9488' },
    { icon: Heart, label: 'Apresiasi', value: 342, color: '#e11d48' },
  ]

  return (
    <>
      {/* Header banner */}
      <div className="relative h-40 bg-sky-mesh sm:h-52">
        <div className="absolute inset-0 bg-grain opacity-50" />
      </div>

      <Container className="max-w-5xl">
        {/* Profile card */}
        <div className="-mt-16 flex flex-col items-start gap-5 rounded-3xl border border-sky-100 bg-white p-6 card-soft sm:flex-row sm:items-center sm:p-8">
          <div className="ring-4 ring-white rounded-full">
            <Avatar person={{ avatar: author.avatar, color: '#0ea5e9' }} size={96} />
          </div>
          <div className="flex-1">
            <h1 className="font-display text-3xl font-600 text-ink">{author.name}</h1>
            <p className="text-sky-600">{author.handle}</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">{author.bio}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-soft">
              <Calendar size={13} /> {author.joined}
            </p>
          </div>
          <div className="flex gap-2">
            <Button as={Link} to="/tulis">
              <PenLine size={15} /> Tulis
            </Button>
            <Button variant="outline">
              <Share2 size={15} /> Bagikan
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-sky-100 bg-white p-5 card-soft"
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-xl"
                style={{ background: `${s.color}1a`, color: s.color }}
              >
                <s.icon size={18} />
              </span>
              <p className="mt-3 font-display text-3xl font-700 text-ink">{s.value}</p>
              <p className="text-sm text-ink-soft">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mt-10 flex gap-1 border-b border-sky-100">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold transition-colors ${
                tab === t.id ? 'text-sky-700' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <t.icon size={15} /> {t.label}
              {tab === t.id && (
                <motion.span
                  layoutId="profile-tab"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-sky-600"
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 pb-4">
          {tab === 'konten' && <KontenSaya drafts={drafts} removeDraft={removeDraft} />}

          {tab === 'tersimpan' && (
            <>
              {saved.length ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {saved.map((a) => (
                    <ArticleCard key={a.id} a={a} />
                  ))}
                </div>
              ) : (
                <Empty
                  icon={Bookmark}
                  title="Belum ada yang tersimpan"
                  desc="Artikel yang kamu simpan akan muncul di sini."
                  cta={['Jelajahi artikel', '/artikel']}
                />
              )}
            </>
          )}

          {tab === 'aktivitas' && <Aktivitas />}
        </div>
      </Container>
    </>
  )
}

function KontenSaya({ drafts, removeDraft }) {
  // Konten contoh milik penulis + draf hasil tulisan pengguna
  const ownPublished = [
    { ...materials[0], kind: 'materi', status: 'published' },
    { ...articles[0], kind: 'artikel', status: 'published' },
  ]

  return (
    <div className="space-y-4">
      {drafts.map((d) => (
        <ContentRow
          key={d.id}
          title={d.title}
          category={d.category}
          kind={d.type}
          status={d.status}
          onDelete={() => removeDraft(d.id)}
        />
      ))}
      {ownPublished.map((c) => (
        <ContentRow
          key={c.id}
          to={c.kind === 'materi' ? `/materi/${c.id}` : `/artikel/${c.id}`}
          title={c.title}
          category={c.category}
          kind={c.kind}
          status="published"
        />
      ))}
    </div>
  )
}

function ContentRow({ title, category, kind, status, to, onDelete }) {
  const Inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-sky-100 bg-white p-4 transition-colors hover:border-sky-200 card-soft">
      <span
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
          kind === 'materi' ? 'bg-sky-50 text-sky-600' : 'bg-violet-50 text-violet-600'
        }`}
      >
        {kind === 'materi' ? <BookOpen size={20} /> : <Newspaper size={20} />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <CategoryPill id={category} />
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              status === 'published'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-700'
            }`}
          >
            {status === 'published' ? 'Terbit' : 'Draf'}
          </span>
        </div>
        <h3 className="mt-1.5 truncate font-display text-lg font-600 text-ink">{title}</h3>
      </div>
      {onDelete && (
        <button
          onClick={(e) => {
            e.preventDefault()
            onDelete()
          }}
          className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-rose-50 hover:text-rose-600"
          aria-label="Hapus draf"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  )
  return to ? <Link to={to}>{Inner}</Link> : Inner
}

function Aktivitas() {
  const items = [
    { text: 'Memberi upvote pada jawaban di "Tips belajar coding otodidak"', time: '2 jam lalu' },
    { text: 'Mempublikasikan materi "Dasar-Dasar Pemrograman untuk Pemula"', time: '1 hari lalu' },
    { text: 'Berkomentar pada materi "Memahami Fotosintesis"', time: '3 hari lalu' },
    { text: 'Menyimpan artikel "Rahasia Belajar Konsisten Tanpa Burnout"', time: '5 hari lalu' },
  ]
  return (
    <div className="relative pl-6">
      <div className="absolute left-1.5 top-2 bottom-2 w-px bg-sky-100" />
      <div className="space-y-6">
        {items.map((it, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[1.4rem] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-sky-500" />
            <p className="text-sm text-ink">{it.text}</p>
            <p className="text-xs text-ink-soft">{it.time}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Empty({ icon: Icon, title, desc, cta }) {
  return (
    <div className="rounded-3xl border border-dashed border-sky-200 bg-white/60 py-16 text-center">
      <Icon className="mx-auto text-sky-300" size={36} />
      <p className="mt-3 font-semibold text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{desc}</p>
      {cta && (
        <Button as={Link} to={cta[1]} variant="soft" className="mt-5">
          {cta[0]}
        </Button>
      )}
    </div>
  )
}

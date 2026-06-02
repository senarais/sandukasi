import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, TrendingUp, Clock, CheckCircle2, X } from 'lucide-react'
import { Container, Button, SectionLabel, CategoryPill } from '../components/ui'
import { Reveal, ForumCard } from '../components/cards'
import { forumTopics, categories } from '../data/mock'

export default function Forum() {
  const [topics, setTopics] = useState(forumTopics)
  const [filter, setFilter] = useState('terbaru')
  const [q, setQ] = useState('')
  const [composing, setComposing] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newBody, setNewBody] = useState('')
  const [newCat, setNewCat] = useState('teknologi')

  const list = useMemo(() => {
    let arr = topics.filter((t) =>
      q.trim() ? t.title.toLowerCase().includes(q.toLowerCase()) : true,
    )
    arr = [...arr]
    if (filter === 'populer') arr.sort((a, b) => b.upvotes - a.upvotes)
    if (filter === 'terjawab') arr = arr.filter((t) => t.solved)
    return arr
  }, [topics, filter, q])

  const post = (e) => {
    e.preventDefault()
    if (newTitle.trim().length < 5) return
    const topic = {
      id: `topic-${Date.now()}`,
      title: newTitle.trim(),
      category: newCat,
      author: { name: 'Kamu', avatar: 'Ku', color: '#0ea5e9' },
      time: 'Baru saja',
      replies: 0,
      upvotes: 0,
      solved: false,
      body: newBody.trim() || 'Tidak ada deskripsi.',
      answers: [],
    }
    setTopics([topic, ...topics])
    setNewTitle('')
    setNewBody('')
    setComposing(false)
  }

  const filters = [
    { id: 'terbaru', label: 'Terbaru', icon: Clock },
    { id: 'populer', label: 'Populer', icon: TrendingUp },
    { id: 'terjawab', label: 'Terjawab', icon: CheckCircle2 },
  ]

  return (
    <Container className="py-12 sm:py-16">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <Reveal>
          <SectionLabel>Forum Diskusi</SectionLabel>
          <h1 className="mt-4 font-display text-4xl font-600 text-ink sm:text-5xl text-balance">
            Bertanya, menjawab, bertumbuh bersama.
          </h1>
          <p className="mt-3 max-w-xl text-ink-soft">
            Ruang komunitas untuk berdiskusi. Ajukan pertanyaan, bantu menjawab, dan beri
            upvote pada jawaban yang bermanfaat.
          </p>
        </Reveal>
        <Button onClick={() => setComposing((c) => !c)} className="shrink-0">
          <Plus size={16} /> Buat Topik
        </Button>
      </div>

      {/* Composer */}
      <AnimatePresence>
        {composing && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={post}
            className="mt-8 overflow-hidden"
          >
            <div className="rounded-3xl border border-sky-200 bg-white p-6 card-soft">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-600 text-ink">Mulai diskusi baru</h3>
                <button type="button" onClick={() => setComposing(false)} className="text-ink-soft">
                  <X size={18} />
                </button>
              </div>
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Tulis pertanyaan atau topik diskusimu…"
                className="mt-4 w-full rounded-2xl border border-sky-200 bg-paper px-4 py-3 text-base outline-none focus:border-sky-400"
              />
              <textarea
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="Jelaskan lebih detail (opsional)…"
                rows={3}
                className="mt-3 w-full resize-y rounded-2xl border border-sky-200 bg-paper px-4 py-3 text-sm outline-none focus:border-sky-400"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  className="rounded-full border border-sky-200 bg-paper px-4 py-2 text-sm outline-none focus:border-sky-400"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <Button type="submit" disabled={newTitle.trim().length < 5}>
                  Kirim Topik
                </Button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Filter bar */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                filter === f.id ? 'bg-sky-600 text-white' : 'text-ink-soft hover:bg-sky-50'
              }`}
            >
              <f.icon size={14} /> {f.label}
            </button>
          ))}
        </div>
        <div className="relative sm:w-72">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari diskusi…"
            className="w-full rounded-full border border-sky-200 bg-white py-2.5 pl-11 pr-4 text-sm outline-none focus:border-sky-400"
          />
        </div>
      </div>

      {/* List */}
      <div className="mt-8 space-y-4">
        {list.map((t, i) => (
          <Reveal key={t.id} delay={(i % 4) * 0.05}>
            <ForumCard t={t} />
          </Reveal>
        ))}
        {list.length === 0 && (
          <p className="py-12 text-center text-ink-soft">Tidak ada diskusi yang cocok.</p>
        )}
      </div>
    </Container>
  )
}

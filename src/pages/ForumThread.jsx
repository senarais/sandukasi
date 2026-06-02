import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUp, CheckCircle2, MessageCircle, Send } from 'lucide-react'
import { Container, Button, CategoryPill, Avatar } from '../components/ui'
import { forumTopics } from '../data/mock'
import { useStore } from '../store'

export default function ForumThread() {
  const { id } = useParams()
  const topic = forumTopics.find((t) => t.id === id)
  const { hasVoted, toggleVote } = useStore()
  const [answers, setAnswers] = useState(topic?.answers || [])
  const [text, setText] = useState('')

  if (!topic)
    return (
      <Container className="py-24 text-center">
        <p className="text-ink-soft">Diskusi tidak ditemukan.</p>
        <Button as={Link} to="/forum" className="mt-4">
          Kembali ke forum
        </Button>
      </Container>
    )

  const tKey = `topic:${topic.id}`
  const tVoted = hasVoted(tKey)

  const submit = (e) => {
    e.preventDefault()
    if (text.trim().length < 3) return
    setAnswers([
      ...answers,
      {
        author: { name: 'Kamu', avatar: 'Ku', color: '#0ea5e9' },
        time: 'Baru saja',
        upvotes: 0,
        accepted: false,
        body: text.trim(),
      },
    ])
    setText('')
  }

  return (
    <Container className="max-w-3xl py-10">
      <Link
        to="/forum"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:gap-2.5"
      >
        <ArrowLeft size={15} /> Forum Diskusi
      </Link>

      {/* Question */}
      <div className="mt-6 rounded-3xl border border-sky-100 bg-white p-6 card-soft">
        <div className="flex items-center gap-2">
          <CategoryPill id={topic.category} />
          {topic.solved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 size={12} /> Terjawab
            </span>
          )}
        </div>
        <h1 className="mt-3 font-display text-3xl font-600 leading-tight text-ink text-balance">
          {topic.title}
        </h1>
        <div className="mt-4 flex gap-4">
          <button
            onClick={() => toggleVote(tKey)}
            className={`flex h-fit flex-col items-center gap-0.5 rounded-xl px-3.5 py-2 text-sm font-bold transition-all ${
              tVoted ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
            }`}
          >
            <ArrowUp size={18} />
            {topic.upvotes + (tVoted ? 1 : 0)}
          </button>
          <div className="flex-1">
            <p className="leading-relaxed text-ink-soft">{topic.body}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
              <Avatar person={topic.author} size={28} />
              <span className="font-semibold text-ink">{topic.author.name}</span>
              <span>· {topic.time}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Answers */}
      <div className="mt-8 flex items-center gap-2">
        <MessageCircle size={18} className="text-sky-600" />
        <h2 className="font-display text-xl font-600 text-ink">
          {answers.length} Jawaban
        </h2>
      </div>

      <div className="mt-4 space-y-4">
        {answers.map((a, i) => (
          <Answer key={i} a={a} topicId={topic.id} index={i} />
        ))}
        {answers.length === 0 && (
          <p className="rounded-2xl border border-dashed border-sky-200 bg-white/60 py-10 text-center text-sm text-ink-soft">
            Belum ada jawaban. Jadilah yang pertama membantu!
          </p>
        )}
      </div>

      {/* Reply box */}
      <form onSubmit={submit} className="mt-8 rounded-3xl border border-sky-100 bg-white p-5 card-soft">
        <h3 className="font-display text-lg font-600 text-ink">Tulis jawabanmu</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Bagikan jawaban atau tanggapanmu…"
          rows={4}
          className="mt-3 w-full resize-y rounded-2xl border border-sky-200 bg-paper px-4 py-3 text-sm outline-none focus:border-sky-400"
        />
        <div className="mt-3 flex justify-end">
          <Button type="submit" disabled={text.trim().length < 3}>
            <Send size={15} /> Kirim Jawaban
          </Button>
        </div>
      </form>
    </Container>
  )
}

function Answer({ a, topicId, index }) {
  const { hasVoted, toggleVote } = useStore()
  const key = `answer:${topicId}:${index}`
  const voted = hasVoted(key)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-4 rounded-2xl border bg-white p-5 ${
        a.accepted ? 'border-emerald-200 bg-emerald-50/40' : 'border-sky-100'
      }`}
    >
      <button
        onClick={() => toggleVote(key)}
        className={`flex h-fit flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-sm font-bold transition-all ${
          voted ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
        }`}
      >
        <ArrowUp size={16} />
        {a.upvotes + (voted ? 1 : 0)}
      </button>
      <div className="flex-1">
        {a.accepted && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 size={12} /> Jawaban terpilih
          </span>
        )}
        <p className={`text-ink-soft ${a.accepted ? 'mt-2' : ''} leading-relaxed`}>{a.body}</p>
        <div className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
          <Avatar person={a.author} size={26} />
          <span className="font-semibold text-ink">{a.author.name}</span>
          <span>· {a.time}</span>
        </div>
      </div>
    </motion.div>
  )
}

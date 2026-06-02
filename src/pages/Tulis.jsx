import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  Newspaper,
  ImagePlus,
  Bold,
  Italic,
  List,
  Quote,
  Link2,
  Eye,
  Send,
  Check,
  ArrowRight,
  ArrowLeft,
  X,
  Sparkles,
} from 'lucide-react'
import { Container, Button, CategoryPill, Avatar } from '../components/ui'
import { categories, author } from '../data/mock'
import { useStore } from '../store'

const steps = ['Jenis', 'Tulis', 'Pratinjau', 'Publikasi']

const covers = [
  'linear-gradient(135deg,#38bdf8,#0369a1)',
  'linear-gradient(135deg,#a78bfa,#6d28d9)',
  'linear-gradient(135deg,#34d399,#0f766e)',
  'linear-gradient(135deg,#fb923c,#c2410c)',
  'linear-gradient(135deg,#f472b6,#be185d)',
]

export default function Tulis() {
  const { addDraft } = useStore()
  const [step, setStep] = useState(0)
  const [type, setType] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('teknologi')
  const [cover, setCover] = useState(covers[0])
  const [body, setBody] = useState('')
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [published, setPublished] = useState(false)

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1))
  const prev = () => setStep((s) => Math.max(s - 1, 0))

  const addTag = (e) => {
    e.preventDefault()
    const v = tagInput.trim().toLowerCase().replace(/^#/, '')
    if (v && !tags.includes(v) && tags.length < 6) setTags([...tags, v])
    setTagInput('')
  }

  const publish = () => {
    addDraft({
      type,
      title: title.trim() || 'Tanpa Judul',
      category,
      cover,
      body,
      tags,
      status: 'published',
    })
    setPublished(true)
    setStep(3)
  }

  const saveDraft = () => {
    addDraft({
      type,
      title: title.trim() || 'Draf Tanpa Judul',
      category,
      cover,
      body,
      tags,
      status: 'draft',
    })
    setPublished('draft')
    setStep(3)
  }

  const canWriteNext = title.trim().length > 2 && body.trim().length > 10

  return (
    <Container className="max-w-4xl py-12 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700">
          <Sparkles size={13} /> Studio Penulisan
        </span>
        <h1 className="mt-4 font-display text-4xl font-600 text-ink sm:text-5xl">
          Bagikan ilmumu
        </h1>
      </div>

      {/* Stepper */}
      <div className="mx-auto mt-10 flex max-w-xl items-center">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold transition-all ${
                  i < step
                    ? 'bg-sky-600 text-white'
                    : i === step
                      ? 'bg-sky-600 text-white ring-4 ring-sky-100'
                      : 'bg-sky-50 text-sky-400'
                }`}
              >
                {i < step ? <Check size={16} /> : i + 1}
              </div>
              <span
                className={`text-xs font-semibold ${i <= step ? 'text-sky-700' : 'text-ink-soft'}`}
              >
                {s}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="mx-2 h-0.5 flex-1 rounded-full bg-sky-50">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all duration-500"
                  style={{ width: i < step ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12">
        <AnimatePresence mode="wait">
          {/* STEP 0 — choose type */}
          {step === 0 && (
            <Step key="type">
              <h2 className="text-center font-display text-2xl font-600 text-ink">
                Apa yang ingin kamu buat?
              </h2>
              <p className="mt-1 text-center text-ink-soft">
                Pilih jenis konten yang sesuai dengan tujuanmu.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <TypeCard
                  icon={BookOpen}
                  active={type === 'materi'}
                  onClick={() => setType('materi')}
                  title="Materi Pembelajaran"
                  desc="Konten terstruktur untuk mengajarkan suatu topik dari dasar, lengkap dengan referensi."
                  color="#0ea5e9"
                />
                <TypeCard
                  icon={Newspaper}
                  active={type === 'artikel'}
                  onClick={() => setType('artikel')}
                  title="Artikel Edukasi"
                  desc="Tulisan bebas berisi gagasan, opini, atau wawasan edukatif untuk dibaca komunitas."
                  color="#7c3aed"
                />
              </div>
              <div className="mt-10 flex justify-end">
                <Button onClick={next} disabled={!type}>
                  Lanjut <ArrowRight size={16} />
                </Button>
              </div>
            </Step>
          )}

          {/* STEP 1 — write */}
          {step === 1 && (
            <Step key="write">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-600 text-ink">
                  Tulis & susun {type === 'materi' ? 'materi' : 'artikel'}
                </h2>
                <CategoryPill id={category} />
              </div>

              {/* Cover picker */}
              <div className="mt-6">
                <label className="text-sm font-semibold text-ink">Thumbnail</label>
                <div className="mt-2 flex gap-2">
                  {covers.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCover(c)}
                      className={`h-14 w-20 rounded-xl ring-2 transition-all ${
                        cover === c ? 'ring-sky-500 ring-offset-2' : 'ring-transparent'
                      }`}
                      style={{ background: c }}
                      aria-label="Pilih thumbnail"
                    />
                  ))}
                  <button className="grid h-14 w-20 place-items-center rounded-xl border-2 border-dashed border-sky-200 text-sky-400 transition-colors hover:border-sky-400">
                    <ImagePlus size={20} />
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <label className="text-sm font-semibold text-ink">Judul</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={`Judul ${type === 'materi' ? 'materi' : 'artikel'} yang menarik…`}
                  className="mt-2 w-full rounded-2xl border border-sky-200 bg-white px-4 py-3 font-display text-xl outline-none focus:border-sky-400"
                />
              </div>

              <div className="mt-5">
                <label className="text-sm font-semibold text-ink">Kategori</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-sky-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Editor */}
              <div className="mt-5">
                <label className="text-sm font-semibold text-ink">Konten</label>
                <div className="mt-2 overflow-hidden rounded-2xl border border-sky-200 bg-white focus-within:border-sky-400">
                  <div className="flex items-center gap-1 border-b border-sky-100 bg-paper-warm px-3 py-2">
                    {[Bold, Italic, List, Quote, Link2, ImagePlus].map((Icon, i) => (
                      <button
                        key={i}
                        className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-sky-100 hover:text-sky-700"
                        type="button"
                      >
                        <Icon size={16} />
                      </button>
                    ))}
                    <span className="ml-auto text-xs text-ink-soft">
                      {body.trim() ? body.trim().split(/\s+/).length : 0} kata
                    </span>
                  </div>
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Mulai menulis di sini… Bagikan pengetahuanmu dengan jelas dan terstruktur. Pisahkan paragraf dengan baris kosong."
                    rows={10}
                    className="w-full resize-y px-4 py-3 text-[15px] leading-relaxed outline-none"
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="mt-5">
                <label className="text-sm font-semibold text-ink">Tag (maks 6)</label>
                <div className="mt-2 flex flex-wrap items-center gap-2 rounded-2xl border border-sky-200 bg-white p-2">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-sm text-sky-700"
                    >
                      #{t}
                      <button onClick={() => setTags(tags.filter((x) => x !== t))}>
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                  <form onSubmit={addTag} className="flex-1">
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder={tags.length ? '' : 'Ketik tag lalu Enter…'}
                      className="w-full min-w-24 bg-transparent px-2 py-1 text-sm outline-none"
                    />
                  </form>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between">
                <Button variant="ghost" onClick={prev}>
                  <ArrowLeft size={16} /> Kembali
                </Button>
                <Button onClick={next} disabled={!canWriteNext}>
                  Pratinjau <Eye size={16} />
                </Button>
              </div>
              {!canWriteNext && (
                <p className="mt-2 text-right text-xs text-ink-soft">
                  Isi judul & konten untuk melanjutkan.
                </p>
              )}
            </Step>
          )}

          {/* STEP 2 — preview */}
          {step === 2 && (
            <Step key="preview">
              <h2 className="font-display text-2xl font-600 text-ink">Pratinjau</h2>
              <p className="mt-1 text-ink-soft">
                Beginilah tampilan kontenmu setelah dipublikasikan.
              </p>

              <div className="mt-6 overflow-hidden rounded-3xl border border-sky-100 bg-white card-soft">
                <div className="h-44 sm:h-56" style={{ background: cover }}>
                  <div className="h-full w-full bg-grain opacity-40" />
                </div>
                <div className="p-6 sm:p-8">
                  <CategoryPill id={category} />
                  <h1 className="mt-3 font-display text-3xl font-600 leading-tight text-ink text-balance">
                    {title || 'Tanpa Judul'}
                  </h1>
                  <div className="mt-4 flex items-center gap-2.5 border-b border-sky-50 pb-5">
                    <Avatar person={{ avatar: author.avatar, color: '#0ea5e9' }} size={38} />
                    <div>
                      <p className="text-sm font-semibold text-ink">{author.name}</p>
                      <p className="text-xs text-ink-soft">
                        Baru saja ·{' '}
                        {type === 'materi' ? 'Materi' : 'Artikel'}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-4">
                    {body.split(/\n{2,}/).filter(Boolean).map((p, i) => (
                      <p key={i} className="leading-[1.85] text-ink-soft">
                        {p}
                      </p>
                    ))}
                  </div>
                  {tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <span key={t} className="rounded-full bg-sky-50 px-3 py-1 text-sm text-sky-700">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
                <Button variant="ghost" onClick={prev}>
                  <ArrowLeft size={16} /> Edit lagi
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={saveDraft}>
                    Simpan sebagai draf
                  </Button>
                  <Button onClick={publish}>
                    <Send size={16} /> Publikasikan
                  </Button>
                </div>
              </div>
            </Step>
          )}

          {/* STEP 3 — done */}
          {step === 3 && (
            <Step key="done">
              <div className="rounded-3xl border border-sky-100 bg-white p-10 text-center card-soft">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                  className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600"
                >
                  <Check size={40} strokeWidth={2.5} />
                </motion.div>
                <h2 className="mt-6 font-display text-3xl font-600 text-ink">
                  {published === 'draft' ? 'Draf tersimpan!' : 'Berhasil dipublikasikan!'}
                </h2>
                <p className="mx-auto mt-2 max-w-md text-ink-soft">
                  {published === 'draft'
                    ? 'Kontenmu disimpan dengan aman. Kamu bisa melanjutkannya kapan saja dari halaman profil.'
                    : 'Kontenmu kini dapat diakses oleh publik. Bagikan tautannya dan biarkan ilmu menyebar!'}
                </p>

                {published !== 'draft' && (
                  <div className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-full border border-sky-200 bg-paper-warm px-4 py-2.5">
                    <Link2 size={15} className="text-sky-500" />
                    <span className="truncate text-sm text-ink-soft">
                      sandukasi.id/{type}/{(title || 'konten').toLowerCase().replace(/\s+/g, '-').slice(0, 28)}
                    </span>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button as={Link} to="/profil">
                    Lihat di profil
                  </Button>
                  <Button as={Link} to="/tulis" variant="outline" onClick={() => window.location.reload()}>
                    Tulis lagi
                  </Button>
                </div>
              </div>
            </Step>
          )}
        </AnimatePresence>
      </div>
    </Container>
  )
}

function Step({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function TypeCard({ icon: Icon, title, desc, color, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`group flex flex-col rounded-3xl border-2 bg-white p-6 text-left transition-all ${
        active ? 'border-sky-500 shadow-[0_18px_40px_-20px_rgba(2,132,199,0.6)]' : 'border-sky-100 hover:border-sky-200'
      }`}
    >
      <span
        className="grid h-14 w-14 place-items-center rounded-2xl"
        style={{ background: `${color}1a`, color }}
      >
        <Icon size={26} />
      </span>
      <h3 className="mt-4 font-display text-xl font-600 text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{desc}</p>
      <span
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity ${
          active ? 'text-sky-600 opacity-100' : 'opacity-0'
        }`}
      >
        <Check size={15} /> Dipilih
      </span>
    </button>
  )
}

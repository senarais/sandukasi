import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Newspaper,
  MessagesSquare,
  PenLine,
  Share2,
  Users,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { Container, Button, SectionLabel } from '../components/ui'
import { Reveal, MaterialCard, ArticleCard } from '../components/cards'
import { materials, articles, platformStats, categories } from '../data/mock'

const features = [
  {
    icon: BookOpen,
    title: 'Materi Belajar',
    desc: 'Pelajari materi terstruktur dari berbagai kategori, lengkap dengan ilustrasi dan referensi.',
    to: '/materi',
    color: '#0ea5e9',
  },
  {
    icon: Newspaper,
    title: 'Artikel Edukasi',
    desc: 'Jelajahi tulisan dari beragam kontributor dan simpan favoritmu ke koleksi pribadi.',
    to: '/artikel',
    color: '#7c3aed',
  },
  {
    icon: MessagesSquare,
    title: 'Forum Diskusi',
    desc: 'Bertanya, menjawab, dan berdiskusi bersama komunitas pembelajar yang aktif.',
    to: '/forum',
    color: '#0d9488',
  },
  {
    icon: PenLine,
    title: 'Tulis & Bagikan',
    desc: 'Tulis materi atau artikelmu sendiri dengan editor yang nyaman, lalu bagikan ke publik.',
    to: '/tulis',
    color: '#ea580c',
  },
]

const steps = [
  { icon: Sparkles, title: 'Pilih Jenis Konten', desc: 'Tentukan apakah ingin menulis materi pembelajaran atau artikel edukasi.' },
  { icon: PenLine, title: 'Tulis & Susun', desc: 'Gunakan editor untuk menyusun konten, tambahkan gambar, kategori, dan tag.' },
  { icon: BookOpen, title: 'Pratinjau', desc: 'Lihat tampilan konten sebelum dipublikasikan agar tampil rapi.' },
  { icon: Share2, title: 'Publikasi & Bagikan', desc: 'Konten tayang ke publik dan kamu mendapat tautan untuk dibagikan.' },
]

export default function Landing() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <PopularMaterials />
      <LatestArticles />
      <HowItWorks />
      <CTA />
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-mesh">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-60" />
      <Container className="relative grid items-center gap-12 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/70 px-3 py-1.5 text-xs font-semibold text-sky-700 backdrop-blur">
              <Sparkles size={13} /> Platform belajar berbasis komunitas
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-5xl font-600 leading-[1.05] tracking-tight text-ink text-balance sm:text-6xl lg:text-7xl"
          >
            Tempat bersandar &{' '}
            <span className="relative whitespace-nowrap text-sky-600">
              bertumbuh
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C60 3 140 2 298 7"
                  stroke="#38bdf8"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            dalam ilmu.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            Sandukasi memudahkan siapa saja untuk belajar, mengajar, dan berbagi ilmu
            secara terbuka. Baca materi, tulis karyamu, dan berdiskusi bersama komunitas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button as={Link} to="/materi" className="px-6 py-3 text-base">
              Mulai Belajar <ArrowRight size={18} />
            </Button>
            <Button as={Link} to="/tulis" variant="outline" className="px-6 py-3 text-base">
              <PenLine size={16} /> Bagikan Ilmu
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex items-center gap-3 text-sm text-ink-soft"
          >
            <div className="flex -space-x-2">
              {categories.slice(0, 4).map((c) => (
                <span
                  key={c.id}
                  className="h-8 w-8 rounded-full border-2 border-paper"
                  style={{ background: c.color }}
                />
              ))}
            </div>
            <span>
              <strong className="text-ink">850+ kontributor</strong> berbagi ilmu di sini
            </span>
          </motion.div>
        </div>

        <HeroVisual />
      </Container>
    </section>
  )
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative hidden lg:block"
    >
      <div className="relative mx-auto w-full max-w-md">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="card-soft rounded-3xl border border-sky-100 bg-white p-5"
        >
          <div className="h-32 rounded-2xl" style={{ background: 'linear-gradient(135deg,#38bdf8,#0369a1)' }} />
          <div className="mt-4 h-3 w-2/3 rounded-full bg-sky-100" />
          <div className="mt-2 h-3 w-full rounded-full bg-sky-50" />
          <div className="mt-2 h-3 w-4/5 rounded-full bg-sky-50" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="card-soft absolute -bottom-8 -left-10 w-56 rounded-2xl border border-sky-100 bg-white p-4"
        >
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-600">
              <Users size={16} />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">Forum aktif</p>
              <p className="text-[11px] text-ink-soft">24 balasan baru</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="card-soft absolute -right-8 top-6 rounded-2xl border border-sky-100 bg-white px-4 py-3"
        >
          <div className="flex items-center gap-1 text-amber-500">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="text-sm">{s}</span>
            ))}
          </div>
          <p className="mt-1 text-[11px] font-semibold text-ink">4.8 rating materi</p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function Stats() {
  return (
    <Container>
      <div className="-mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-sky-100 bg-sky-100 shadow-sm md:grid-cols-4">
        {platformStats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="bg-white">
            <div className="p-6 text-center">
              <p className="font-display text-3xl font-700 text-sky-600">{s.value}</p>
              <p className="mt-1 text-sm text-ink-soft">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

function Features() {
  return (
    <Container className="py-20">
      <Reveal className="max-w-2xl">
        <SectionLabel>Satu platform, banyak cara belajar</SectionLabel>
        <h2 className="mt-4 font-display text-4xl font-600 text-ink text-balance">
          Belajar, mengajar, dan berbagi dalam satu ruang.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.07}>
            <Link
              to={f.to}
              className="card-soft card-hover group flex h-full flex-col rounded-3xl border border-sky-100 bg-white p-6"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl"
                style={{ background: `${f.color}1a`, color: f.color }}
              >
                <f.icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl font-600 text-ink">{f.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{f.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-600 transition-transform group-hover:gap-2">
                Jelajahi <ArrowRight size={15} />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

function PopularMaterials() {
  return (
    <Container className="py-12">
      <div className="flex items-end justify-between gap-4">
        <Reveal>
          <SectionLabel>Materi Populer</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-600 text-ink">Mulai dari sini</h2>
        </Reveal>
        <Link to="/materi" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-sky-600 hover:gap-2 sm:flex">
          Lihat semua <ArrowRight size={15} />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {materials.slice(0, 3).map((m, i) => (
          <Reveal key={m.id} delay={i * 0.08}>
            <MaterialCard m={m} />
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

function LatestArticles() {
  return (
    <Container className="py-12">
      <div className="flex items-end justify-between gap-4">
        <Reveal>
          <SectionLabel>Artikel Terbaru</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-600 text-ink">Bacaan pilihan</h2>
        </Reveal>
        <Link to="/artikel" className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-sky-600 hover:gap-2 sm:flex">
          Lihat semua <ArrowRight size={15} />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {articles.slice(0, 4).map((a, i) => (
          <Reveal key={a.id} delay={i * 0.07}>
            <ArticleCard a={a} />
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

function HowItWorks() {
  return (
    <section className="py-20">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel>Alur Berbagi Ilmu</SectionLabel>
          <h2 className="mt-4 font-display text-4xl font-600 text-ink text-balance">
            Bagikan ilmumu dalam empat langkah
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="relative h-full rounded-3xl border border-sky-100 bg-white p-6">
                <span className="font-display text-5xl font-700 text-sky-100">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-2xl bg-sky-50 text-sky-600">
                  <s.icon size={20} />
                </span>
                <h3 className="mt-3 font-display text-lg font-600 text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function CTA() {
  return (
    <Container className="py-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-sky-700 px-8 py-14 text-center sm:px-16">
          <div className="absolute inset-0 bg-sky-mesh opacity-60" />
          <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-600 leading-tight text-white text-balance sm:text-5xl">
              Ilmu yang dibagikan tidak pernah berkurang.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sky-100">
              Bergabunglah dengan komunitas Sandukasi. Tulis materi atau artikelmu hari ini
              dan jadi bagian dari gerakan berbagi ilmu secara terbuka.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                as={Link}
                to="/tulis"
                className="bg-white px-7 py-3 text-base text-sky-700 hover:bg-sky-50"
              >
                <PenLine size={17} /> Mulai Menulis
              </Button>
              <Button
                as={Link}
                to="/forum"
                className="border border-sky-400/60 bg-sky-600/40 px-7 py-3 text-base text-white hover:bg-sky-600/60"
              >
                Lihat Diskusi
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  )
}

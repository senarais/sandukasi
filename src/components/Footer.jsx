import { Link } from 'react-router-dom'
import { Logo } from './Navbar'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sky-100 bg-paper-warm">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo />
              <span className="font-display text-xl font-600 text-ink">Sandukasi</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Tempat bersandar dan bertumbuh dalam ilmu. Belajar, mengajar, dan berbagi
              secara terbuka untuk semua.
            </p>
          </div>
          <FootCol
            title="Jelajahi"
            items={[
              ['Materi', '/materi'],
              ['Artikel', '/artikel'],
              ['Forum Diskusi', '/forum'],
            ]}
          />
          <FootCol
            title="Komunitas"
            items={[
              ['Tulis Konten', '/tulis'],
              ['Profil Saya', '/profil'],
              ['Jadi Kontributor', '/tulis'],
            ]}
          />
          <FootCol
            title="Tentang"
            items={[
              ['Visi & Misi', '/'],
              ['Pedoman Komunitas', '/'],
              ['Kontak', '/'],
            ]}
          />
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-sky-100 pt-6 text-sm text-ink-soft sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sandukasi. Prototype edukasi komunitas.</p>
          <p className="text-xs">Dibuat oleh Ihsan Ramadhan · 12409031030056</p>
        </div>
      </Container>
    </footer>
  )
}

function FootCol({ title, items }) {
  return (
    <div>
      <h4 className="font-display text-sm font-600 text-ink">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-sm text-ink-soft transition-colors hover:text-sky-700">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

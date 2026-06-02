import { Link } from 'react-router-dom'
import { Container, Button } from '../components/ui'
import { Logo } from '../components/Navbar'

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <Logo size={56} />
      <h1 className="mt-6 font-display text-6xl font-700 text-sky-600">404</h1>
      <p className="mt-2 font-display text-2xl font-600 text-ink">Halaman tidak ditemukan</p>
      <p className="mt-2 max-w-sm text-ink-soft">
        Sepertinya kamu tersesat. Mari kembali dan lanjutkan belajar.
      </p>
      <Button as={Link} to="/" className="mt-6">
        Kembali ke Beranda
      </Button>
    </Container>
  )
}

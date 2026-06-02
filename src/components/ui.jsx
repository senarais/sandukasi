import { getCategory } from '../data/mock'

// Avatar bulat dengan inisial
export function Avatar({ person, size = 36 }) {
  const color = person?.color || '#0ea5e9'
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `linear-gradient(135deg, ${color}, ${shade(color)})`,
      }}
      aria-hidden="true"
    >
      {person?.avatar || '?'}
    </span>
  )
}

function shade(hex) {
  // gelapkan warna sedikit untuk gradient avatar
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, (n >> 16) - 40)
  const g = Math.max(0, ((n >> 8) & 255) - 40)
  const b = Math.max(0, (n & 255) - 40)
  return `rgb(${r},${g},${b})`
}

export function CategoryPill({ id, className = '' }) {
  const cat = getCategory(id)
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${className}`}
      style={{ color: cat.color, background: hexA(cat.color, 0.12) }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: cat.color }} />
      {cat.label}
    </span>
  )
}

export function hexA(hex, a) {
  const n = parseInt(hex.replace('#', ''), 16)
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

export function Stars({ value = 0, size = 14, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`Rating ${value}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.8 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"
            fill={i <= Math.round(value) ? '#f59e0b' : '#e2e8f0'}
          />
        </svg>
      ))}
    </span>
  )
}

export function Button({ as: As = 'button', variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 text-sm px-5 py-2.5 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none'
  const styles = {
    primary:
      'bg-sky-600 text-white shadow-[0_8px_20px_-8px_rgba(2,132,199,0.7)] hover:bg-sky-700 hover:shadow-[0_12px_26px_-10px_rgba(2,132,199,0.8)]',
    ghost: 'text-sky-700 hover:bg-sky-50',
    outline: 'border border-sky-200 text-sky-700 bg-white hover:border-sky-400 hover:bg-sky-50',
    soft: 'bg-sky-50 text-sky-700 hover:bg-sky-100',
  }
  return <As className={`${base} ${styles[variant]} ${className}`} {...props} />
}

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-600">
      <span className="h-px w-6 bg-sky-400" />
      {children}
    </span>
  )
}

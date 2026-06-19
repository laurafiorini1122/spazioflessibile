import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Tone = 'terracotta' | 'senape' | 'oliva' | 'crema' | 'terracotta-chiara'

type CommonProps = {
  numero: string
  etichetta: string
  titolo: string
  descrizione: string
  tono: Tone
  span?: string
  ratio?: string
  evidenza?: boolean
  children?: ReactNode
}

type InternalProps = CommonProps & { to: string; href?: never; esterno?: false }
type ExternalProps = CommonProps & { href: string; to?: never; esterno: true }

type Props = InternalProps | ExternalProps

const toneStyles: Record<Tone, { bg: string; text: string; muted: string; eyebrow: string; border: string }> = {
  terracotta: {
    bg: 'bg-terracotta',
    text: 'text-crema',
    muted: 'text-crema/85',
    eyebrow: 'text-crema/70',
    border: 'border-terracotta',
  },
  'terracotta-chiara': {
    bg: 'bg-terracotta-chiara',
    text: 'text-petrolio',
    muted: 'text-petrolio/80',
    eyebrow: 'text-petrolio/60',
    border: 'border-terracotta-chiara',
  },
  senape: {
    bg: 'bg-senape',
    text: 'text-petrolio',
    muted: 'text-petrolio/85',
    eyebrow: 'text-petrolio/65',
    border: 'border-senape',
  },
  oliva: {
    bg: 'bg-oliva',
    text: 'text-crema',
    muted: 'text-crema/85',
    eyebrow: 'text-crema/70',
    border: 'border-oliva',
  },
  crema: {
    bg: 'bg-crema',
    text: 'text-petrolio',
    muted: 'text-petrolio/80',
    eyebrow: 'text-petrolio/60',
    border: 'border-petrolio',
  },
}

export function ModuloCard(props: Props) {
  const { numero, etichetta, titolo, descrizione, tono, span, ratio, evidenza, children } = props
  const styles = toneStyles[tono]
  const borderExtra = tono === 'crema' ? 'border-2' : 'border'

  const Inner = (
    <article
      className={`group relative h-full ${styles.bg} ${styles.text} ${borderExtra} ${styles.border} rounded-cassetto shadow-cassetto overflow-hidden p-7 md:p-9 flex flex-col justify-between transition-all duration-300 ease-cassetto hover:-translate-y-1.5 hover:shadow-cassetto-hover focus-within:-translate-y-1.5 ${ratio ?? ''}`}
    >
      <div
        className={`pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full border-2 ${
          tono === 'crema' ? 'border-petrolio/30' : 'border-current opacity-40'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute -top-2 -right-2 h-16 w-16 rounded-full ${
          tono === 'crema' ? 'bg-petrolio/10' : 'bg-current opacity-15'
        }`}
        aria-hidden="true"
      />

      <header className="relative">
        <div className={`flex items-center gap-3 text-xs uppercase tracking-[0.22em] ${styles.eyebrow}`}>
          <span className="font-display text-base not-italic tracking-normal">{numero}</span>
          <span aria-hidden="true">·</span>
          <span>{etichetta}</span>
        </div>
        <h2
          className={`mt-5 font-display ${evidenza ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'} leading-[1.05] ${styles.text}`}
          style={{ fontFamily: 'inherit' }}
        >
          {titolo}
        </h2>
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${styles.muted} max-w-md`}>
          {descrizione}
        </p>
        {children && <div className={`mt-5 ${styles.muted}`}>{children}</div>}
      </header>

      <footer className="relative mt-8 flex items-center justify-between">
        <span className={`inline-flex items-center gap-2 font-medium ${styles.text}`}>
          {props.esterno ? 'Vai al sito' : 'Apri il cassetto'}
          <svg
            className="transition-transform duration-300 ease-cassetto group-hover:translate-x-1.5"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {props.esterno && (
          <span className={`text-xs uppercase tracking-[0.2em] ${styles.eyebrow}`}>esterno</span>
        )}
      </footer>
    </article>
  )

  const className = `block h-full ${span ?? ''}`

  if (props.esterno) {
    return (
      <a href={props.href} target="_blank" rel="noreferrer" className={className}>
        {Inner}
      </a>
    )
  }
  return (
    <Link to={props.to} className={className}>
      {Inner}
    </Link>
  )
}

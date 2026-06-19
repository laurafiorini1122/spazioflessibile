import { Link, Navigate, useParams } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { getQuaderno } from '@/data/quaderni'

export function QuadernoScheda() {
  const { slug } = useParams<{ slug: string }>()
  const q = slug ? getQuaderno(slug) : undefined

  if (!q) return <Navigate to="/quaderni" replace />

  const pdfDisponibile = q.stato === 'disponibile' && Boolean(q.pdfUrl)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <header className="border-b border-osso/60 bg-crema">
          <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
            <Link
              to="/quaderni"
              className="inline-flex items-center gap-2 text-sm text-petrolio-medio hover:text-petrolio transition-colors mb-8"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Tutti i quaderni
            </Link>
            <p className="eyebrow mb-4">quaderno {q.numero}</p>
            <h1 className="font-display text-4xl md:text-5xl text-petrolio leading-[1.05]">
              {q.titolo}
            </h1>
            <p className="mt-3 text-lg md:text-xl text-petrolio-medio italic">{q.sottotitolo}</p>
          </div>
        </header>

        <article className="mx-auto max-w-3xl px-5 py-12 md:py-16">
          <p className="text-lg leading-relaxed text-inchiostro/85">{q.descrizione}</p>

          <div className="mt-10 rounded-cassetto border border-osso bg-white/60 p-7 md:p-9">
            <div className="grid gap-5 md:grid-cols-2 md:items-center">
              <div>
                <p className="eyebrow mb-2">stato</p>
                <p className="font-display text-2xl text-petrolio">
                  {q.stato === 'disponibile' ? 'Disponibile' : 'In preparazione'}
                </p>
                {q.pagine && (
                  <p className="mt-2 text-sm text-petrolio-medio">{q.pagine} pagine previste</p>
                )}
              </div>
              <div className="flex flex-col gap-3">
                {pdfDisponibile ? (
                  <a
                    href={q.pdfUrl}
                    className="inline-flex items-center justify-center gap-2 bg-petrolio text-crema px-5 py-3 rounded-cassetto-sm font-medium hover:bg-inchiostro transition-colors"
                  >
                    Scarica il PDF
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 bg-osso/60 text-petrolio-medio px-5 py-3 rounded-cassetto-sm font-medium cursor-not-allowed">
                    PDF in arrivo
                  </span>
                )}
                <a
                  href={q.tracceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-petrolio text-petrolio px-5 py-3 rounded-cassetto-sm font-medium hover:bg-petrolio hover:text-crema transition-colors"
                >
                  Apri il percorso su Tracce
                </a>
              </div>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}

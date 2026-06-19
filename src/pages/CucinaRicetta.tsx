import { Link, Navigate, useParams } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { getRicetta } from '@/data/cucina'

export function CucinaRicetta() {
  const { slug } = useParams<{ slug: string }>()
  const r = slug ? getRicetta(slug) : undefined

  if (!r) return <Navigate to="/cucina" replace />

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <header className="border-b border-osso/60 bg-crema">
          <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
            <Link
              to="/cucina"
              className="inline-flex items-center gap-2 text-sm text-petrolio-medio hover:text-petrolio transition-colors mb-8"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Tutte le ricette
            </Link>
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="text-xs uppercase tracking-[0.2em] bg-osso/60 text-petrolio px-2.5 py-1 rounded-full">
                {r.categoria}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] bg-petrolio text-crema px-2.5 py-1 rounded-full">
                {r.stagione}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl text-petrolio leading-[1.05]">
              {r.titolo}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-petrolio-medio leading-relaxed">
              {r.introduzione}
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-sm text-petrolio-medio">
              {r.porzioni && <span>Per {r.porzioni} persone</span>}
              {r.tempo && <span>{r.tempo}</span>}
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-3xl px-5 py-12 md:py-16">
          <div className="rounded-cassetto border-2 border-dashed border-osso bg-crema-scura/30 p-8 md:p-12 text-center">
            <p className="eyebrow mb-4">contenuto placeholder</p>
            <p className="font-display text-2xl md:text-3xl text-petrolio leading-snug max-w-xl mx-auto">
              La ricetta vera arriva con il prossimo aggiornamento.
            </p>
            <p className="mt-5 text-petrolio-medio max-w-lg mx-auto">
              Qui troveranno posto ingredienti, procedimento, note di stagione e qualche variante regionale.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}

import { Link, useParams, Navigate } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { getRegola, regole } from '@/data/bonton'

export function BonTonRegola() {
  const { slug } = useParams<{ slug: string }>()
  const regola = slug ? getRegola(slug) : undefined

  if (!regola) return <Navigate to="/bon-ton" replace />

  const indice = regole.findIndex((r) => r.slug === regola.slug)
  const prossima = regole[indice + 1]

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <header className="border-b border-osso/60 bg-crema">
          <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
            <Link
              to="/bon-ton"
              className="inline-flex items-center gap-2 text-sm text-petrolio-medio hover:text-petrolio transition-colors mb-8"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Torna all{'’'}indice
            </Link>
            <p className="eyebrow mb-4">regola {regola.numero}</p>
            <h1 className="font-display text-4xl md:text-5xl text-petrolio leading-[1.05]">
              {regola.titolo}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-petrolio-medio leading-relaxed">
              {regola.sommario}
            </p>
          </div>
        </header>

        <article className="mx-auto max-w-3xl px-5 py-12 md:py-16">
          <section>
            <p className="eyebrow mb-3">perché</p>
            <p className="text-lg leading-relaxed text-inchiostro/85">{regola.perche}</p>
          </section>

          <section className="mt-12">
            <p className="eyebrow mb-5">prima e dopo</p>
            <div className="grid gap-5">
              {regola.esempi.map((es, i) => (
                <div key={i} className="rounded-cassetto border border-osso bg-white/60 p-6 md:p-8">
                  <div className="grid gap-5 md:grid-cols-2 md:gap-7">
                    <div>
                      <p className="eyebrow mb-2 text-terracotta">prima</p>
                      <p className="font-display text-lg md:text-xl leading-relaxed text-petrolio/80 italic">
                        {es.prima}
                      </p>
                    </div>
                    <div>
                      <p className="eyebrow mb-2 text-oliva">dopo</p>
                      <p className="font-display text-lg md:text-xl leading-relaxed text-petrolio">
                        {es.dopo}
                      </p>
                    </div>
                  </div>
                  {es.nota && (
                    <p className="mt-5 pt-5 border-t border-osso text-sm text-petrolio-medio">
                      {es.nota}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {prossima && (
            <section className="mt-16 border-t border-osso pt-10">
              <p className="eyebrow mb-3">regola successiva</p>
              <Link
                to={`/bon-ton/${prossima.slug}`}
                className="group inline-flex items-baseline gap-4"
              >
                <span className="font-display text-2xl text-senape">{prossima.numero}</span>
                <span className="font-display text-2xl md:text-3xl text-petrolio link-sottolineato">
                  {prossima.titolo}
                </span>
              </Link>
            </section>
          )}
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}

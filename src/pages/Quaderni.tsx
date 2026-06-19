import { Link } from 'react-router-dom'
import { PageShell } from '@/components/PageShell'
import { quaderni } from '@/data/quaderni'

export function Quaderni() {
  return (
    <PageShell
      eyebrow="sezione 04"
      title="Quaderni di Autoriflessione"
      intro="Quaderni di lavoro collegati ai percorsi della sezione Tracce di Stagione Autentica. Si scaricano, si compilano, si lasciano respirare."
    >
      <div className="grid gap-5 md:gap-6 md:grid-cols-2">
        {quaderni.map((q) => (
          <article
            key={q.slug}
            className="rounded-cassetto border border-osso bg-white/60 shadow-cassetto hover:shadow-cassetto-hover transition-shadow flex flex-col"
          >
            <div className="p-7 md:p-9 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-3xl md:text-4xl text-terracotta leading-none">
                  {q.numero}
                </span>
                {q.stato === 'in-preparazione' ? (
                  <span className="text-xs uppercase tracking-[0.2em] text-petrolio-medio border border-osso px-2.5 py-1 rounded-full">
                    in preparazione
                  </span>
                ) : (
                  <span className="text-xs uppercase tracking-[0.2em] text-oliva border border-oliva/40 px-2.5 py-1 rounded-full">
                    disponibile
                  </span>
                )}
              </div>
              <h2 className="mt-5 font-display text-2xl md:text-3xl text-petrolio leading-tight">
                {q.titolo}
              </h2>
              <p className="mt-2 text-petrolio-medio italic">{q.sottotitolo}</p>
              <p className="mt-5 text-base md:text-lg text-inchiostro/85 leading-relaxed">
                {q.descrizione}
              </p>
              {q.pagine && (
                <p className="mt-5 text-sm text-petrolio-medio">{q.pagine} pagine</p>
              )}
            </div>
            <div className="border-t border-osso px-7 md:px-9 py-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to={`/quaderni/${q.slug}`} className="text-sm font-medium link-sottolineato">
                Apri la scheda
              </Link>
              <a
                href={q.tracceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium link-sottolineato"
              >
                Pagina Tracce ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-12 max-w-2xl text-petrolio-medio">
        Nuovi quaderni vengono pubblicati man mano che i percorsi Tracce si chiudono. I PDF saranno disponibili al rilascio.
      </p>
    </PageShell>
  )
}

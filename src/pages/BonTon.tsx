import { Link } from 'react-router-dom'
import { PageShell } from '@/components/PageShell'
import { regole } from '@/data/bonton'

export function BonTon() {
  return (
    <PageShell
      eyebrow="sezione 03"
      title="Bon Ton della Scrittura"
      intro="Regole pratiche per scrivere in italiano chiaro. Esempi prima e dopo, niente teoria gonfia."
    >
      <ol className="grid gap-5 md:gap-6">
        {regole.map((r) => (
          <li key={r.slug}>
            <Link
              to={`/bon-ton/${r.slug}`}
              className="group block rounded-cassetto border border-osso bg-white/60 hover:bg-white transition-colors shadow-cassetto hover:shadow-cassetto-hover p-7 md:p-9"
            >
              <div className="flex items-baseline gap-5 md:gap-7">
                <span className="font-display text-3xl md:text-4xl text-senape leading-none shrink-0">
                  {r.numero}
                </span>
                <div className="flex-1">
                  <h2 className="font-display text-2xl md:text-3xl text-petrolio leading-tight">
                    {r.titolo}
                  </h2>
                  <p className="mt-3 text-petrolio-medio text-base md:text-lg leading-relaxed">
                    {r.sommario}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-petrolio">
                    Leggi la regola
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-cassetto group-hover:translate-x-1"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <p className="mt-12 max-w-2xl text-petrolio-medio">
        Lo so, ne mancano molte. Le regole crescono nel tempo, come tutto il resto qui dentro.
      </p>
    </PageShell>
  )
}

import { Link } from 'react-router-dom'
import { PageShell } from '@/components/PageShell'
import { ricette } from '@/data/cucina'

export function Cucina() {
  return (
    <PageShell
      eyebrow="sezione 05"
      title="Cucina Mediterranea"
      intro="Ricette di casa, in stagione. Un quaderno aperto di piatti italiani, dalla colazione alla cena della domenica."
    >
      <div className="grid gap-5 md:gap-6 md:grid-cols-3">
        {ricette.map((r) => (
          <Link
            key={r.slug}
            to={`/cucina/${r.slug}`}
            className="group block rounded-cassetto border border-osso bg-white/60 shadow-cassetto hover:shadow-cassetto-hover transition-all duration-300 ease-cassetto hover:-translate-y-1 overflow-hidden"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-terracotta-chiara via-senape/50 to-oliva-chiara/70 relative">
              <div className="absolute inset-0 grid place-items-center">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-crema/80">
                  <path d="M12 3v9M7 8c0 2.8 2.2 5 5 5s5-2.2 5-5M5 21h14M7 21l1-5h8l1 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="absolute top-3 left-3 text-xs uppercase tracking-[0.2em] bg-crema text-petrolio px-2.5 py-1 rounded-full">
                {r.categoria}
              </span>
              <span className="absolute top-3 right-3 text-xs uppercase tracking-[0.2em] bg-petrolio text-crema px-2.5 py-1 rounded-full">
                {r.stagione}
              </span>
            </div>
            <div className="p-6">
              <h2 className="font-display text-2xl text-petrolio leading-tight">
                {r.titolo}
              </h2>
              <p className="mt-3 text-petrolio-medio leading-relaxed text-base">
                {r.introduzione}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-petrolio-medio">
                contenuto placeholder
              </p>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-12 max-w-2xl text-petrolio-medio">
        Le ricette qui sopra sono segnaposto: la sezione è pronta a crescere. Quando una ricetta è scritta davvero, sostituisce il placeholder.
      </p>
    </PageShell>
  )
}

import { Link } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 grid place-items-center px-5 py-20">
        <div className="max-w-xl text-center">
          <p className="eyebrow mb-5">404</p>
          <h1 className="font-display text-5xl md:text-6xl text-petrolio leading-[1.05]">
            Questo cassetto è vuoto.
          </h1>
          <p className="mt-6 text-lg text-petrolio-medio">
            La pagina che cercavi non c{'’'}è. Forse è stata spostata, forse non è mai esistita.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 bg-petrolio text-crema px-6 py-3 rounded-cassetto-sm font-medium hover:bg-inchiostro transition-colors"
          >
            Torna alla home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

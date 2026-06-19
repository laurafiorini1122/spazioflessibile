import { Link } from 'react-router-dom'

export function SiteFooter() {
  const anno = new Date().getFullYear()
  return (
    <footer className="border-t border-osso/70 bg-crema-scura/40 mt-24">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-petrolio">
            <span className="italic">spazio</span>flessibile
          </p>
          <p className="mt-3 text-sm text-petrolio-medio max-w-xs">
            Una libreria componibile di idee, scritture, oggetti e pratiche.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-3">Moduli interni</p>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/bon-ton" className="link-sottolineato">Bon Ton della Scrittura</Link></li>
            <li><Link to="/quaderni" className="link-sottolineato">Quaderni di Autoriflessione</Link></li>
            <li><Link to="/cucina" className="link-sottolineato">Cucina Mediterranea</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Moduli esterni</p>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a href="https://www.stagioneautentica.it/" target="_blank" rel="noreferrer" className="link-sottolineato">
                Stagione Autentica
              </a>
            </li>
            <li>
              <a href="https://www.studiomc3d.it/" target="_blank" rel="noreferrer" className="link-sottolineato">
                MC3D Studio
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-osso/60">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-petrolio-medio">
          © {anno} Spazio Flessibile. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  )
}

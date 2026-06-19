import { Link, NavLink } from 'react-router-dom'

type Props = { minimal?: boolean }

const navItems = [
  { to: '/bon-ton', label: 'Bon Ton' },
  { to: '/quaderni', label: 'Quaderni' },
  { to: '/cucina', label: 'Cucina' },
]

export function SiteHeader({ minimal = false }: Props) {
  return (
    <header className="w-full border-b border-osso/70 bg-crema/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:py-5">
        <Link
          to="/"
          className="font-display text-xl md:text-2xl text-petrolio tracking-tight"
          aria-label="Spazio Flessibile, vai alla home"
        >
          <span className="italic">spazio</span>
          <span className="font-medium">flessibile</span>
        </Link>

        {!minimal && (
          <nav aria-label="Sezioni principali">
            <ul className="flex items-center gap-1 md:gap-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-block rounded-cassetto-sm px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-petrolio text-crema'
                          : 'text-petrolio hover:bg-osso/60'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}

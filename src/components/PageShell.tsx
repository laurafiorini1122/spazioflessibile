import type { ReactNode } from 'react'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

type Props = {
  eyebrow?: string
  title: string
  intro?: string
  children: ReactNode
}

export function PageShell({ eyebrow, title, intro, children }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <header className="border-b border-osso/60">
          <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h1 className="font-display text-4xl md:text-6xl text-petrolio leading-[1.05] max-w-3xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-2xl text-lg md:text-xl text-petrolio-medio leading-relaxed">
                {intro}
              </p>
            )}
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">{children}</div>
      </main>
      <SiteFooter />
    </div>
  )
}

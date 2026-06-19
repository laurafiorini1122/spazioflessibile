import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ModuloCard } from '@/components/ModuloCard'

export function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader minimal />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-crema via-crema to-crema-scura/30 -z-10"
            aria-hidden="true"
          />
          <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 md:pt-24 md:pb-16">
            <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-end">
              <div className="md:col-span-8">
                <p className="eyebrow mb-5">una libreria componibile</p>
                <h1 className="font-display text-petrolio leading-[0.95] text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                  <span className="italic">spazio</span>
                  <span className="font-medium">flessibile</span>
                </h1>
              </div>
              <div className="md:col-span-4">
                <p className="text-lg md:text-xl text-petrolio-medio leading-relaxed">
                  Un contenitore di idee, scritture, oggetti e pratiche. Cinque moduli che si aprono come cassetti di una cassettiera componibile.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-24" aria-label="Moduli del sito">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 auto-rows-fr">
            <div className="md:col-span-7 md:row-span-2 md:min-h-[460px]">
              <ModuloCard
                esterno
                href="https://www.stagioneautentica.it/"
                numero="01"
                etichetta="sito esterno"
                titolo="Stagione Autentica"
                descrizione="Un sito letterario e autobiografico dedicato alla scrittura di sé e al passaggio verso il pensionamento. Racconti, percorsi di autoriflessione, scrittura come strumento di consapevolezza."
                tono="terracotta"
                evidenza
              />
            </div>

            <div className="md:col-span-5 md:min-h-[220px]">
              <ModuloCard
                esterno
                href="https://www.studiomc3d.it/"
                numero="02"
                etichetta="sito esterno"
                titolo="MC3D Studio"
                descrizione="Uno studio artigianale di stampa 3D. Oggetti di design, modellismo automobilistico in scala e diorami da collezione, progettati in Fusion 360 e rifiniti a mano."
                tono="oliva"
              />
            </div>

            <div className="md:col-span-5 md:min-h-[220px]">
              <ModuloCard
                to="/quaderni"
                numero="04"
                etichetta="sezione interna"
                titolo="Quaderni di Autoriflessione"
                descrizione="Quaderni di lavoro collegati ai percorsi Tracce: strumenti scritti, da scaricare o consultare, per dare forma alla propria stagione."
                tono="crema"
              />
            </div>

            <div className="md:col-span-7 md:min-h-[240px]">
              <ModuloCard
                to="/bon-ton"
                numero="03"
                etichetta="sezione interna"
                titolo="Bon Ton della Scrittura"
                descrizione="Regole pratiche per scrivere chiaro: come asciugare le frasi, togliere il gergo, smettere di usare il trattino lungo. Esempi prima e dopo."
                tono="senape"
              />
            </div>

            <div className="md:col-span-12 md:min-h-[220px]">
              <ModuloCard
                to="/cucina"
                numero="05"
                etichetta="sezione interna"
                titolo="Cucina Mediterranea"
                descrizione="Ricette di casa, in stagione. Un quaderno aperto di piatti italiani, dalla colazione alla cena della domenica."
                tono="terracotta-chiara"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-osso/60 bg-crema-scura/30">
          <div className="mx-auto max-w-3xl px-5 py-16 md:py-24 text-center">
            <p className="eyebrow mb-5">il concetto</p>
            <p className="font-display text-2xl md:text-3xl text-petrolio leading-[1.3]">
              Ogni modulo è un cassetto: si apre, mostra quello che custodisce, si lascia richiudere. La cassettiera cresce nel tempo, un cassetto alla volta.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

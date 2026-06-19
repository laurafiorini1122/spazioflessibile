export type Quaderno = {
  slug: string
  numero: string
  titolo: string
  sottotitolo: string
  descrizione: string
  tracceUrl: string
  pdfUrl?: string
  pagine?: number
  stato: 'disponibile' | 'in-preparazione'
}

export const quaderni: Quaderno[] = [
  {
    slug: 'come-sono-arrivata-fin-qui',
    numero: '01',
    titolo: 'Come sono arrivata fin qui',
    sottotitolo: 'Un quaderno di lavoro sulle tappe della propria storia',
    descrizione:
      'Esercizi guidati per ripercorrere le scelte, gli incontri e le svolte che hanno portato fin qui. Si lavora su una linea del tempo personale, dieci pagine alla volta.',
    tracceUrl: 'https://www.stagioneautentica.it/come-sono-arrivata-fin-qui',
    pagine: 24,
    stato: 'in-preparazione',
  },
  {
    slug: 'albero-genealogico',
    numero: '02',
    titolo: 'L’albero genealogico',
    sottotitolo: 'Mappare la famiglia per capire da dove vengo',
    descrizione:
      'Un quaderno di esercizi per ricostruire l’albero familiare e annotare quello che si è ricevuto, quello che si è lasciato, quello che si vuole portare avanti.',
    tracceUrl: 'https://www.stagioneautentica.it/lalbero-genealogico',
    pagine: 18,
    stato: 'in-preparazione',
  },
  {
    slug: 'una-donna',
    numero: '03',
    titolo: 'Una donna, finali alternativi',
    sottotitolo: 'Riscrivere i finali dei racconti di Stagione Autentica',
    descrizione:
      'Il quaderno raccoglie spunti, voci, finali proposti dalle lettrici della sezione "Una donna". Si aggiorna con le nuove pubblicazioni.',
    tracceUrl: 'https://www.stagioneautentica.it/una-donna',
    stato: 'disponibile',
  },
]

export function getQuaderno(slug: string): Quaderno | undefined {
  return quaderni.find((q) => q.slug === slug)
}

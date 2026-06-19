export type Ricetta = {
  slug: string
  titolo: string
  categoria: 'primo' | 'secondo' | 'contorno' | 'dolce' | 'colazione'
  stagione: 'primavera' | 'estate' | 'autunno' | 'inverno' | 'tutto l’anno'
  introduzione: string
  placeholder: true
  porzioni?: number
  tempo?: string
}

export const ricette: Ricetta[] = [
  {
    slug: 'pasta-pomodoro-basilico',
    titolo: 'Pasta al pomodoro e basilico',
    categoria: 'primo',
    stagione: 'estate',
    introduzione:
      'Il piatto base della cucina italiana. Quando il pomodoro è buono non serve altro: un filo d’olio, qualche foglia di basilico, una grattata di formaggio se vuoi.',
    placeholder: true,
    porzioni: 4,
    tempo: '25 minuti',
  },
  {
    slug: 'cicerchie-rosmarino',
    titolo: 'Cicerchie con rosmarino',
    categoria: 'primo',
    stagione: 'inverno',
    introduzione:
      'Un legume antico che torna nelle cucine di casa. Si mette a bagno la sera prima, si cuoce piano, si profuma di rosmarino e olio buono.',
    placeholder: true,
    porzioni: 4,
    tempo: '1 ora e mezza',
  },
  {
    slug: 'sgombro-al-forno',
    titolo: 'Sgombro al forno con limone',
    categoria: 'secondo',
    stagione: 'tutto l’anno',
    introduzione:
      'Un pesce azzurro povero, di stagione tutto l’anno. Si cuoce in venti minuti, si serve tiepido con pane abbrustolito.',
    placeholder: true,
    porzioni: 2,
    tempo: '30 minuti',
  },
]

export function getRicetta(slug: string): Ricetta | undefined {
  return ricette.find((r) => r.slug === slug)
}

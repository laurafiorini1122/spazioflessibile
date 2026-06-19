export type Regola = {
  slug: string
  numero: string
  titolo: string
  sommario: string
  perche: string
  esempi: { prima: string; dopo: string; nota?: string }[]
}

export const regole: Regola[] = [
  {
    slug: 'trattino-lungo',
    numero: '01',
    titolo: 'Niente trattino lungo',
    sommario: 'Sostituire l\'em dash con virgola, due punti o punto fermo.',
    perche:
      'Il trattino lungo è un segno tipografico inglese. In italiano dà alla frase un\'aria affettata e, peggio, oggi è uno dei marcatori più riconoscibili dei testi generati dall\'intelligenza artificiale. Una buona scrittura italiana usa virgola, due punti, punto fermo.',
    esempi: [
      {
        prima: 'La scrittura è uno strumento di consapevolezza — una pratica quotidiana — un esercizio di lentezza.',
        dopo: 'La scrittura è uno strumento di consapevolezza, una pratica quotidiana, un esercizio di lentezza.',
        nota: 'Le virgole reggono benissimo l’elenco. Niente trattino lungo.',
      },
      {
        prima: 'Una cosa è certa — il pensionamento non è una fine — è un inizio.',
        dopo: 'Una cosa è certa: il pensionamento non è una fine, è un inizio.',
        nota: 'I due punti annunciano, le virgole respirano. Il trattino fa solo rumore.',
      },
      {
        prima: 'Ho deciso di smettere — era ora.',
        dopo: 'Ho deciso di smettere. Era ora.',
        nota: 'Quando la pausa è netta, il punto fermo è la scelta giusta.',
      },
    ],
  },
  {
    slug: 'parole-inutili',
    numero: '02',
    titolo: 'Togliere le parole inutili',
    sommario: 'Aggettivi ornamentali, avverbi di rinforzo, riempitivi che non aggiungono nulla.',
    perche:
      'Le parole che non lavorano fanno solo rumore. "Davvero", "veramente", "in qualche modo", "praticamente", "fondamentalmente": quasi sempre si possono togliere senza perdere niente. Il testo respira meglio.',
    esempi: [
      {
        prima: 'È stato un momento davvero molto importante, in cui ho praticamente capito chi sono.',
        dopo: 'È stato un momento importante. Ho capito chi sono.',
      },
      {
        prima: 'In qualche modo, fondamentalmente, abbiamo iniziato un percorso che ha cambiato tutto.',
        dopo: 'Abbiamo iniziato un percorso che ha cambiato tutto.',
      },
    ],
  },
  {
    slug: 'voce-passiva',
    numero: '03',
    titolo: 'Preferire la forma attiva',
    sommario: 'Chi fa l\'azione viene prima del verbo. Frasi più corte, più chiare.',
    perche:
      'La voce passiva mette in ombra chi agisce. Va benissimo quando l\'agente non interessa, ma per default conviene la forma attiva: dice di più con meno parole.',
    esempi: [
      {
        prima: 'È stata presa la decisione di rinviare la riunione da parte del consiglio.',
        dopo: 'Il consiglio ha rinviato la riunione.',
      },
      {
        prima: 'Mi è stato detto che le iscrizioni sono state chiuse.',
        dopo: 'Mi hanno detto che hanno chiuso le iscrizioni.',
      },
    ],
  },
]

export function getRegola(slug: string): Regola | undefined {
  return regole.find((r) => r.slug === slug)
}

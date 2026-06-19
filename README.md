# Spazio Flessibile

Sito hub di [spazioflessibile.it](https://www.spazioflessibile.it). Una libreria componibile di moduli: Stagione Autentica, MC3D Studio, Bon Ton della Scrittura, Quaderni di Autoriflessione, Cucina Mediterranea.

## Stack

- Vite + React + TypeScript
- Tailwind CSS 3 con palette custom (terracotta, senape, oliva, crema, petrolio)
- React Router per le pagine interne
- Font: Fraunces Variable (display) + IBM Plex Sans (body), self-hosted via `@fontsource`

## Comandi

```bash
npm install        # installa le dipendenze
npm run dev        # dev server su http://localhost:5173
npm run build      # build di produzione in /dist
npm run preview    # serve la build per controllo
npm run lint       # ESLint
```

## Struttura

```
src/
  components/   layout condiviso (SiteHeader, SiteFooter, PageShell, ModuloCard, ScrollToTop)
  data/         contenuti delle sezioni (bonton, quaderni, cucina)
  pages/        Home + pagine sezione + sotto-pagine
  index.css     token Tailwind + import font
  App.tsx       router
public/
  favicon.svg
vercel.json     SPA rewrites per React Router
tailwind.config.js  token di colore, font, ombre
```

## Aggiungere contenuti

- **Una regola di Bon Ton**: aggiungi un oggetto in `src/data/bonton.ts`. La sotto-pagina `/bon-ton/<slug>` viene generata in automatico.
- **Un quaderno**: aggiungi un oggetto in `src/data/quaderni.ts`. Per attivare il download, metti il PDF in `public/quaderni/` e valorizza `pdfUrl: '/quaderni/nome-file.pdf'` con `stato: 'disponibile'`.
- **Una ricetta**: aggiungi un oggetto in `src/data/cucina.ts`. Per ora le pagine di dettaglio mostrano un placeholder; quando vuoi scriverle davvero, sostituisci il blocco placeholder in `src/pages/CucinaRicetta.tsx`.

## Deploy

Stesso schema di stagioneautentica.it:

1. Push su `main` del repository GitHub collegato.
2. Vercel rileva il push e fa il build con `npm run build`.
3. Il dominio `spazioflessibile.it` su register.it punta ai DNS di Vercel.

Il file `vercel.json` gestisce i rewrite per il routing client-side: ogni URL non statico viene servito da `/index.html`.

## Note di scrittura

Sul sito non si usa il trattino lungo (em dash). Vedi `/bon-ton/trattino-lungo` per il perché.

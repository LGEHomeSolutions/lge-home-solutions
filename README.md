# LGE Home Solutions

Sito LGE Home Solutions con showroom e gallerie fotografiche. La home usa il montaggio dei partner VEKA, VELUX, newSolar e Gibus, con cinque varianti video per desktop, tablet e telefono.

Il codice, gli asset e le dipendenze sono in [`Sito/`](./Sito/README.md). Identità e decisioni di progetto sono documentate in [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md).

## Sito online

[Apri LGE Home Solutions](https://lgehomesolutions.github.io/lge-home-solutions/)

[Repository di LGE Home Solutions](https://github.com/LGEHomeSolutions/lge-home-solutions)

## Sviluppo locale

Per lo sviluppo si usa Node.js 24.x, come in CI. Sono supportati anche Node.js 22.x dalla 22.13.0 e Node.js dalla 26.0.0.

```sh
cd Sito
npm ci
npm run dev
```

Aprire `http://localhost:5175/`. L’anteprima della build usa la porta 4175.

## Verifiche e pubblicazione

```sh
cd Sito
npm run lint
npm run test
npm run build
```

Il workflow in `.github/workflows/deploy.yml` pubblica da `Sito/` sul solo percorso `/lge-home-solutions/`. Stack: React, TypeScript strict, Vite, React Router, CSS Modules, GSAP ed Embla; Swiper per il Coverflow delle foto aperte.

Il sito in `Sito/` è l’unica applicazione da sviluppare. Il repository aziendale parte dalla versione corrente del progetto in un solo commit iniziale.

GitHub Pages ospita l’anteprima non indicizzata. I passaggi per la pubblicazione commerciale sono nella [guida di consegna](./CONSEGNA_SITO.md).

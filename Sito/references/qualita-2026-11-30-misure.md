# Contrasto della hero e caricamento delle pagine

Collaudo locale del 30 novembre 2026. Il confronto parte dal commit aziendale `63be925` e termina con la build integrata di questa revisione. Entrambe le build sono state prerenderizzate per la stessa base `/` e servite da Vite Preview su loopback.

## Caricamento a cache fredda

Lighthouse 12.8.2, Chrome headless 158, stessa macchina. Ogni navigazione avvia un processo Chrome con profilo vuoto. Per ciascun percorso si riportano tre esecuzioni per versione, con rete e CPU simulate da Lighthouse. Il profilo mobile usa 412 × 823 CSS px, DPR 1,75, RTT 150 ms, 1.638,4 kbit/s e CPU 4×. Il preset desktop usa 1.350 × 940 CSS px, DPR 1, RTT 40 ms, 10.240 kbit/s e CPU 1×.

| Pagina | LCP prima, tre prove (s) | LCP finale, tre prove (s) | LCP mediano prima → dopo | Performance mediana /100 | CLS massimo finale | Elemento LCP |
| --- | --- | --- | --- | --- | --- | --- |
| Home desktop | 0,746 · 0,753 · 0,758 | 0,712 · 0,712 · 0,712 | 0,753 → 0,712 s | 99 → 100 | 0,0004 | Frase sincronizzata della hero |
| Home mobile | 3,580 · 3,565 · 3,589 | 3,428 · 3,408 · 3,427 | 3,580 → 3,427 s | 86 → 88 | 0,0106 | Descrizione dei servizi |
| Infissi | 4,291 · 4,222 · 4,286 | 4,134 · 3,910 · 3,981 | 4,286 → 3,981 s | 81 → 83 | 0,0013 | Fotografia della finestra |
| Outdoor | 3,834 · 3,833 · 3,832 | 3,537 · 3,557 · 3,758 | 3,833 → 3,557 s | 83 → 85 | 0,0123 | Fotografia della pergola |
| I nostri lavori | 6,396 · 6,398 · 6,544 | 5,201 · 5,202 · 5,201 | 6,398 → 5,201 s | 73 → 76 | 0,0021 | Tenda sul golfo |
| Guida alla scelta degli infissi | 4,068 · 4,157 · 4,060 | 3,850 · 3,835 · 3,851 | 4,068 → 3,850 s | 82 → 83 | 0,0000 | Fotografia della vetrata |

### Richieste delle immagini

Il profilo mobile richiede circa 651 pixel fisici per la foto larga 372 CSS px di Infissi, Outdoor e della guida, e 721 pixel per quella di Lavori a tutta larghezza. La colonna dei byte riporta il trasferimento osservato da Chrome, comprensivo degli header.

| Risorsa | Prima | Dopo | Byte trasferiti prima → dopo |
| --- | --- | --- | --- |
| Logo di navigazione | `lge-navbar-864.webp` | `lge-navbar-432.webp` | 42.670 → 20.294 |
| Hero Infissi | `windows-960.webp` | `windows-720.webp` | 115.292 → 77.238 |
| Hero Outdoor | `outdoor-720.webp` | `outdoor-720.webp` | 101.174 → 101.174 |
| Hero Lavori | `lge-35144cb1-960.webp` | `lge-35144cb1-800.webp` | 96.324 → 72.174 |
| Miniatura del filtro Prima e dopo | `infissi-dopo-BXnGS4XN.webp` | `infissi-anteprima-BixPvCNQ.webp` | 116.034 → 41.376 |
| Foto della guida | `luce-metal-slim-1280.webp` | `luce-metal-slim-800.webp` | 106.370 → 51.768 |

Le fotografie LCP sono presenti con `srcset`, `sizes` e priorità alta nell’HTML iniziale. Il browser seleziona le varianti WebP più piccole dove la densità le consente. La variante di Infissi proviene dalla foto originale, quella del balcone dal JPG aziendale. Per la guida è stata ricavata una variante intermedia dal WebP da 1.280 px. La miniatura del filtro usa lo stesso ritaglio verticale della scheda e il confronto conserva le due immagini intere. Il logo da 432 px deriva dal marchio orizzontale già presente e conserva le proporzioni 3:1.

La foto di Outdoor da 720 px era già dimensionata correttamente. Le serie condividono la strategia di precaricamento già prevista dal prerender, i font locali e le animazioni della prima schermata. Nel profilo mobile la richiesta del logo scende di circa 22 kB su tutte le pagine.

### Tempi della foto principale

Scomposizione della prova con LCP più vicino alla mediana finale. I valori in millisecondi sono stime del modello Lighthouse. La fase di rendering comprende anche l’attesa delle altre risorse e del primo paint utile.

| Pagina | TTFB | Attesa della richiesta | Trasferimento foto | Attesa del rendering |
| --- | ---: | ---: | ---: | ---: |
| Infissi | 452 ms | 941 ms | 352 ms | 2236 ms |
| Outdoor | 452 ms | 385 ms | 387 ms | 2332 ms |
| I nostri lavori | 454 ms | 1038 ms | 886 ms | 2824 ms |
| Guida alla scelta degli infissi | 452 ms | 1000 ms | 396 ms | 2002 ms |

I font DM Sans e Cormorant Garamond sono serviti localmente. Il modello rileva fogli di stile bloccanti e una quota rilevante di attesa del rendering. Sulla home il testo entra con le animazioni concordate. Per la pagina Lavori concorrono al trasferimento anche i filtri e le prime fotografie della raccolta. La soglia di 2,5 s riguarda il 75º percentile delle visite reali. Le misure locali consentono di confrontare questi due checkpoint. Le condizioni di misura dell’audit pubblico fornito dall’utente sono diverse. [Definizione di Largest Contentful Paint](https://web.dev/articles/lcp)

## Contrasto della hero

Il gradiente radiale segue il blocco di testo su tablet e desktop. In verticale su smartphone la sfumatura dal basso copre anche l’occhiello sui display meno alti. Il velo superiore segue l’altezza della navigazione e la safe area. Il video Rev25 continua a scorrere con le frasi color Sabbia e le dissolvenze concordate.

Chrome ha fornito le posizioni delle righe di testo, le dimensioni del poster e i gradienti effettivi per ogni viewport. Un fotogramma ogni 250 ms copre il montaggio di circa 49,57 s e tutte le 16 inquadrature. Ciascun formato conta 198 campioni più il poster. FFmpeg riproduce il ritaglio e la posizione di `object-fit: cover` a metà risoluzione CSS. Per ciascuna zona il calcolo usa la luminanza relativa sRGB più sfavorevole e il colore del testo a piena opacità, senza accreditare l’ombra delle lettere. La misura include l’intero rettangolo di ogni riga, compresi gli spazi fra i caratteri.

| Viewport CSS px | Minimo testo normale prima → dopo | Minimo titolo prima → dopo | Solo poster finale, normale / titolo | Fondo bianco finale, normale / titolo |
| --- | ---: | ---: | ---: | ---: |
| 320 × 568 | 4,79 → 4,79 | 4,14 → 4,14 | 4,79 / 4,26 | 4,79 / 4,14 |
| 375 × 667 | — → 4,94 | — → 4,14 | 5,93 / 4,22 | 4,94 / 4,09 |
| 390 × 844 | 3,34 → 4,73 | 3,67 → 4,40 | 4,89 / 4,60 | 4,73 / 4,40 |
| 667 × 375 | — → 5,96 | — → 6,70 | 9,24 / 7,92 | 4,60 / 5,65 |
| 700 × 860 | — → 7,72 | — → 3,13 | 8,08 / 5,11 | 7,70 / 3,09 |
| 768 × 1024 | 4,21 → 7,82 | 1,14 → 3,63 | 8,10 / 5,66 | 7,70 / 3,57 |
| 844 × 390 | 3,34 → 7,72 | 3,42 → 7,62 | 10,57 / 8,08 | 7,47 / 7,06 |
| 1000 × 720 | 2,17 → 6,68 | 1,06 → 3,59 | 7,13 / 4,71 | 6,60 / 3,23 |
| 1280 × 800 | — → 7,06 | — → 5,03 | 9,60 / 5,83 | 6,59 / 4,55 |
| 1440 × 900 | 3,17 → 6,85 | 1,57 → 5,06 | 10,09 / 5,84 | 6,59 / 4,48 |
| 1920 × 1080 | 3,12 → 6,59 | 1,27 → 3,94 | 9,60 / 5,27 | 6,11 / 3,67 |

Il trattino indica un viewport aggiuntivo verificato nella build finale. Il fondo bianco è una seconda prova a piena risoluzione sui rettangoli di tutte le frasi, compresa la seconda riga del capitolo sul comfort. In questa prova i rapporti minimi sono 3,09:1 sul titolo e 4,60:1 sul testo normale. La navigazione desktop arriva ad almeno 4,92:1 considerando l’opacità effettiva dei link, l’icona del menu mobile a 3,57:1. Il simbolo di pausa/ripresa raggiunge 12,22:1 sul cursore e il cursore almeno 7,70:1 sulla pista, anche con bianco puro dietro la pista semitrasparente. I riferimenti sono 4,5:1 per il testo normale e 3:1 per quello grande. [W3C, contrasto minimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

Effettuata anche una prova con il video in esecuzione, pausa, cambio fotogramma e ripresa a 390 × 844, 768 × 1.024 e 1.440 × 900 CSS px. I testi, la sincronizzazione e il pulsante rispondono durante la riproduzione. Il collaudo riguarda Chrome in emulazione. Restano da provare Safari/iOS e Android fisici, le condizioni di luce dello schermo e le prestazioni del dominio finale.

## File interessati

Percorsi relativi a `Sito/`.

- Contrasto e navigazione sulla hero in `src/components/sections/Hero/Hero.module.css`.
- Logo responsive in `src/components/layout/Header.tsx`, `src/config/site.ts` e `public/img/brand/lge-navbar-432.webp`.
- Infissi in `src/components/ui/ResponsiveImage.tsx`, `src/components/sections/ProductHero/ProductHero.tsx` e `public/img/hero/windows-720.webp`.
- Foto panoramica in `src/pages/Works/WorksHero.tsx`, `public/img/gallery-real/lge-35144cb1-800.webp` e `references/gallery-real-sources.json`.
- Copertina del filtro in `src/pages/Works/Works.tsx`, `src/data/workComparisons.ts`, `src/assets/work-comparisons/infissi-anteprima.webp` e `vite.config.ts`. Verificata l’esclusione della miniatura e delle coppie dalla build commerciale locale.
- Fotografia della guida in `src/data/blog.ts` e `public/img/infissi/luce-metal-slim-800.webp`.

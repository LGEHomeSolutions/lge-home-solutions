import type { WorkComparison } from '../types/workComparison'
import windowBefore from '../assets/work-comparisons/infissi-prima.webp'
import windowAfter from '../assets/work-comparisons/infissi-dopo.webp'
import windowThumbnail from '../assets/work-comparisons/infissi-anteprima.webp'
import shuttersBefore from '../assets/work-comparisons/oscuranti-prima.webp'
import shuttersAfter from '../assets/work-comparisons/oscuranti-dopo.webp'
import entranceBefore from '../assets/work-comparisons/porte-e-sicurezza-prima.webp'
import entranceAfter from '../assets/work-comparisons/porte-e-sicurezza-dopo.webp'
import interiorBefore from '../assets/work-comparisons/porte-interne-prima.webp'
import interiorAfter from '../assets/work-comparisons/porte-interne-dopo.webp'
import terraceBefore from '../assets/work-comparisons/atelier-gibus-prima.webp'
import terraceAfter from '../assets/work-comparisons/atelier-gibus-dopo.webp'

// Illustrative pairs generated for the draft. The installation gallery uses its own photographs.
export const workComparisonCover = windowThumbnail
export const workComparisons: readonly WorkComparison[] = [
  {
    id: 'finestra-sul-verde',
    category: 'infissi',
    title: 'Una finestra sul verde',
    description:
      'Dalla cucina, i riquadri in legno scuro dividevano la vista sull’albero. Nella proposta, due vetri ampi e un telaio chiaro lasciano seguire i rami con lo sguardo. Il davanzale in pietra resta al suo posto.',
    beforeSrc: windowBefore,
    afterSrc: windowAfter,
    beforeAlt: 'Finestra in legno scuro con piccoli riquadri sopra il piano della cucina.',
    afterAlt:
      'Nello stesso vano, una finestra chiara a due vetri ampi affaccia sullo stesso albero.',
  },
  {
    id: 'persiane-sul-cortile',
    category: 'oscuranti',
    title: 'Due persiane sul cortile',
    description:
      'La vecchia tapparella beige lasciava scoperta una striscia di vetro in basso. Qui immaginiamo due persiane verde salvia a tutta altezza. Le lamelle disegnano ombre sottili accanto all’ulivo in vaso.',
    beforeSrc: shuttersBefore,
    afterSrc: shuttersAfter,
    beforeAlt:
      'Tapparella beige abbassata quasi fino alla soglia di una portafinestra sul cortile.',
    afterAlt: 'Due persiane verdi a lamelle chiudono la stessa portafinestra accanto all’ulivo.',
  },
  {
    id: 'portale-in-pietra',
    category: 'porte-e-sicurezza',
    title: 'Un nuovo ingresso nella pietra',
    description:
      'Il punto di partenza è il portale in pietra, con i suoi gradini consumati. Al posto della porta in legno a riquadri, la proposta inserisce una blindata con pannello liscio antracite e un lungo maniglione verticale.',
    beforeSrc: entranceBefore,
    afterSrc: entranceAfter,
    beforeAlt:
      'Porta in legno a riquadri con maniglia in ottone, incorniciata da un portale in pietra.',
    afterAlt: 'Porta antracite con maniglione verticale in metallo nello stesso portale.',
  },
  {
    id: 'porta-a-filo-parete',
    category: 'porte-interne',
    title: 'La porta si fonde con la parete',
    description:
      'Nel corridoio, il legno e la cornice in rilievo attiravano l’occhio sulla porta. La versione a filo parete riprende il colore avorio dell’intonaco. A porta chiusa si distinguono il contorno sottile dell’anta e la piccola maniglia scura.',
    beforeSrc: interiorBefore,
    afterSrc: interiorAfter,
    beforeAlt: 'Porta in legno con cornice sporgente su una parete avorio accanto a una consolle.',
    afterAlt: 'Nello stesso corridoio, porta avorio a filo parete con una maniglia scura.',
  },
  {
    id: 'pergola-sul-terrazzo',
    category: 'atelier-gibus',
    title: 'Ombra sul tavolo in terrazza',
    description:
      'Il tavolo di legno era in pieno sole. Una pergola chiara con copertura a lamelle proietta righe d’ombra sul piano e sul cotto. I lati aperti lasciano libera la vista delle colline anche da seduti.',
    beforeSrc: terraceBefore,
    afterSrc: terraceAfter,
    beforeAlt: 'Tavolo e sedie di legno al sole su una terrazza in cotto affacciata sulle colline.',
    afterAlt:
      'Lo stesso tavolo sotto una pergola chiara, con le ombre delle lamelle sul pavimento.',
  },
]

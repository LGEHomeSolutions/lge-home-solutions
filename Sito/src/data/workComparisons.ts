import type { WorkComparison } from '../types/workComparison'
import balconyDoorBefore from '../assets/work-comparisons/infissi/portafinestra-con-sopraluce-prima.webp'
import balconyDoorAfter from '../assets/work-comparisons/infissi/portafinestra-con-sopraluce-dopo.webp'
import bathroomWindowBefore from '../assets/work-comparisons/infissi/finestra-del-bagno-prima.webp'
import bathroomWindowAfter from '../assets/work-comparisons/infissi/finestra-del-bagno-dopo.webp'
import shuttersBefore from '../assets/work-comparisons/oscuranti/persiane-nella-pietra-prima.webp'
import shuttersAfter from '../assets/work-comparisons/oscuranti/persiane-nella-pietra-dopo.webp'
import entranceBefore from '../assets/work-comparisons/porte-ingresso/porta-ingresso-vetrata-prima.webp'
import entranceAfter from '../assets/work-comparisons/porte-ingresso/porta-ingresso-vetrata-dopo.webp'
import archBefore from '../assets/work-comparisons/porte-ingresso/portone-ad-arco-prima.webp'
import archAfter from '../assets/work-comparisons/porte-ingresso/portone-ad-arco-dopo.webp'
import interiorBefore from '../assets/work-comparisons/porte-interne/porte-del-corridoio-prima.webp'
import interiorAfter from '../assets/work-comparisons/porte-interne/porte-del-corridoio-dopo.webp'
import terraceBefore from '../assets/work-comparisons/outdoor/pergola-terrazza-prima.webp'
import terraceAfter from '../assets/work-comparisons/outdoor/pergola-terrazza-dopo.webp'
import terraceThumbnail from '../assets/work-comparisons/outdoor/pergola-terrazza-anteprima.webp'
import glazingBefore from '../assets/work-comparisons/outdoor/vetrate-pergola-prima.webp'
import glazingAfter from '../assets/work-comparisons/outdoor/vetrate-pergola-dopo.webp'

export const workComparisonCover = terraceThumbnail

export const workComparisons: readonly WorkComparison[] = [
  {
    id: 'portafinestra-con-sopraluce',
    category: 'infissi',
    title: 'La portafinestra con sopraluce',
    description:
      'La vecchia portafinestra aveva due ante in legno con la vernice scrostata alla base. Fra gli stessi sportelloni si vede il nuovo serramento a due ante, con un vetro fisso in alto.',
    beforeSrc: balconyDoorBefore,
    afterSrc: balconyDoorAfter,
    beforeAlt:
      'Vecchia portafinestra in legno con tendine e vernice scrostata alla base delle ante.',
    afterAlt:
      'Nuova portafinestra a due ante con sopraluce vetrato, affacciata sullo stesso balcone.',
    width: 458,
    height: 916,
  },
  {
    id: 'finestra-del-bagno',
    category: 'infissi',
    title: 'La finestra del bagno a mosaico',
    description:
      'La vecchia finestra aveva un telaio color bronzo e un cassonetto metallico. Nella stessa parete a mosaico, il nuovo telaio e il cassonetto abbinato hanno una finitura chiara e venata.',
    beforeSrc: bathroomWindowBefore,
    afterSrc: bathroomWindowAfter,
    beforeAlt: 'Finestra color bronzo con cassonetto metallico nella parete a mosaico del bagno.',
    afterAlt:
      'Nuova finestra e cassonetto con finitura venata chiara nella stessa parete a mosaico.',
    width: 660,
    height: 880,
  },
  {
    id: 'persiane-nella-pietra',
    category: 'oscuranti',
    title: 'Le nuove persiane nella cornice in pietra',
    description:
      'Le vecchie imposte in legno, aperte, mostrano le tavole scolorite e il chiavistello. Nella stessa cornice in pietra si vedono le nuove ante verdi a lamelle.',
    beforeSrc: shuttersBefore,
    afterSrc: shuttersAfter,
    beforeAlt: 'Vecchie imposte in legno verde chiaro, aperte sul vano con soglia in pietra.',
    afterAlt:
      'Nuove persiane verde scuro chiuse nello stesso vano, con lamelle orizzontali e maniglia centrale.',
    width: 864,
    height: 1296,
  },
  {
    id: 'porta-ingresso-vetrata',
    category: 'porte-e-sicurezza',
    title: 'Dalla porta piena al vetro satinato',
    description:
      'La vecchia porta aveva due ante bianche e un pannello pieno. Nello stesso ingresso il nuovo battente lascia filtrare la luce attraverso un grande inserto satinato.',
    beforeSrc: entranceBefore,
    afterSrc: entranceAfter,
    beforeAlt:
      'Vecchia porta d’ingresso bianca chiusa, con il portachiavi a sinistra e il citofono a destra.',
    afterAlt:
      'Nuova porta d’ingresso con inserto satinato a tutta altezza, vista dallo stesso lato.',
    width: 900,
    height: 1200,
  },
  {
    id: 'portone-ad-arco',
    category: 'porte-e-sicurezza',
    title: 'Il portone sotto l’arco in pietra',
    description:
      'Le vecchie ante verdi avevano doghe orizzontali e un battente in ferro. Sotto lo stesso sopraluce ad arco, il nuovo portone color legno ha due pomoli dorati.',
    beforeSrc: archBefore,
    afterSrc: archAfter,
    beforeAlt: 'Vecchio portone verde a doghe con battente in ferro sotto il sopraluce ad arco.',
    afterAlt: 'Nuovo portone color legno con due pomoli dorati sotto lo stesso arco in pietra.',
    width: 768,
    height: 1024,
  },
  {
    id: 'porte-del-corridoio',
    category: 'porte-interne',
    title: 'Le porte bianche del corridoio',
    description:
      'A destra si vede la vecchia anta vetrata aperta nella cornice in legno. Dopo la posa, le porte bianche chiudono i passaggi lungo lo stesso corridoio.',
    beforeSrc: interiorBefore,
    afterSrc: interiorAfter,
    beforeAlt:
      'Corridoio prima della posa, con cornici in legno e vecchia porta vetrata aperta sulla destra.',
    afterAlt:
      'Lo stesso corridoio con le nuove porte bianche chiuse, sotto la lampada a sospensione.',
    width: 1200,
    height: 1600,
  },
  {
    id: 'pergola-terrazza',
    category: 'atelier-gibus',
    title: 'Una pergola per la terrazza',
    description:
      'Davanti alla vetrata della villa c’era una terrazza scoperta. Ora la pergola antracite copre il soggiorno all’aperto e la tenda si estende verso i lettini.',
    beforeSrc: terraceBefore,
    afterSrc: terraceAfter,
    beforeAlt: 'Terrazza scoperta davanti alla grande vetrata della villa.',
    afterAlt: 'La stessa terrazza con la pergola antracite e la tenda estesa sopra i lettini.',
    width: 1200,
    height: 900,
  },
  {
    id: 'vetrate-pergola',
    category: 'atelier-gibus',
    title: 'Le vetrate intorno alla pergola',
    description:
      'La pergola bianca era aperta sul giardino. Le nuove vetrate ne chiudono i lati e lasciano in vista il muretto in pietra e le piante.',
    beforeSrc: glazingBefore,
    afterSrc: glazingAfter,
    beforeAlt: 'Pergola bianca con i lati aperti sulla pavimentazione in giardino.',
    afterAlt: 'La stessa pergola dopo la posa delle chiusure vetrate lungo il perimetro.',
    width: 1200,
    height: 1200,
  },
]

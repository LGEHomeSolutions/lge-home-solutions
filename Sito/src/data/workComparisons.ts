import type { WorkComparison } from '../types/workComparison'
import windowBefore from '../assets/work-comparisons/infissi/finestra-due-ante-prima.webp'
import windowAfter from '../assets/work-comparisons/infissi/finestra-due-ante-dopo.webp'
import gardenDoorBefore from '../assets/work-comparisons/infissi/portafinestra-giardino-prima.webp'
import gardenDoorAfter from '../assets/work-comparisons/infissi/portafinestra-giardino-dopo.webp'
import shuttersBefore from '../assets/work-comparisons/oscuranti/persiane-balcone-prima.webp'
import shuttersAfter from '../assets/work-comparisons/oscuranti/persiane-balcone-dopo.webp'
import entranceBefore from '../assets/work-comparisons/porte-ingresso/porta-di-casa-prima.webp'
import entranceAfter from '../assets/work-comparisons/porte-ingresso/porta-di-casa-dopo.webp'
import archBefore from '../assets/work-comparisons/porte-ingresso/portone-ad-arco-prima.webp'
import archAfter from '../assets/work-comparisons/porte-ingresso/portone-ad-arco-dopo.webp'
import interiorBefore from '../assets/work-comparisons/porte-interne/porta-del-corridoio-prima.webp'
import interiorAfter from '../assets/work-comparisons/porte-interne/porta-del-corridoio-dopo.webp'
import terraceBefore from '../assets/work-comparisons/outdoor/pergola-terrazza-prima.webp'
import terraceAfter from '../assets/work-comparisons/outdoor/pergola-terrazza-dopo.webp'
import terraceThumbnail from '../assets/work-comparisons/outdoor/pergola-terrazza-anteprima.webp'
import glazingBefore from '../assets/work-comparisons/outdoor/vetrate-pergola-prima.webp'
import glazingAfter from '../assets/work-comparisons/outdoor/vetrate-pergola-dopo.webp'

export const workComparisonCover = terraceThumbnail

export const workComparisons: readonly WorkComparison[] = [
  {
    id: 'finestra-due-ante',
    category: 'infissi',
    title: 'Una finestra a due ante',
    description:
      'Nel vano ancora al grezzo si vede il controtelaio. A posa conclusa, il nuovo serramento bianco incornicia la facciata gialla di fronte.',
    beforeSrc: windowBefore,
    afterSrc: windowAfter,
    beforeAlt: 'Vano finestra in cantiere con il controtelaio a vista.',
    afterAlt: 'Finestra bianca a due ante installata nello stesso vano.',
    width: 768,
    height: 1024,
  },
  {
    id: 'portafinestra-giardino',
    category: 'infissi',
    title: 'Una portafinestra sul giardino',
    description:
      'L’albero e la ringhiera si intravedono tra i traversi del controtelaio. Nel secondo scatto le due ante vetrate chiudono il passaggio al giardino.',
    beforeSrc: gardenDoorBefore,
    afterSrc: gardenDoorAfter,
    beforeAlt: 'Passaggio verso il giardino con controtelaio e traversi di cantiere.',
    afterAlt: 'Portafinestra a due ante con profili scuri davanti all’albero e alla ringhiera.',
    width: 1008,
    height: 1344,
  },
  {
    id: 'persiane-balcone',
    category: 'oscuranti',
    title: 'Nuove persiane sul balcone',
    description:
      'Le vecchie persiane scure lasciano il posto a due ante grigie con lamelle orientabili. Attraverso le lamelle aperte si vede il balcone di fronte.',
    beforeSrc: shuttersBefore,
    afterSrc: shuttersAfter,
    beforeAlt: 'Le due vecchie persiane scure socchiuse davanti al balcone.',
    afterAlt: 'Nuove persiane grigie nello stesso vano, con le lamelle aperte.',
    width: 768,
    height: 1024,
  },
  {
    id: 'porta-di-casa',
    category: 'porte-e-sicurezza',
    title: 'La sostituzione della porta di casa',
    description:
      'La vecchia porta chiara aveva i chiavistelli in vista. Nella stessa nicchia, la nuova anta presenta un pannello color legno e la maniglia sul lato destro.',
    beforeSrc: entranceBefore,
    afterSrc: entranceAfter,
    beforeAlt: 'Vecchia porta d’ingresso chiara con chiavistelli verticali a vista.',
    afterAlt: 'Nuova porta d’ingresso color legno vista dall’interno della stessa casa.',
    width: 768,
    height: 1024,
  },
  {
    id: 'portone-ad-arco',
    category: 'porte-e-sicurezza',
    title: 'Un portone sotto l’arco in pietra',
    description:
      'Dal lato interno si vede il passaggio durante la posa. Dall’esterno, il portone finito ha due ante con pomoli dorati sotto il sopraluce ad arco.',
    beforeSrc: archBefore,
    afterSrc: archAfter,
    beforeAlt: 'Vano d’ingresso visto dall’interno durante i lavori, sotto il sopraluce ad arco.',
    afterAlt: 'Portone a due ante color legno visto dall’esterno, nel portale in pietra.',
    width: 960,
    height: 1440,
  },
  {
    id: 'porta-del-corridoio',
    category: 'porte-interne',
    title: 'Una porta bianca per il corridoio',
    description:
      'Il passaggio a destra del citofono è ancora privo dell’anta definitiva. Nello stesso vano si vede poi la nuova porta bianca aperta, con le venature, la maniglia e le cerniere in vista.',
    beforeSrc: interiorBefore,
    afterSrc: interiorAfter,
    beforeAlt: 'Il vano a destra del citofono prima della posa della porta interna.',
    afterAlt: 'Nuova anta bianca montata e aperta nello stesso vano accanto al citofono.',
    width: 620,
    height: 930,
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

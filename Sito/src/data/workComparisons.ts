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
    title: 'Più comfort, senza rinunciare alla luce',
    paragraphs: [
      'Il vecchio infisso in legno, dotato di un vetro sottile, offriva uno scarso isolamento termico e acustico, favorendo anche il passaggio di spifferi.',
      'Lo abbiamo sostituito con una portafinestra in PVC dalle migliori prestazioni isolanti. L’altezza particolare del vano ci ha portato a integrare un sopraluce fisso vetrato, mantenendo le ante di dimensioni funzionali senza sacrificare la luce naturale.',
      'Una soluzione studiata per migliorare il comfort abitativo, rispettando le caratteristiche originali dell’abitazione.',
    ],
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
    title: 'Un nuovo comfort, curato in ogni dettaglio',
    paragraphs: [
      "Il vecchio infisso in alluminio, privo di taglio termico, favoriva la dispersione del calore, compromettendo il comfort dell'ambiente.",
      "Abbiamo scelto di rinnovare l'intero sistema, installando un serramento in PVC ad elevate prestazioni isolanti, un nuovo cassonetto con finitura coordinata e un avvolgibile motorizzato.",
      "Un intervento pensato per coniugare efficienza energetica, praticità e armonia estetica, valorizzando le tonalità e i materiali già presenti nell'ambiente.",
    ],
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
    title: 'Rinnovare nel rispetto della tradizione',
    paragraphs: [
      'Le vecchie imposte in legno, ormai deteriorate dal tempo, presentavano difficoltà di chiusura e non garantivano più una protezione adeguata.',
      "L'intervento ha previsto l'installazione di nuove persiane a lamelle, più funzionali e sicure, mantenendo una tonalità di verde in armonia con il carattere originario dell'edificio.",
      "Una soluzione che restituisce funzionalità e protezione, senza alterare l'identità architettonica dell'abitazione.",
    ],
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
    title: 'La sicurezza prende una nuova forma',
    paragraphs: [
      'La precedente porta in ferro, dotata di un unico punto di chiusura e di due ante asimmetriche, offriva una sicurezza limitata e riduceva lo spazio utile di passaggio.',
      "Abbiamo scelto una porta d'ingresso ad anta unica, sfruttando al meglio l'intera apertura e garantendo una maggiore protezione. L'ampio inserto in vetro satinato permette alla luce naturale di entrare, preservando la riservatezza degli ambienti.",
      'Le cerniere a scomparsa completano il design, conferendo alla porta linee pulite, essenziali ed eleganti. Una soluzione in cui sicurezza, funzionalità ed estetica convivono senza compromessi.',
    ],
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
    title: 'Il fascino della storia, la sicurezza di oggi',
    paragraphs: [
      'Il vecchio portone in legno, segnato dal passare degli anni, non rispondeva più alle moderne esigenze di sicurezza e isolamento.',
      "Abbiamo scelto di rinnovare l'ingresso rispettando il carattere architettonico dell'edificio, preservando l'originale arco in pietra e il sopraluce decorativo. Il nuovo portone, impreziosito dal pannello in legno e dai dettagli dorati, si integra armoniosamente nel contesto.",
      'Un intervento che unisce maggiore sicurezza, migliori prestazioni isolanti ed eleganza, senza rinunciare al fascino della tradizione.',
    ],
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
    title: 'Un nuovo stile, gli stessi spazi',
    paragraphs: [
      "Le precedenti porte in legno, ormai distanti dai gusti estetici contemporanei, appesantivano visivamente l'ambiente.",
      'Abbiamo scelto nuove porte di qualità, caratterizzate da una finitura bianca con delicate venature del legno, linee essenziali e maniglie dal design moderno.',
      "Il risultato è un ambiente visivamente più ampio, luminoso e armonioso. Una trasformazione che dimostra come la scelta delle porte interne possa rinnovare profondamente l'estetica di una casa, senza stravolgerne gli spazi.",
    ],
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
    title: "Quando l'esterno diventa casa",
    paragraphs: [
      "In questa abitazione di nuova costruzione, il cliente desiderava sfruttare al meglio l'ampia terrazza, creando uno spazio accogliente e protetto dall'esposizione solare.",
      "Per rispondere a questa esigenza, abbiamo installato una pergola bioclimatica Gibus con lamelle orientabili, che permettono di regolare l'ingresso della luce naturale e la ventilazione secondo le proprie preferenze. L'integrazione di una tenda a bracci offre un'ulteriore protezione dai raggi solari frontali.",
      "Il risultato è un vero e proprio soggiorno all'aperto, perfettamente integrato nell'architettura dell'abitazione, dove design, tecnologia e benessere si incontrano per offrire una nuova esperienza di vita all'esterno.",
    ],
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
    title: 'Uno spazio che evolve con le tue esigenze',
    paragraphs: [
      "Inizialmente abbiamo installato una pergola bioclimatica Gibus con lamelle orientabili, creando uno spazio dedicato al relax e al benessere all'aperto.",
      'Successivamente, il cliente ha scelto di ampliare le possibilità di utilizzo della struttura, integrando vetrate panoramiche scorrevoli e tende verticali motorizzate, completando così le chiusure perimetrali.',
      "Il risultato è uno spazio ancora più versatile, protetto e vivibile per gran parte dell'anno, senza rinunciare alla luce naturale e al contatto con l'ambiente circostante.",
      'Un progetto che testimonia la possibilità di far evolvere le nostre soluzioni nel tempo, adattandole alle nuove esigenze di chi le vive.',
    ],
    beforeSrc: glazingBefore,
    afterSrc: glazingAfter,
    beforeAlt: 'Pergola bianca con i lati aperti sulla pavimentazione in giardino.',
    afterAlt: 'La stessa pergola dopo la posa delle chiusure vetrate lungo il perimetro.',
    width: 1200,
    height: 1200,
  },
]

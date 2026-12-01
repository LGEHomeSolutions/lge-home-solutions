import type { GalleryPhoto } from '../types/gallery'

function showroomPhoto(
  id: string,
  category: string,
  alt: string,
  width: 1080 | 1440,
): GalleryPhoto {
  return {
    id,
    category,
    alt,
    width,
    height: (width * 4) / 3,
    previewWidths: [480, 960],
    fullWidth: width,
    collection: 'showroom',
    status: 'user-provided',
  }
}

export const showroomPhotos = [
  showroomPhoto(
    'sala-porte',
    'Showroom',
    'Sala espositiva con porte sui due lati, cataloghi sul fondo e tappeto LGE al centro',
    1080,
  ),
  showroomPhoto(
    'pergola-area-espositiva',
    'Outdoor',
    'Vista frontale della pergola a lamelle con il divano bianco e i profili esposti sul banco rosso',
    1080,
  ),
  showroomPhoto(
    'persiane-verde-e-antracite',
    'Oscuranti',
    'Due persiane a lamelle affiancate, una verde aperta e una antracite chiusa',
    1080,
  ),
  showroomPhoto(
    'vetrina-profili-e-cataloghi',
    'Infissi',
    'Vetrina con sezioni di telai per infissi accanto all’espositore dei cataloghi',
    1080,
  ),
  showroomPhoto(
    'porte-e-maniglie-colombo',
    'Porte d’ingresso',
    'Porta color legno con incisioni geometriche accanto al campionario di maniglie Colombo',
    1080,
  ),
  showroomPhoto(
    'porte-interne-in-fila',
    'Porte interne',
    'Porte interne esposte in fila, con telai bianchi e ante in diverse tonalità chiare',
    1440,
  ),
  showroomPhoto(
    'atelier-parete-verde',
    'Outdoor',
    'Atelier Gibus con parete verde, portacataloghi rosso e vetrata laterale',
    1080,
  ),
  showroomPhoto(
    'tenda-e-sezioni-gibus',
    'Outdoor',
    'Tenda grigia aperta sopra le sezioni dei profili Gibus in esposizione',
    1080,
  ),
  showroomPhoto(
    'telai-zanzariere',
    'Oscuranti',
    'Campioni di zanzariere con telai bianchi e antracite davanti alla finestra',
    1080,
  ),
  showroomPhoto(
    'portone-finitura-legno',
    'Porte d’ingresso',
    'Vista frontale del portone con finitura legno, incisioni diagonali e maniglia argentata',
    1440,
  ),
  showroomPhoto(
    'porta-antracite-aperta',
    'Porte d’ingresso',
    'Porta d’ingresso antracite aperta, con il bordo dell’anta e la serratura in vista',
    1080,
  ),
  showroomPhoto(
    'porta-bianca-venata',
    'Porte interne',
    'Porta bianca con venature orizzontali e maniglia nera accanto al catalogo DoorArreda',
    1080,
  ),
  showroomPhoto(
    'vetrata-a-traversi',
    'Outdoor',
    'Vetrata in esposizione con profili scuri e traversi orizzontali davanti alla finestra',
    1080,
  ),
  showroomPhoto(
    'campioni-schermature-gibus',
    'Outdoor',
    'Profili e meccanismi delle schermature Gibus sui due espositori rossi',
    1080,
  ),
  showroomPhoto(
    'portone-finitura-pietra',
    'Porte d’ingresso',
    'Vista frontale della porta d’ingresso scura con finitura effetto pietra e inserti orizzontali',
    1440,
  ),
  showroomPhoto(
    'dettaglio-porta-e-maniglia',
    'Porte interne',
    'Dettaglio della maniglia argentata su una porta interna chiara con motivo curvo',
    1440,
  ),
  showroomPhoto(
    'sezioni-pergole-gibus',
    'Outdoor',
    'Tre sezioni bianche dei profili per pergole sul banco rosso Gibus',
    1440,
  ),
  showroomPhoto(
    'salotto-sotto-la-pergola',
    'Outdoor',
    'Divano bianco sotto la pergola, con la vetrata e la tenda parzialmente abbassata',
    1080,
  ),
] as const

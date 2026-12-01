import type { GalleryPhoto } from '../types/gallery'

export const worksPagePhotos = {
  hero: {
    id: 'lge-35144cb1',
    category: 'Outdoor',
    alt: 'Tenda da sole su un balcone panoramico al tramonto',
    width: 1600,
    height: 1200,
    previewWidths: [480, 960],
    fullWidth: 1600,
    status: 'user-provided',
  },
  share: {
    id: 'lge-0db25f41',
    category: 'Infissi',
    alt: 'Portafinestra luminosa in una cucina contemporanea',
    width: 1600,
    height: 1200,
    previewWidths: [480, 960],
    fullWidth: 1600,
    status: 'user-provided',
  },
} as const satisfies Record<string, GalleryPhoto>

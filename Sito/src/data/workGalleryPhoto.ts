import type { GalleryPhoto, WorkGallerySection } from '../types/gallery'

const categoryLabels = {
  infissi: 'Infissi',
  oscuranti: 'Oscuranti',
  'porte-ingresso': 'Porte d’ingresso',
  'porte-interne': 'Porte interne',
  outdoor: 'Outdoor',
} as const satisfies Record<WorkGallerySection, string>

export function workGalleryPhoto(
  section: WorkGallerySection,
  sourceNumber: string,
  width: number,
  height: number,
  alt: string,
): GalleryPhoto {
  return {
    id: `lge-wa-${sourceNumber}`,
    collection: `gallery-real/${section}`,
    category: categoryLabels[section],
    status: 'user-provided',
    alt,
    width,
    height,
    previewWidths: [Math.min(480, width), Math.min(960, width)],
    fullWidth: width,
  }
}

import type { GalleryPhoto } from '../types/gallery'
import type { WorkCategoryId } from '../types/works'
import { featuredGalleryPhotos } from './featuredGalleryPhotos'

export const featuredWorkPhotos = {
  infissi: [featuredGalleryPhotos.wa3700, featuredGalleryPhotos.wa3315],
  oscuranti: [featuredGalleryPhotos.wa3717, featuredGalleryPhotos.wa3929],
  'porte-e-sicurezza': [featuredGalleryPhotos.wa1963, featuredGalleryPhotos.wa3117],
  'porte-interne': [featuredGalleryPhotos.wa4349, featuredGalleryPhotos.wa1949],
  'atelier-gibus': [featuredGalleryPhotos.wa4177, featuredGalleryPhotos.wa1055],
} as const satisfies Record<WorkCategoryId, readonly [GalleryPhoto, GalleryPhoto]>

const pairs = Object.values(featuredWorkPhotos)

export const homeGallery: readonly GalleryPhoto[] = [
  ...pairs.map(([first]) => first),
  ...pairs.map(([, second]) => second),
]

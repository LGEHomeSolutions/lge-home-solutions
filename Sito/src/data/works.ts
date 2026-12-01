import { gallery } from './gallery'
import { interleaveWorkPhotos, orderWorkPhotos } from '../utils/works'
import type { WorkCategory, WorkCollection } from '../types/works'

export const workCategories: readonly WorkCategory[] = [
  {
    id: 'infissi',
    cover: 'windows',
    title: 'Infissi',
    description: 'Finestre, portefinestre e vetrate: ambienti e dettagli di posa.',
    galleryCategory: 'Infissi',
    layout: 'landscape',
    featuredIds: ['lge-wa-3700', 'lge-wa-3315', 'lge-wa-3895'],
  },
  {
    id: 'oscuranti',
    cover: 'shading',
    title: 'Oscuranti',
    description: 'Frangisole, persiane e tende tecniche nelle nostre realizzazioni.',
    galleryCategory: 'Oscuranti',
    layout: 'landscape',
    featuredIds: ['lge-wa-3717', 'lge-wa-3929', 'lge-wa-3495'],
  },
  {
    id: 'porte-e-sicurezza',
    cover: 'security',
    title: 'Porte d’ingresso',
    description: 'Porte d’ingresso: pannelli, maniglioni e dettagli d’installazione.',
    galleryCategory: 'Porte d’ingresso',
    layout: 'portrait',
    featuredIds: ['lge-wa-1963', 'lge-wa-3117', 'lge-wa-4326'],
  },
  {
    id: 'porte-interne',
    cover: 'interior',
    title: 'Porte interne',
    description: 'Porte a battente, scorrevoli e a filo parete.',
    galleryCategory: 'Porte interne',
    layout: 'portrait',
    featuredIds: ['lge-wa-4349', 'lge-wa-1949', 'lge-wa-2216'],
  },
  {
    id: 'atelier-gibus',
    cover: 'outdoor',
    title: 'Outdoor',
    description: 'Pergole, tende da sole e chiusure vetrate.',
    galleryCategory: 'Outdoor',
    layout: 'landscape',
    featuredIds: ['lge-wa-4177', 'lge-wa-1055', 'lge-wa-0729'],
  },
]

export const workCollections: readonly WorkCollection[] = workCategories.map((category) => ({
  ...category,
  photos: orderWorkPhotos(gallery, category),
}))

export const allWorkPhotos = interleaveWorkPhotos(workCollections)

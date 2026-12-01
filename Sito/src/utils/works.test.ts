import { describe, expect, it } from 'vitest'
import { gallery } from '../data/gallery'
import { allWorkPhotos, workCategories, workCollections } from '../data/works'
import { featuredWorkPhotos, homeGallery } from '../data/homeGallery'
import { workComparisons } from '../data/workComparisons'
import homeSelection from '../../references/home-gallery-selection.json'
import workSelection from '../../references/work-gallery-selection.json'
import { worksPage } from '../config/works'
import {
  distributeWorkPhotos,
  getWorkCategoryPath,
  interleaveWorkPhotos,
  parseWorkFilter,
} from './works'

describe('work collections', () => {
  it('provides all eight real comparisons with separate photographs for each stage', () => {
    expect(
      workCategories.map(({ id }) => workComparisons.filter((work) => work.category === id).length),
    ).toEqual([2, 1, 2, 1, 2])
    expect(new Set(workComparisons.map(({ id }) => id)).size).toBe(8)
    expect(
      new Set(workComparisons.flatMap(({ beforeSrc, afterSrc }) => [beforeSrc, afterSrc])).size,
    ).toBe(16)
    for (const { beforeAlt, afterAlt } of workComparisons) {
      expect(beforeAlt.trim()).toBeTruthy()
      expect(afterAlt.trim()).toBeTruthy()
      expect(beforeAlt).not.toBe(afterAlt)
    }
  })

  it('includes each approved photograph exactly once and omits the withdrawn photos', () => {
    const publishedIds = workSelection.photos.map(({ id }) => id)
    const ids = workCollections.flatMap((collection) => collection.photos.map((photo) => photo.id))
    expect(workCollections.map(({ photos }) => photos.length)).toEqual([94, 79, 49, 62, 67])
    expect(gallery.map(({ id }) => id)).toEqual(publishedIds)
    expect(ids).toHaveLength(publishedIds.length)
    expect(new Set(ids).size).toBe(publishedIds.length)
    expect(new Set(ids)).toEqual(new Set(publishedIds))
    for (const id of workSelection.excludedIds) expect(publishedIds).not.toContain(id)
    for (const collection of workCollections) {
      expect(
        collection.photos.every((photo) => photo.category === collection.galleryCategory),
      ).toBe(true)
      expect(
        collection.photos.slice(0, collection.featuredIds.length).map((photo) => photo.id),
      ).toEqual(collection.featuredIds)
    }
  })

  it('shares both selected portfolio photos per category with the homepage and product pages', () => {
    expect(homeGallery).toHaveLength(10)
    expect(homeGallery.map((photo) => photo.id)).toEqual(
      homeSelection.photos.map((photo) => photo.id),
    )
    expect(new Set(homeGallery.map((photo) => photo.id)).size).toBe(homeGallery.length)
    for (const { id, galleryCategory } of workCategories) {
      const selected = homeSelection.photos.filter((photo) => photo.category === galleryCategory)
      expect(selected.map(({ rank }) => rank)).toEqual([1, 2])
      expect(featuredWorkPhotos[id].map((photo) => photo.id)).toEqual(
        selected.map((photo) => photo.id),
      )
      for (const photo of featuredWorkPhotos[id]) {
        expect(photo.category).toBe(galleryCategory)
        expect(allWorkPhotos).toContain(photo)
      }
    }
  })

  it('round-trips category links and falls back safely for unknown URL values', () => {
    expect(getWorkCategoryPath('tutti')).toBe(worksPage.path)
    for (const category of workCategories) {
      const url = new URL(getWorkCategoryPath(category.id), 'https://example.test')
      expect(parseWorkFilter(url.searchParams.get('categoria'), workCategories)).toBe(category.id)
      expect(url.hash).toBe('')
    }
    const comparison = new URL(getWorkCategoryPath('prima-e-dopo'), 'https://example.test')
    for (const value of [comparison.searchParams.get('categoria'), 'in-evidenza']) {
      expect(parseWorkFilter(value, workCategories)).toBe('prima-e-dopo')
    }
    for (const value of [null, '', 'tutti', 'unknown', '../../privacy-policy']) {
      expect(parseWorkFilter(value, workCategories)).toBe('tutti')
    }
  })

  it('preserves the position of existing photos within each column when more are added', () => {
    for (const count of [1, 2, 3] as const) {
      const first = distributeWorkPhotos(gallery.slice(0, 12), count)
      const expanded = distributeWorkPhotos(gallery.slice(0, 24), count)
      for (const [index, column] of first.entries()) {
        expect(expanded[index]?.slice(0, column.length)).toEqual(column)
      }
      expect(new Set(expanded.flat().map((photo) => photo.id)).size).toBe(24)
    }
  })

  it('alternates the complete collections without omitting photographs from shorter categories', () => {
    expect(allWorkPhotos).toHaveLength(gallery.length)
    expect(new Set(allWorkPhotos.map((photo) => photo.id))).toEqual(
      new Set(gallery.map((photo) => photo.id)),
    )
    expect(allWorkPhotos.slice(0, 5).map((photo) => photo.category)).toEqual(
      workCategories.map((category) => category.galleryCategory),
    )
    for (const collection of workCollections) {
      expect(
        allWorkPhotos.filter((photo) => photo.category === collection.galleryCategory),
      ).toEqual(collection.photos)
    }
    expect(interleaveWorkPhotos([])).toEqual([])
  })

  it('balances portrait and landscape photographs while keeping every original image', () => {
    const columns = distributeWorkPhotos(allWorkPhotos, 3)
    const heights = columns.map((column) =>
      column.reduce((sum, photo) => sum + photo.height / photo.width, 0),
    )
    const tallest = Math.max(...allWorkPhotos.map((photo) => photo.height / photo.width))
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(tallest)
    expect(new Set(columns.flat().map((photo) => photo.id)).size).toBe(allWorkPhotos.length)
  })
})

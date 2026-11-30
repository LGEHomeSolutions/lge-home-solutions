import { memo } from 'react'
import type { GalleryLightboxSlideProps } from '../../../types/gallery'
import { lightboxImageWidth } from '../../../utils/galleryImages'
import { GalleryLightboxPhoto } from './GalleryLightboxPhoto'

export const GalleryLightboxSlide = memo(function GalleryLightboxSlide({
  photo,
  active,
  compact,
}: GalleryLightboxSlideProps) {
  const detailWidth = lightboxImageWidth(photo, compact)
  return (
    <GalleryLightboxPhoto
      key={`${photo.id}-${detailWidth}`}
      photo={photo}
      detailWidth={detailWidth}
      active={active}
    />
  )
})

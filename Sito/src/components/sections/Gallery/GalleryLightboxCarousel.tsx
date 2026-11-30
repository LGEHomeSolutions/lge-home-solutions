import { EffectCoverflow, Virtual } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { GalleryLightboxCarouselProps } from '../../../types/gallery'
import { getLoopOffset } from '../../../utils/loopCarousel'
import { GalleryLightboxSlide } from './GalleryLightboxSlide'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/virtual'
import styles from './GalleryLightbox.module.css'

export default function GalleryLightboxCarousel({
  photos,
  selectedIndex,
  reducedMotion,
  compact,
  onSelect,
  onReady,
}: GalleryLightboxCarouselProps) {
  const speed = reducedMotion ? 0 : 400
  // Match the numeric slide widths and loading fallback in GalleryLightbox.module.css.
  const slidesPerView = compact ? 1 / 0.92 : 1 / 0.8
  const virtualSlides = photos.length > 9
  return (
    <Swiper
      key={reducedMotion ? 'reduced' : 'coverflow'}
      className={styles.viewport}
      modules={[EffectCoverflow, Virtual]}
      effect={reducedMotion ? 'slide' : 'coverflow'}
      coverflowEffect={{ rotate: 45, depth: 100, stretch: '14%', slideShadows: false }}
      initialSlide={selectedIndex}
      centeredSlides
      slidesPerView={slidesPerView}
      // In a centered virtual loop the final slot must represent the first photo at the wrap.
      virtual={virtualSlides ? { cache: false, addSlidesBefore: 1 } : false}
      loop={photos.length >= 5}
      rewind={photos.length < 5}
      loopPreventsSliding={false}
      speed={speed}
      threshold={8}
      grabCursor
      touchStartPreventDefault={false}
      onSwiper={onReady}
      onResize={(swiper) => {
        if (!virtualSlides || reducedMotion) return
        // Virtual updates the slide positions after Swiper measures their offsets on resize.
        swiper.updateSlidesOffset()
        swiper.setTranslate(swiper.rtlTranslate ? -swiper.translate : swiper.translate)
      }}
      onRealIndexChange={(swiper) => onSelect(swiper.realIndex)}
    >
      {photos.map((photo, index) => {
        const active = index === selectedIndex
        // Decode two neighbours ahead; Virtual keeps the carousel's DOM bounded too.
        const nearby = Math.abs(getLoopOffset(index, selectedIndex, photos.length)) <= 2
        return (
          <SwiperSlide
            className={styles.slide}
            key={photo.id}
            virtualIndex={index}
            data-active={active}
            aria-hidden={!active}
            inert={!active}
            role="group"
            aria-roledescription="fotografia"
            aria-label={`${index + 1} di ${photos.length}`}
          >
            {nearby && <GalleryLightboxSlide photo={photo} active={active} compact={compact} />}
          </SwiperSlide>
        )
      })}
    </Swiper>
  )
}

import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Swiper as SwiperInstance } from 'swiper'
import type { GalleryLightboxProps } from '../../../types/gallery'
import { Icon } from '../../ui/Icon'
import { useMotion } from '../../../hooks/useMotion'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { GalleryLightboxSlide } from './GalleryLightboxSlide'
import dialogStyles from '../../ui/MediaDialog.module.css'
import styles from './GalleryLightbox.module.css'

const GalleryLightboxCarousel = lazy(() => import('./GalleryLightboxCarousel'))

export function GalleryLightbox({ photo, trigger, onClose, photos }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const swiperRef = useRef<SwiperInstance | null>(null)
  const backdropPointerDown = useRef(false)
  const pointerOrigin = useRef<readonly [number, number] | null>(null)
  const collection = photos?.length ? photos : [photo]
  const initialIndex = Math.max(
    0,
    collection.findIndex((item) => item.id === photo.id),
  )
  const [index, setIndex] = useState(initialIndex)
  const [dialogOpen, setDialogOpen] = useState(false)
  const { reducedMotion } = useMotion()
  const compact = useMediaQuery('(max-width: 699px), (max-width: 1000px) and (max-height: 500px)')
  const current = collection[index] ?? photo
  const count = collection.length

  function changePhoto(step: -1 | 1) {
    const swiper = swiperRef.current
    if (!swiper || swiper.destroyed) {
      // The fixed controls also work while the carousel module is loading.
      setIndex((previous) => (previous + step + count) % count)
    } else if (step === 1) {
      swiper.slideNext()
    } else {
      swiper.slidePrev()
    }
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const htmlOverflow = document.documentElement.style.overflow
    const bodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    closeRef.current?.focus({ preventScroll: true })
    setDialogOpen(true)
    return () => {
      dialog.close()
      document.documentElement.style.overflow = htmlOverflow
      document.body.style.overflow = bodyOverflow
      if (!trigger.isConnected) return
      trigger.focus({ preventScroll: true })
      // WebKit can keep the page inert until the frame after an early touch dismissal.
      if (document.activeElement === document.body) {
        requestAnimationFrame(() => {
          if (
            trigger.isConnected &&
            document.activeElement === document.body &&
            !document.querySelector('dialog[open]')
          ) {
            trigger.focus({ preventScroll: true })
          }
        })
      }
    }
  }, [trigger])

  const singleSlide = (
    <div className={styles.fallback}>
      <GalleryLightboxSlide photo={current} active compact={compact} />
    </div>
  )

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`${dialogStyles.dialog} ${styles.gallery}`}
      aria-label={`Fotografia ingrandita: ${current.category}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return
        if (count > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault()
          changePhoto(event.key === 'ArrowLeft' ? -1 : 1)
          return
        }
        if (event.key !== 'Tab') return
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-lightbox-control]'),
        )
        const focused = controls.findIndex((control) => control === document.activeElement)
        const destination = event.shiftKey
          ? (controls[focused - 1] ?? controls.at(-1))
          : (controls[focused + 1] ?? controls[0])
        if (destination) {
          event.preventDefault()
          destination.focus({ preventScroll: true })
        }
      }}
      onPointerDownCapture={(event) => {
        pointerOrigin.current = [event.clientX, event.clientY]
        backdropPointerDown.current =
          !(event.target instanceof Element) || !event.target.closest('[data-lightbox-content]')
      }}
      onPointerUpCapture={(event) => {
        const origin = pointerOrigin.current
        if (origin && Math.hypot(event.clientX - origin[0], event.clientY - origin[1]) > 8) {
          backdropPointerDown.current = false
        }
        pointerOrigin.current = null
      }}
      onPointerCancel={() => {
        backdropPointerDown.current = false
        pointerOrigin.current = null
      }}
      onClick={(event) => {
        const inside =
          event.target instanceof Element && event.target.closest('[data-lightbox-content]')
        if (!event.defaultPrevented && backdropPointerDown.current && !inside) onClose()
        backdropPointerDown.current = false
      }}
    >
      <div className={styles.stage}>
        {dialogOpen && count > 1 ? (
          <Suspense fallback={singleSlide}>
            <GalleryLightboxCarousel
              photos={collection}
              selectedIndex={index}
              reducedMotion={reducedMotion}
              compact={compact}
              onSelect={setIndex}
              onReady={(swiper) => {
                swiperRef.current = swiper
              }}
            />
          </Suspense>
        ) : (
          singleSlide
        )}
        <div className={styles.frame}>
          <button
            ref={closeRef}
            className={`${dialogStyles.close} ${styles.close}`}
            type="button"
            data-lightbox-control="close"
            data-lightbox-content
            aria-label="Chiudi fotografia"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
          <div className={styles.controls} data-lightbox-content>
            {count > 1 && (
              <button
                type="button"
                className={`${styles.navigation} ${styles.previous}`}
                data-lightbox-control="previous"
                aria-label="Fotografia precedente"
                onClick={() => changePhoto(-1)}
              >
                <Icon name="chevron-left" />
              </button>
            )}
            <span className={styles.position} aria-hidden="true">
              {index + 1} / {count}
            </span>
            {count > 1 && (
              <button
                type="button"
                className={`${styles.navigation} ${styles.next}`}
                data-lightbox-control="next"
                aria-label="Fotografia successiva"
                onClick={() => changePhoto(1)}
              >
                <Icon name="chevron-right" />
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {index + 1} / {count}
      </p>
    </dialog>,
    document.body,
  )
}

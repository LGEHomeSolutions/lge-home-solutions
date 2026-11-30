import { useEffect, useEffectEvent, useRef } from 'react'
import type { RefObject } from 'react'
import { useMediaQuery } from './useMediaQuery'
import { useMotion } from './useMotion'

export function usePhotoRotation(
  regionRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  delay: number,
  onAdvance: () => void,
) {
  const { reducedMotion } = useMotion()
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)')
  const advance = useEffectEvent(onAdvance)
  const interacted = useRef(false)

  useEffect(() => {
    const region = regionRef.current
    if (!region || interacted.current) return

    let timer: number | undefined
    let visible = false
    let hovered = region.matches(':hover')
    const stop = () => window.clearInterval(timer)
    const stopForVisit = () => {
      interacted.current = true
      stop()
    }
    const schedule = () => {
      stop()
      if (!interacted.current && visible && !hovered && !document.hidden)
        timer = window.setInterval(advance, delay)
    }
    const hover = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      hovered = event.type === 'pointerenter'
      schedule()
    }
    // Listen even during loading, so the first interaction always wins over autoplay.
    if (region.contains(document.activeElement)) stopForVisit()
    region.addEventListener('focusin', stopForVisit)
    region.addEventListener('pointerdown', stopForVisit, true)
    region.addEventListener('click', stopForVisit, true)
    let observer: IntersectionObserver | undefined
    if (enabled && hasMouse && !reducedMotion && !interacted.current) {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = (entry?.intersectionRatio ?? 0) >= 0.2
          schedule()
        },
        { threshold: 0.2 },
      )
      observer.observe(region)
      region.addEventListener('pointerenter', hover)
      region.addEventListener('pointerleave', hover)
      document.addEventListener('visibilitychange', schedule)
    }
    return () => {
      stop()
      observer?.disconnect()
      region.removeEventListener('focusin', stopForVisit)
      region.removeEventListener('pointerdown', stopForVisit, true)
      region.removeEventListener('click', stopForVisit, true)
      region.removeEventListener('pointerenter', hover)
      region.removeEventListener('pointerleave', hover)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [delay, enabled, hasMouse, reducedMotion, regionRef])
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useMotion } from './useMotion'
import type { LoopCarouselOptions } from '../types/carousel'

export function useLoopCarousel({ active = true, onSelect }: LoopCarouselOptions = {}) {
  const { reducedMotion } = useMotion()
  const [selected, setSelected] = useState(0)
  const [snapCount, setSnapCount] = useState(0)
  const focusRequested = useRef(false)
  const regionRef = useRef<HTMLDivElement>(null)
  const [viewportRef, api] = useEmblaCarousel({
    active,
    loop: true,
    align: 'center',
    duration: 45,
    watchFocus: false,
    watchDrag: (_api, event) =>
      !(event.target instanceof Element && event.target.closest('button[aria-expanded]')),
    watchResize: (_api: unknown, entries: ResizeObserverEntry[]) =>
      entries.some((entry) => entry.contentRect.width > 0),
  })

  useEffect(() => {
    if (!active || !api) return
    const sync = () => setSelected(api.selectedScrollSnap())
    const select = () => {
      sync()
      onSelect?.()
    }
    const reinitialize = () => {
      sync()
      setSnapCount(api.scrollSnapList().length)
    }
    api.on('select', select).on('reInit', reinitialize)
    reinitialize()
    return () => {
      api.off('select', select).off('reInit', reinitialize)
    }
  }, [active, api, onSelect])

  useLayoutEffect(() => {
    if (!focusRequested.current) return
    focusRequested.current = false
    api?.slideNodes()[selected]?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({
      preventScroll: true,
    })
  }, [api, selected])

  useEffect(() => {
    if (active && api && reducedMotion) api.scrollTo(api.selectedScrollSnap(), true)
  }, [active, api, reducedMotion])

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (
        !api ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
      )
        return
      event.preventDefault()
      const previous = api.selectedScrollSnap()
      focusRequested.current = true
      if (event.key === 'ArrowLeft') api.scrollPrev(reducedMotion)
      else if (event.key === 'ArrowRight') api.scrollNext(reducedMotion)
      else api.scrollTo(event.key === 'Home' ? 0 : api.scrollSnapList().length - 1, reducedMotion)
      if (api.selectedScrollSnap() === previous) focusRequested.current = false
    },
    [api, reducedMotion],
  )

  const scrollTo = useCallback(
    (index: number) => api?.scrollTo(index, reducedMotion),
    [api, reducedMotion],
  )
  const scrollPrev = useCallback(() => api?.scrollPrev(reducedMotion), [api, reducedMotion])
  const scrollNext = useCallback(() => api?.scrollNext(reducedMotion), [api, reducedMotion])

  return {
    regionRef,
    viewportRef,
    selected,
    snapCount,
    onKeyDown,
    scrollTo,
    scrollPrev,
    scrollNext,
  }
}

import { useCallback, useRef, useState } from 'react'
import { usePhotoRotation } from './usePhotoRotation'
import type { ShowroomFrame } from '../types/showroom'

const rotationDelay = 4500

export function useShowroomCarousel(count: number, autoplay: boolean, reducedMotion: boolean) {
  const regionRef = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState<ShowroomFrame>({
    current: null,
    previous: null,
    target: 0,
    loadState: 'loading',
  })

  const advance = useCallback(
    (step: -1 | 1) => {
      setFrame((currentFrame) => {
        const target = (currentFrame.target + step + count) % count
        if (target === currentFrame.current) return { ...currentFrame, target, loadState: 'ready' }
        if (target === currentFrame.previous)
          return {
            current: target,
            previous: reducedMotion ? null : currentFrame.current,
            target,
            loadState: 'ready',
          }
        return { ...currentFrame, target, loadState: 'loading' }
      })
    },
    [count, reducedMotion],
  )

  const settle = (index: number, ready: boolean) => {
    setFrame((currentFrame) => {
      if (currentFrame.target !== index || currentFrame.loadState !== 'loading') return currentFrame
      if (!ready) return { ...currentFrame, loadState: 'failed' }
      return {
        current: index,
        previous: reducedMotion ? null : currentFrame.current,
        target: index,
        loadState: 'ready',
      }
    })
  }

  const finishFade = (index: number) => {
    setFrame((currentFrame) =>
      currentFrame.current === index && currentFrame.previous !== null
        ? { ...currentFrame, previous: null }
        : currentFrame,
    )
  }

  usePhotoRotation(
    regionRef,
    autoplay && count > 1 && frame.loadState !== 'loading',
    rotationDelay,
    () => advance(1),
  )

  return { regionRef, frame, advance, settle, finishFade }
}

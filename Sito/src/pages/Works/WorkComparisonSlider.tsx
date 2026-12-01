import { useRef } from 'react'
import { Icon } from '../../components/ui/Icon'
import type { WorkComparisonSliderProps } from '../../types/workComparison'
import styles from './WorkComparisonSlider.module.css'

function describePosition(before: number) {
  return `Prima ${before}%, dopo ${100 - before}%`
}

export function WorkComparisonSlider({ comparison }: WorkComparisonSliderProps) {
  const frame = useRef<HTMLDivElement>(null)
  const touchStartValue = useRef('')
  const { beforeSrc, afterSrc, beforeAlt, afterAlt, title, width, height } = comparison

  function updatePosition(control: HTMLInputElement) {
    frame.current?.style.setProperty('--before-width', `${control.value}%`)
    control.setAttribute('aria-valuetext', describePosition(control.valueAsNumber))
  }

  return (
    <div className={styles.frame} data-portrait={height > width || undefined} ref={frame}>
      <div className={`${styles.panel} ${styles.before}`}>
        <img
          width={width}
          height={height}
          src={beforeSrc}
          alt={beforeAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span className={styles.beforeLabel}>Prima</span>
      </div>
      <div className={styles.panel}>
        <img
          width={width}
          height={height}
          src={afterSrc}
          alt={afterAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span className={styles.afterLabel}>Dopo</span>
      </div>
      <input
        className={styles.range}
        type="range"
        min="0"
        max="100"
        step="1"
        defaultValue="50"
        aria-label={`Confronta prima e dopo · ${title}`}
        aria-valuetext={describePosition(50)}
        onInput={({ currentTarget }) => updatePosition(currentTarget)}
        onPointerDown={({ currentTarget, pointerType, isPrimary }) => {
          if (pointerType === 'touch' && isPrimary) touchStartValue.current = currentTarget.value
        }}
        onPointerCancel={({ currentTarget, pointerType, isPrimary }) => {
          // Scrolling the page can cancel a tap after the native range has already moved.
          if (pointerType === 'touch' && isPrimary && touchStartValue.current !== '') {
            currentTarget.value = touchStartValue.current
            updatePosition(currentTarget)
          }
        }}
      />
      <span className={styles.divider} aria-hidden="true" />
      <span className={styles.handle} aria-hidden="true">
        <Icon name="chevron-left" />
        <Icon name="chevron-right" />
      </span>
    </div>
  )
}

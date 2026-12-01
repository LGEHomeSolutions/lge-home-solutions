import { workCategories } from '../../data/works'
import type { WorkComparisonsProps } from '../../types/works'
import { WorkComparisonSlider } from './WorkComparisonSlider'
import styles from './WorkComparisons.module.css'

export function WorkComparisons({ comparisons }: WorkComparisonsProps) {
  return (
    <section className={styles.section} id="prima-e-dopo" aria-label="Prima e dopo">
      <p className={styles.instruction}>Trascina la linea per confrontare le immagini.</p>
      {comparisons.map((comparison) => (
        <article key={comparison.id} className={styles.study} aria-labelledby={comparison.id}>
          <WorkComparisonSlider comparison={comparison} />
          <div className={styles.copy}>
            <p className={styles.category}>
              {workCategories.find(({ id }) => id === comparison.category)?.title}
            </p>
            <h3 id={comparison.id}>{comparison.title}</h3>
            {comparison.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.description}>
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}

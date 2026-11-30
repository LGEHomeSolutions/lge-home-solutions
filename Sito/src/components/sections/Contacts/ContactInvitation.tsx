import { useSectionReveal } from '../../../hooks/useSectionReveal'
import type { ContactInvitationProps } from '../../../types/ui'
import { WhatsAppContactLink } from '../../ui/WhatsAppContactLink'
import styles from './ContactInvitation.module.css'

export function ContactInvitation({ titleId, title, description }: ContactInvitationProps) {
  const ref = useSectionReveal()

  return (
    <section className={styles.section} aria-labelledby={titleId} ref={ref}>
      <div className="container" data-reveal>
        <h2 className={styles.title} id={titleId}>
          {title}
        </h2>
        <p className={styles.description}>{description}</p>
        <WhatsAppContactLink className={styles.action} />
      </div>
    </section>
  )
}

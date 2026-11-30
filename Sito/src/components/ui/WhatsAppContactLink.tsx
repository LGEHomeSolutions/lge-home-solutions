import { useLocation } from 'react-router-dom'
import type { WhatsAppContactLinkProps } from '../../types/ui'
import { assetUrl } from '../../utils/assetUrl'
import { getWhatsAppContactHref } from '../../utils/contactLinks'
import styles from './WhatsAppContactLink.module.css'

export function WhatsAppContactLink({
  className,
  label = 'Contattaci',
  floating = false,
}: WhatsAppContactLinkProps) {
  const { pathname } = useLocation()
  const whatsapp = getWhatsAppContactHref(pathname)
  if (!whatsapp) return null
  const icon = floating ? 'whatsapp.svg' : 'whatsapp-brand.svg'
  const size = floating ? 52 : 22

  return (
    <a
      className={[floating ? styles.floating : styles.button, className].filter(Boolean).join(' ')}
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} su WhatsApp (nuova scheda)`}
    >
      <img src={assetUrl(`icons/${icon}`)} alt="" width={size} height={size} />
      {!floating && label}
    </a>
  )
}

import { ContactInvitation } from '../../components/sections/Contacts/ContactInvitation'

export function WorksContact() {
  return (
    <ContactInvitation
      titleId="works-contact-title"
      title={
        <>
          La prossima realizzazione <em>potrebbe essere la tua.</em>
        </>
      }
      description="Raccontaci cosa vorresti migliorare nei tuoi spazi. Fissiamo un appuntamento per valutare insieme le soluzioni."
    />
  )
}

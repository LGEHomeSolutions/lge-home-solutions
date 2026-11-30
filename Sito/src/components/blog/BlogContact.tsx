import { ContactInvitation } from '../sections/Contacts/ContactInvitation'

export function BlogContact() {
  return (
    <ContactInvitation
      titleId="blog-contact-title"
      title={
        <>
          Ogni casa ha una storia. <em>Parliamo della tua.</em>
        </>
      }
      description="Un dubbio, un’idea o un progetto da cui partire. Siamo qui per ascoltarti e trovare insieme la direzione giusta."
    />
  )
}

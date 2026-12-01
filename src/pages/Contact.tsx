import { ContactLinks } from '../components/ContactLinks'
import { Page } from '../components/Layout'
import { profile } from '../data/profile'

export default function Contact() {
  return <Page title="Contact — Tal Rozen" description={profile.contactDescription}>
    <section className="shell interior-heading contact-page">
      <div>
        <p className="eyebrow">{profile.availability}</p>
        <h1>Let’s connect.</h1>
        <p>{profile.contactIntroduction}</p>
        {(profile.location || profile.workArrangement) && <p className="contact-location">{[profile.location, profile.workArrangement].filter(Boolean).join(' · ')}</p>}
        <ContactLinks />
      </div>
    </section>
  </Page>
}

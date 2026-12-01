import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { Page } from '../components/Layout'
import { profile } from '../data/profile'

export default function Contact() {
  return <Page title="Contact — Tal Rozen" description="Get in touch with Tal Rozen about product design, creative development and learning experiences.">
    <section className="shell interior-heading contact-page">
      <div>
        <p className="eyebrow">Contact</p><h1>Let's build something meaningful.</h1>
        <p>Have a product, learning experience or creative development project in mind?</p>
        <div className="contact-links">
          {profile.email && <a className="text-link" href={`mailto:${profile.email}`}><Mail size={19} aria-hidden /> Email <ArrowUpRight size={17} aria-hidden /></a>}
          {profile.linkedIn && <a className="text-link" href={profile.linkedIn}><Linkedin size={19} aria-hidden /> LinkedIn <ArrowUpRight size={17} aria-hidden /></a>}
          <a className="text-link" href={profile.gitHub} target="_blank" rel="noopener noreferrer"><Github size={19} aria-hidden /> GitHub <ArrowUpRight size={17} aria-hidden /></a>
        </div>
      </div>
    </section>
  </Page>
}

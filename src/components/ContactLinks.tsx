import { ArrowDownToLine, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { profile } from '../data/profile'

export function CvLink({ className = 'text-link', compact = false }: { className?: string; compact?: boolean }) {
  if (!profile.resume) return null
  const href = profile.resume.startsWith('https://') ? profile.resume : import.meta.env.BASE_URL + profile.resume.replace(/^\//, '')
  return <a className={className} href={href} download>{compact ? 'CV' : 'Download CV'} <ArrowDownToLine size={16} aria-hidden /></a>
}

export function ContactLinks({ footer = false }: { footer?: boolean }) {
  const className = 'text-link'
  return <div className={footer ? 'footer-contact-links' : 'contact-links'} aria-label="Contact links">
    {profile.email && <a className={className} href={`mailto:${profile.email}`}><Mail size={17} aria-hidden />{profile.email}</a>}
    {profile.linkedIn && <a className={className} href={profile.linkedIn} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden /> LinkedIn</a>}
    {profile.phone && <a className={className} href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}><Phone size={17} aria-hidden />{profile.phone}</a>}
    <CvLink />
    {!footer && <a className={className} href={profile.gitHub} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden /> GitHub</a>}
  </div>
}

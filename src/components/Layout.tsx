import { useEffect, useState, type ReactNode } from 'react'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { m } from 'framer-motion'
import { profile } from '../data/profile'
import { ContactLinks, CvLink } from './ContactLinks'

const navigation = [{ label: 'Work', to: '/work' }, { label: 'Visual Playground', to: '/visual-playground' }, { label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }]

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return <header className="site-header shell" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('menu-toggle')?.focus()
    }
  }}>
    <Link className="brand" to="/" aria-label="Tal Rozen home" onClick={() => setOpen(false)}>
      <span className="monogram">TR<span>.</span></span><span className="brand-name">{profile.name}</span>
    </Link>
    <button className="menu-toggle" id="menu-toggle" type="button" aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />} {open ? 'Close' : 'Menu'}
    </button>
    <nav id="site-nav" className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
      {navigation.map(({ to, label }) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}{to === '/contact' && <ArrowUpRight size={14} aria-hidden />}</NavLink>)}
      <CvLink className="nav-cv" compact />
    </nav>
  </header>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <Link to="/" className="brand" aria-label="Tal Rozen home"><span className="monogram">TR<span>.</span></span><span>{profile.name}</span></Link>
      <div className="footer-profile"><span>{profile.title}</span><p>{profile.availability}</p><ContactLinks footer /></div>
      <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden /></a>
    </div>
  </footer>
}

export function SectionHeading({ label, children }: { label: string; children: ReactNode }) {
  return <div className="section-heading"><div className="eyebrow"><ArrowDownRight size={14} aria-hidden />{label}</div><h2>{children}</h2></div>
}

export function ContactBand() {
  return <section className="contact-band"><div className="shell contact-band-inner">
    <div><p className="eyebrow">{profile.availability}</p><h2>Let’s connect.</h2></div>
    <Link className="button button-dark" to="/contact">Get in Touch <ArrowUpRight size={18} aria-hidden /></Link>
  </div></section>
}

export function Page({ children, title, description }: { children: ReactNode; title: string; description: string }) {
  useEffect(() => {
    document.title = title
    for (const [selector, content] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
    ]) document.querySelector(selector)?.setAttribute('content', content)
  }, [title, description])

  return <m.main id="main-content" tabIndex={-1} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>{children}</m.main>
}

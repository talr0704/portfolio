import { LearningProcess } from '../components/Learning'
import { VisualPlaygroundPreview } from './VisualPlayground'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Boxes, Braces, GraduationCap, Palette, PenTool } from 'lucide-react'
import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CvLink } from '../components/ContactLinks'
import { ContactBand, Page, SectionHeading } from '../components/Layout'
import { assetUrl, ProjectGallery } from '../components/Projects'
import { profile, capabilities } from '../data/profile'

const icons = [Palette, PenTool, Braces, GraduationCap, Boxes]

function HeroArtwork() {
  return <m.figure className="hero-art" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
    <iframe className="hero-tart" src={assetUrl('experiments/lemon-tart-bite.html?v=right-arrow-2')} title="Interactive lemon tart" sandbox="allow-scripts" referrerPolicy="no-referrer" />
  </m.figure>
}

export default function Home() {
  return <Page title={`${profile.name} — ${profile.title}`} description={profile.introduction}>
    <section className="hero hero-career shell">
      <m.div className="hero-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}>
        {[
          <p className="eyebrow hero-label"><span />{profile.availability}</p>,
          <h1>Instructional designer &<br /><span>creative technologist.</span></h1>,
          <div className="hero-intro"><p>{profile.introduction}</p><p>I’ve developed <strong>30+ courses and learning programs</strong> and trained approximately <strong><span style={{ whiteSpace: "nowrap" }}>26–50</span> instructors</strong>.</p></div>,
          <div className="hero-actions"><a className="button button-dark" href="#selected-work">View My Work <ArrowDownRight size={18} aria-hidden /></a><Link className="text-link" to="/work?focus=learning">Learning projects <ArrowUpRight size={17} aria-hidden /></Link><CvLink /><Link className="text-link" to="/contact">Get in Touch <ArrowUpRight size={17} aria-hidden /></Link></div>,
        ].map((element, index) => <m.div key={index} variants={{ hidden: { opacity: 0, y: 9 }, visible: { opacity: 1, y: 0 } }}>{element}</m.div>)}
      </m.div>
      <HeroArtwork />
      <a href="#selected-work" className="scroll-link"><ArrowDown size={14} aria-hidden /> Scroll to work</a>
    </section>
    <section id="selected-work" className="shell selected-work section-space">
      <div className="heading-row"><SectionHeading label="Portfolio">Selected Work</SectionHeading><Link className="text-link" to="/work">All work <ArrowUpRight size={17} aria-hidden /></Link></div>
      <ProjectGallery homepage />
    </section>
    <LearningProcess />
    <VisualPlaygroundPreview />
    <section className="capability-band section-space"><div className="shell capability-grid">
      <SectionHeading label="Capabilities">Where design<br /> meets technology.</SectionHeading>
      <div className="capability-list">{capabilities.map(({ title, skills }, index) => {
        const Icon = icons[index]
        return <article key={title}><Icon size={23} strokeWidth={1.5} aria-hidden /><div><h3>{title}</h3><p>{skills.join(' · ')}</p></div></article>
      })}</div>
    </div></section>
    <section className="shell about-preview section-space">
      <SectionHeading label="About">Hi, I’m Tal.</SectionHeading>
      <div><p>I studied Instructional Design & Learning Technologies at Holon Institute of Technology (HIT). Today I bring that background to product design, brand identities, illustration and motion.</p><Link className="text-link" to="/about">More about me <ArrowUpRight size={17} aria-hidden /></Link></div>
    </section>
    <ContactBand />
  </Page>
}

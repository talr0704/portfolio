import { ArrowDown, ArrowDownRight, ArrowUpRight, Boxes, Braces, GraduationCap, PenTool } from 'lucide-react'
import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ContactBand, Page, SectionHeading } from '../components/Layout'
import { assetUrl, ProjectGallery } from '../components/Projects'
import { profile, capabilities } from '../data/profile'
import { projectImages } from '../data/projectImages'
import { popaCharacter } from '../data/projects'

const icons = [PenTool, Braces, GraduationCap, Boxes]

function HeroArtwork() {
  return <m.div className="hero-art" aria-hidden="true" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }}>
    <img className="hero-scene" src={assetUrl(projectImages.popa[9].src)} alt="" width={1917} height={922} fetchPriority="high" />
    <img className="hero-character" src={assetUrl(popaCharacter.src)} alt="" width={popaCharacter.width} height={popaCharacter.height} />
    <img className="hero-workshop" src={assetUrl(projectImages.mindplay_code[10].src)} alt="" width={1673} height={701} />
    <img className="hero-interface" src={assetUrl(projectImages.dream_job[0].src)} alt="" width={1090} height={851} />

  </m.div>
}

export default function Home() {
  return <Page title={`${profile.name} — ${profile.title}`} description={profile.introduction}>
    <section className="hero shell">
      <m.div className="hero-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}>
        {[
          <p className="eyebrow hero-label"><span />{profile.title}</p>,
          <h1>I design experiences.<br /><span>I build them, too.</span></h1>,
          <div className="hero-intro">{profile.homeIntroduction.map(copy => <p key={copy}>{copy}</p>)}</div>,
          <a className="button button-dark" href="#selected-work">Explore My Work <ArrowDownRight size={18} aria-hidden /></a>,
        ].map((element, index) => <m.div key={index} variants={{ hidden: { opacity: 0, y: 9 }, visible: { opacity: 1, y: 0 } }}>{element}</m.div>)}
      </m.div>
      <HeroArtwork />
      <a href="#selected-work" className="scroll-link"><ArrowDown size={14} aria-hidden /> Scroll to work</a>
    </section>
    <section id="selected-work" className="shell selected-work section-space">
      <div className="heading-row"><SectionHeading label="Portfolio">Selected Work</SectionHeading><Link className="text-link" to="/work">All work <ArrowUpRight size={17} aria-hidden /></Link></div>
      <ProjectGallery />
    </section>
    <section className="capability-band section-space"><div className="shell capability-grid">
      <SectionHeading label="Capabilities">Where design<br /> meets technology.</SectionHeading>
      <div className="capability-list">{capabilities.map(({ title, skills }, index) => {
        const Icon = icons[index]
        return <article key={title}><Icon size={23} strokeWidth={1.5} aria-hidden /><div><h3>{title}</h3><p>{skills.join(' · ')}</p></div></article>
      })}</div>
    </div></section>
    <section className="shell about-preview section-space">
      <SectionHeading label="About">Hi, I’m Tal.</SectionHeading>
      <div><p>{profile.philosophy}</p><Link className="text-link" to="/about">More about me <ArrowUpRight size={17} aria-hidden /></Link></div>
    </section>
    <ContactBand />
  </Page>
}

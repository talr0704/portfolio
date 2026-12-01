import { ContactBand, Page } from '../components/Layout'
import { capabilities, profile } from '../data/profile'

export default function About() {
  return <Page title="About — Tal Rozen" description={profile.introduction}>
    <section className="shell interior-heading about-lead">
      <div><p className="eyebrow">{profile.title}</p><h1>Hi, I’m Tal.</h1><p>{profile.introduction}</p></div>
      <dl className="about-credentials">
        <div><dt>Work</dt><dd>MindPlay<p>{profile.background}</p></dd></div>
        <div><dt>Education</dt><dd>HIT<p>{profile.education}</p></dd></div>
      </dl>
    </section>
    <div className="shell editorial">
      <section><h2>How I work</h2><p>{profile.philosophy}</p></section>
      <section><h2>Designing for learning</h2><p>{profile.learning}</p></section>
      <section><h2>Capabilities</h2><div className="about-capabilities">{capabilities.map(capability => <div key={capability.title}><h3>{capability.title}</h3><p>{capability.skills.join(' · ')}</p></div>)}</div></section>
      <section><h2>Tools & technologies</h2><ul className="tag-list">{profile.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></section>
    </div>
    <ContactBand />
  </Page>
}

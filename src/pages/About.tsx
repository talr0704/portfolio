import { Link } from 'react-router-dom'
import { ContactBand, Page } from '../components/Layout'
import { capabilities, profile } from '../data/profile'

export default function About() {
  return <Page title="About — Tal Rozen" description={profile.introduction}>
    <section className="shell interior-heading about-lead">
      <div><p className="eyebrow">{profile.title}</p><h1>Hi, I’m Tal.</h1><p>{profile.introduction}</p></div>
      <dl className="about-credentials">
        <div><dt>Work</dt><dd>MindPlay<p><strong>{profile.mindPlayRole}</strong><br />{profile.mindPlayDates}</p></dd></div>
        <div><dt>Education</dt><dd>HIT<p>{profile.education}</p></dd></div>
      </dl>
    </section>
    <div className="shell editorial">
      <section><h2>How I work</h2><div><p>{profile.philosophy}</p><p>{profile.background}</p><p>I brought learning design, interface design, illustration and code together on <Link className="text-link" to="/work/mindplay-code">MindPlay Code</Link>. During my degree at HIT, I worked on a team that developed a website for AMDA and independently designed and illustrated our graduation poster.</p></div></section>
      <section><h2>Designing for learning</h2><p>{profile.learning}</p></section>
      <section><h2>Capabilities</h2><div className="about-capabilities">{capabilities.map(capability => <div key={capability.title}><h3>{capability.title}</h3><p>{capability.skills.join(' · ')}</p></div>)}</div></section>
      <section><h2>What I’m looking for</h2><div className="about-careers">{profile.careerInterests.map(interest => <div key={interest.title}><h3>{interest.title}</h3><p>{interest.description}</p></div>)}</div></section>
      <section><h2>Technical practice</h2><div><p>{profile.frontend}</p><ul className="tag-list about-tools">{profile.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div></section>
    </div>
    <ContactBand />
  </Page>
}

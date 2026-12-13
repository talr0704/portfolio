import { Link } from 'react-router-dom'
import { ContactBand, Page } from '../components/Layout'
import { capabilities, learningSkills, profile } from '../data/profile'

export default function About() {
  return <Page title="About — Tal Rozen" description={profile.introduction}>
    <section className="shell interior-heading about-lead">
      <div><p className="eyebrow">{profile.title}</p><h1>Hi, I’m Tal.</h1><p>I develop technical training and interactive learning experiences from the first conversation with instructors to the next revision after delivery. I combine instructional design, visual storytelling, UX/UI and AI-assisted development to make complex ideas easier to practice.</p></div>
      <dl className="about-credentials">
        <div><dt>Work</dt><dd>MindPlay<p><strong>{profile.mindPlayRole}</strong><br />{profile.mindPlayDates}</p></dd></div>
        <div><dt>Education</dt><dd>HIT<p>{profile.education}</p></dd></div>
      </dl>
    </section>
    <div className="shell editorial">
      <section><h2>How I work</h2><div><p>{profile.philosophy}</p><p>{profile.background}</p><p>I brought learning design, interface design, illustration and code together on <Link className="text-link" to="/work/mindplay-code">MindPlay Code</Link>. During my degree at HIT, I worked on a team that developed a website for AMDA and independently designed and illustrated our graduation poster.</p></div></section>
      <section><h2>Designing for learning</h2><div><p>{profile.learning}</p><p>I developed 30+ courses and learning programs for children, teenagers, instructors and employees. I designed and delivered onboarding and training for approximately 26–50 instructors.</p><p>I worked with instructors, pedagogy teams and management on digital and instructor-led learning. I used generative AI to help draft instructional content and develop interactive exercises. Classroom observations, recurring questions and performance feedback guided revisions.</p><Link className="text-link" to="/work?focus=learning">Explore learning projects →</Link></div></section>
      <section><h2>Capabilities</h2><div className="about-capabilities">{[...learningSkills, ...capabilities].map(capability => <div key={capability.title}><h3>{capability.title}</h3><p>{capability.skills.join(' · ')}</p></div>)}</div></section>
      <section><h2>What I’m looking for</h2><div className="about-careers">{profile.careerInterests.map(interest => <div key={interest.title}><h3>{interest.title}</h3><p>{interest.description}</p></div>)}</div></section>
      <section><h2>Technical practice</h2><div><p>{profile.frontend}</p><ul className="tag-list about-tools">{profile.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div></section>
    </div>
    <ContactBand />
  </Page>
}

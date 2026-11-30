import { Link, useParams } from 'react-router-dom'
import { ContactBand, Page } from '../components/Layout'
import { AnimationSequence, ColorPalette, DesignComparison, NextProject, ProjectHero, ScreenshotShowcase, UserFlow } from '../components/Projects'
import { publishedProjects } from '../data/projects'

export function NotFound() {
  return <Page title="Page not found — Tal Rozen" description="The requested page could not be found.">
    <section className="shell interior-heading"><h1>Page not found.</h1><Link className="button button-dark" to="/work">Explore work</Link></section>
  </Page>
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = publishedProjects.find(item => item.slug === slug)
  if (!project) return <NotFound />

  return <Page title={`${project.title} — Tal Rozen`} description={project.description}>
    <ProjectHero project={project} />
    <div className="shell case-body">
      {project.sections?.map((section, index) => {
        const Gallery = section.imageLayout === 'comparison' ? DesignComparison : section.imageLayout === 'sequence' ? AnimationSequence : ScreenshotShowcase
        return <section key={section.title} className={`case-section${index === (project.sections?.length ?? 0) - 1 ? ' outcome' : ''}`}>
          <div className="case-section-heading"><span className="eyebrow">{String(index + 2).padStart(2, '0')}</span><h2>{section.title}</h2></div>
          <div className="case-section-copy">
            {section.quote && <p className="case-statement">{section.quote}</p>}
            <p>{section.text}</p>
            {section.items && <ul className="tag-list">{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
          </div>
          {section.flow && <UserFlow steps={section.flow} />}
          {section.colors && <ColorPalette colors={section.colors} />}
          {!!section.images?.length && <Gallery images={section.images} />}
        </section>
      })}
      <NextProject current={project} />
    </div>
    <ContactBand />
  </Page>
}

import { Page } from '../components/Layout'
import { ProjectCard } from '../components/Projects'
import { publishedProjects } from '../data/projects'

export default function Work() {
  return <Page title="Work — Tal Rozen" description="Selected product design, learning experience design and creative development work by Tal Rozen.">
    <section className="shell interior-heading"><p className="eyebrow">Portfolio</p><h1>Selected Work</h1><p>Digital products shaped through design, learning and code.</p></section>
    <div className="shell project-grid work-grid">{publishedProjects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
  </Page>
}

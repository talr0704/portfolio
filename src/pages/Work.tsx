import { Deliverables } from '../components/Learning'
import { Page } from '../components/Layout'
import { ProjectGallery } from '../components/Projects'

export default function Work() {
  return <Page title="Work — Tal Rozen" description="Selected product design, learning experience design and creative development work by Tal Rozen.">
    <section className="shell interior-heading"><p className="eyebrow">Portfolio</p><h1>Selected Work</h1><p>Digital products shaped through design, learning and code.</p></section>
    <section className="shell work-grid" aria-label="Project gallery"><ProjectGallery /></section>
    <Deliverables />
  </Page>
}

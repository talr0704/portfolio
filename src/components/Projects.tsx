import { Seminar } from './InstructorArt'
import { useRef, useState, type CSSProperties } from 'react'
import { CodeXml, Database, Globe, ListChecks, RotateCcw, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { m } from 'framer-motion'
import { type ImageAsset, type Project, learningFilter, projectFilters, publishedProjects } from '../data/projects'

export const assetUrl = (path: string) => /^(https?:)?\/\//.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, '')

function Image({ asset, eager = false }: { asset: ImageAsset; eager?: boolean }) {
  return <img src={assetUrl(asset.src)} alt={asset.alt} width={asset.width} height={asset.height} style={{ '--asset-width': `${asset.width}px` } as CSSProperties} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

const projectColors = (project: Project) => ({ '--project-accent': project.accent, '--project-ink': project.ink ?? '#22251f' }) as CSSProperties

function ProjectArt({ project, eager, coverOverride }: { project: Project; eager?: boolean; coverOverride?: ImageAsset }) {
  if (coverOverride) return <div className="project-art image-art"><Image asset={coverOverride} eager={eager} /></div>
  if (project.cover && project.coverLayers?.length) {
    return <div className={`cover-composition cover-${project.slug}`} aria-hidden="true">
      {project.coverLayers.map((asset, index) => <div className={`cover-layer cover-layer-${index + 1}`} key={asset.src}><Image asset={asset} eager={eager} /></div>)}
    </div>
  }
  if (project.cover) return <div className="project-art image-art"><Image asset={project.cover} eager={eager} /></div>
  if (project.slug === 'instructor-onboarding') return <div className="project-art image-art instructor-cover"><Seminar /></div>
  const steps = project.slug === 'teen-software-development'
      ? [[CodeXml, 'Python'], [Globe, 'Web'], [Database, 'Data']] as const
      : [[CodeXml, 'Try'], [ListChecks, 'Check'], [RotateCcw, 'Retry']] as const
  return <div className="project-art type-art" aria-hidden="true">
    <div className="lesson-art">{steps.map(([Icon, label]) => <span key={label}><Icon strokeWidth={1.4} />{label}</span>)}</div>
  </div>
}

export function LiveProjectLink({ url, prominent = false, label = 'Explore Live Project' }: { url: string; prominent?: boolean; label?: string }) {
  if (!url.startsWith('https://')) return null
  return <a className={prominent ? 'button button-dark' : 'text-link'} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>{label} <ArrowUpRight size={17} aria-hidden /></a>
}

export function ProjectGallery({ homepage = false }: { homepage?: boolean }) {
  const [params, setParams] = useSearchParams()
  const focus = params.get('focus')
  const filter = focus === 'learning' ? learningFilter : projectFilters.find(label => label === focus) ?? 'All Projects'
  function setFilter(label: string) {
    const next = new URLSearchParams(params)
    if (label === 'All Projects') next.delete('focus')
    else next.set('focus', label === learningFilter ? 'learning' : label)
    setParams(next, { preventScrollReset: true })
  }
  const visible = publishedProjects.filter(project => filter === 'All Projects' || project.disciplines.includes(filter))

  return <>
    <div className="project-filters" role="group" aria-label="Filter projects">
      {(['All Projects', ...projectFilters] as const).map(label =>
        <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
      )}
    </div>
    <p className="screen-reader-text" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
    <div className="project-grid">{visible.map(project => <ProjectCard key={project.id} project={project} coverOverride={homepage ? project.homepageCover : undefined} />)}</div>
  </>
}

export function ProjectCard({ project, coverOverride }: { project: Project; coverOverride?: ImageAsset }) {
  return <article className={project.featured ? "project-card project-featured" : "project-card"} style={projectColors(project)}>
    <Link className="project-visual-link" to={`/work/${project.slug}`} aria-label={`View ${project.title} case study`}><ProjectArt project={project} coverOverride={coverOverride} /><span className="project-arrow"><ArrowUpRight aria-hidden /></span></Link>
    <div className="project-card-copy">
      <div><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p className="project-disciplines">{project.categories.join(' · ')}</p></div>
      <div><p>{project.description}</p><Link className="text-link" to={`/work/${project.slug}`}>View Case Study <ArrowUpRight size={17} aria-hidden /></Link>{project.liveUrl && <LiveProjectLink url={project.liveUrl} label="Live Demo" />}</div>
    </div>
  </article>
}

export function ProjectMetadata({ metadata }: { metadata: Record<string, string> }) {
  return <dl className="project-meta">{Object.entries(metadata).map(([term, value]) => <div key={term}><dt className="eyebrow">{term}</dt><dd>{value}</dd></div>)}</dl>
}

export function ProjectHero({ project }: { project: Project }) {
  return <section className={`shell case-hero case-hero-${project.slug}`} style={projectColors(project)}>
    <Link to="/work" className="text-link back-link">← All work</Link>
    <p className="eyebrow">{project.type}</p>
    <h1>{project.title}</h1>
    <p className="case-subtitle">{project.subtitle ?? project.description}</p>
    {project.slug === "cookie-atelier" && <p>{project.description}</p>}
    {project.liveUrl && <div className="case-live"><LiveProjectLink url={project.liveUrl} prominent />{project.liveNote && <p className="case-live-note">{project.liveNote}</p>}</div>}
    {project.slug === 'teen-software-development' ? <dl className="year-stats">{[
      ['70–80','Students (approx.)'],['10','Instructors'],['5','Software projects'],['1','Academic year'],['12–16','Student ages'],['End-to-end','My ownership'],
    ].map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : <ProjectMetadata metadata={{
      ...(project.role ? { Role: project.role } : {}),
      Disciplines: project.categories.join(' · '),
      ...(project.deliverables ? { Deliverables: project.deliverables } : {}),
      ...(project.state ? { Status: project.state } : {}),
      ...(project.technologies?.length ? { Technologies: project.technologies.join(' · ') } : {}),
      ...project.metadata,
    }} />}
    <m.div className="project-hero-visual" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      {project.heroImages?.length ? <div className="case-hero-images"><ImageGallery images={project.heroImages} eager /></div> : <ProjectArt project={project} eager />}
    </m.div>
  </section>
}

export function ImageGallery({ images, layout = 'showcase', eager = false }: { images: ImageAsset[]; layout?: string; eager?: boolean }) {
  const [active, setActive] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  if (!images.length) return null
  return <>
    <div className={`image-gallery gallery-${layout}`}>
      {images.map((asset, index) => <m.figure key={asset.src} data-shape={asset.width / asset.height >= 1.35 ? 'wide' : 'portrait'}
        initial={eager ? false : { y: 8 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
      ><button type="button" aria-label={`Enlarge ${asset.alt}`} onClick={event => {
        trigger.current = event.currentTarget
        setActive(index)
        dialog.current?.showModal()
      }}><Image asset={asset} eager={eager} /></button>{asset.caption && <figcaption>{asset.caption}</figcaption>}</m.figure>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label="Project image viewer" onClose={() => trigger.current?.focus()} onClick={event => {
      if (event.target === event.currentTarget) event.currentTarget.close()
    }} onKeyDown={event => {
      if (event.key === 'ArrowLeft') setActive(index => (index + images.length - 1) % images.length)
      if (event.key === 'ArrowRight') setActive(index => (index + 1) % images.length)
    }}>
      <div className="lightbox-inner">
        <button className="lightbox-close" type="button" aria-label="Close image viewer" onClick={() => dialog.current?.close()}><X aria-hidden /></button>
        <Image asset={images[active]} eager />
        {images[active].caption && <p className="lightbox-caption">{images[active].caption}</p>}
        {images.length > 1 && <div className="lightbox-controls">
          <button type="button" onClick={() => setActive((active + images.length - 1) % images.length)}>Previous</button>
          <span aria-live="polite">{active + 1} / {images.length}</span>
          <button type="button" onClick={() => setActive((active + 1) % images.length)}>Next</button>
        </div>}
      </div>
    </dialog>
  </>
}

export function ColorPalette({ colors }: { colors: string[] }) {
  return <ul className="palette" aria-label="Project color palette">{colors.map(color => <li key={color}><span aria-hidden style={{ backgroundColor: color }} /><code>{color}</code></li>)}</ul>
}

export function UserFlow({ steps }: { steps: string[] }) {
  return <ol className="user-flow">{steps.map((step, i) => <li key={step}><span>{step}</span>{i < steps.length - 1 && <ArrowRight size={17} aria-hidden />}</li>)}</ol>
}

export function NextProject({ current }: { current: Project }) {
  const next = publishedProjects[(publishedProjects.indexOf(current) + 1) % publishedProjects.length]
  return <Link className="next-project text-link" to={next && next !== current ? `/work/${next.slug}` : '/work'}>{next && next !== current ? `Next project · ${next.title}` : 'Back to all work'} <ArrowUpRight size={19} aria-hidden /></Link>
}

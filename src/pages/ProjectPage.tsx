import PopaStudy from '../components/PopaStudy'
import MindPlay from "./MindPlay"
import Wedding from "./Wedding"
import Coding from '../components/Coding'
import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ContactBand, Page } from '../components/Layout'
import Instructor from '../components/Instructor'
import Curriculum from '../components/Curriculum'
import WeddingMotion from '../components/WeddingMotion'
import CaseMedia from '../components/CaseMedia'
import { ColorPalette, ImageGallery, LiveProjectLink, NextProject, ProjectHero, ProjectMetadata, UserFlow } from '../components/Projects'
import { type CaseSection, type Project, publishedProjects } from '../data/projects'

export function NotFound() {
  return <Page title="Page not found — Tal Rozen" description="The requested page could not be found.">
    <section className="shell interior-heading"><h1>Page not found.</h1><Link className="button button-dark" to="/work">Explore work</Link></section>
  </Page>
}

function CaseStudySection({ section, id }: { section: CaseSection; id?: string }) {
  return <section id={id} tabIndex={id ? -1 : undefined} className={`case-section case-${section.layout ?? 'editorial'}`}>
    <div className="case-section-heading"><h2>{section.title}</h2></div>
    <div className="case-section-copy">
      {section.subtitle && <p className="case-subtitle">{section.subtitle}</p>}
      {section.quote && <p className="case-statement">{section.quote}</p>}
      <p>{section.text}</p>
      {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
      {import.meta.env.DEV && section.placeholder && <p className="media-placeholder">{section.placeholder}</p>}
      {section.link && <div className="case-live"><LiveProjectLink url={section.link.url} label={section.link.label} /></div>}
      {section.items && <ul className="tag-list">{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
    </div>
    {section.flow && <UserFlow steps={section.flow} />}
    {section.colors && <ColorPalette colors={section.colors} />}
    {section.typeSamples && <ul className="type-samples" aria-label="Typeface specimens">
      {section.typeSamples.map(({ family, weight, label, sample }) => <li key={`${family}-${weight}`}>
        <span className="type-sample-label">{family} · {label}</span>
        <p style={{ fontFamily: family, fontWeight: weight }}>{sample}</p>
      </li>)}
    </ul>}
    {!!section.images?.length && <ImageGallery images={section.images} layout={section.imageLayout} />}
    {section.annotations && <ul className="case-annotations" aria-label="Design details">{section.annotations.map(({ title, text }) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul>}
    {!!section.detailImages?.length && <ImageGallery images={section.detailImages} layout="details" />}
    {section.media && <CaseMedia media={section.media} />}
    {section.animation === 'wedding-blink' && <WeddingMotion />}
  </section>
}

function Collection({ collection }: { collection: NonNullable<Project['collection']> }) {
  return <div className="collection">
    {collection.items.map(item => {
      const gallery = [...(item.cover ? [item.cover] : []), ...(item.images ?? []).filter(image => image.src !== item.cover?.src)]
      return <article className="collection-item" key={item.id}>
        {'category' in item && <p className="eyebrow">{item.category}</p>}
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <ImageGallery images={gallery} layout={gallery.length > 1 ? 'comparison' : 'showcase'} />
        {'objective' in item && <ProjectMetadata metadata={{
          'Learning objective': item.objective, Audience: item.audience, Language: item.language,
          Difficulty: item.difficulty, Concepts: item.concepts.join(' · '),
          ...(item.technologies?.length ? { Technologies: item.technologies.join(' · ') } : {}),
        }} />}
        {'context' in item && <ProjectMetadata metadata={{ Context: item.context, Contribution: item.contribution }} />}
        {'embed' in item && item.embed && <CaseMedia media={item.embed} />}
        {item.liveUrl && <LiveProjectLink url={item.liveUrl} label={collection.kind === 'exercises' ? 'Open Interactive Exercise' : 'Explore Live Project'} />}
        {item.sections?.length ? <details><summary>Read more about {item.title}</summary>{item.sections.map(section => <CaseStudySection key={section.title} section={section} />)}</details> : null}
      </article>
    })}
  </div>
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = publishedProjects.find(item => item.slug === slug)
  if (!project) return <NotFound />

  const sections = project.sections ?? []
  const chapters = sections.flatMap(section => section.chapter ? [section.chapter] : [])
  return <Page title={`${project.title} — Tal Rozen`} description={project.description}>
    {project.slug === 'popas-world' ? <PopaStudy project={project} /> : project.slug === 'mindplay-code' ? <><MindPlay/><div className="shell case-end"><NextProject current={project}/></div></> : project.slug === 'wedding-experience' ? <><Wedding/><div className="shell case-end"><NextProject current={project}/></div></> : project.slug === 'interactive-coding-exercises' ? <Coding/> : project.slug === 'instructor-onboarding' ? <Instructor project={project}/> : <>
    <ProjectHero project={project} />
    <div className={`shell case-body case-body-${project.slug}`} style={{ '--project-accent': project.accent } as CSSProperties}>
      {project.overview && <CaseStudySection section={{ title: 'Overview', text: project.overview }} />}
      {project.slug === 'teen-software-development' && <Curriculum />}
      {chapters.length > 0 && <nav className="case-index" aria-label="Case study sections">
        <span className="eyebrow">In this case study</span>
        <ul>{chapters.map(chapter => <li key={chapter.id}><a href={`#${chapter.id}`}>{chapter.label}</a></li>)}</ul>
      </nav>}
      {sections.map(section => <CaseStudySection key={section.title} section={section} id={section.chapter?.id} />)}
      {project.gallery?.length ? <section className="case-extra-gallery"><h2>More from the project</h2><ImageGallery images={project.gallery} layout="comparison" /></section> : null}
      {project.collection && <Collection collection={project.collection} />}
      <div className="case-end">
        {project.liveUrl && <LiveProjectLink url={project.liveUrl} label={project.slug === "cookie-atelier" ? "View project" : undefined} prominent />}
        <NextProject current={project} />
      </div>
    </div>
    </>}
    <ContactBand />
  </Page>
}

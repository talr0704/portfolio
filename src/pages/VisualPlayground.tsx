import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Page, SectionHeading } from '../components/Layout'
import { assetUrl, ImageGallery, LiveProjectLink } from '../components/Projects'
import { visualCategories, visualCollections, visualHighlights, visualIntroduction, visualProjectTypes } from '../data/visualPlayground'

const allWork = 'All Work'
const categories = [allWork, ...visualCategories] as const
const contexts = ['All Project Types', ...visualProjectTypes] as const

export function VisualPlaygroundPreview() {
  return <section className="visual-preview section-space"><div className="shell">
    <div className="heading-row">
      <SectionHeading label="Illustration & visual communication">Visual Playground</SectionHeading>
      <Link className="text-link" to="/visual-playground">Explore the gallery <ArrowUpRight size={17} aria-hidden /></Link>
    </div>
    <div className="visual-preview-grid">
      {visualHighlights.map(item => <Link key={item.collectionId} to={`/visual-playground#${item.collectionId}`}>
        <div className="visual-preview-image" style={{ background: item.accent }}>
          <img src={assetUrl(item.image.src)} alt="" width={item.image.width} height={item.image.height} loading="lazy" decoding="async" />
        </div>
        <span>{item.title}<ArrowUpRight size={17} aria-hidden /></span>
      </Link>)}
    </div>
  </div></section>
}

export default function VisualPlayground() {
  const [category, setCategory] = useState<(typeof categories)[number]>(allWork)
  const [context, setContext] = useState<(typeof contexts)[number]>('All Project Types')
  const collections = visualCollections
    .filter(collection => context === 'All Project Types' || collection.projectType === context)
    .map(collection => {
      const cover = collection.cover && (category === allWork || collection.cover.categories.includes(category)) ? collection.cover : undefined
      const series = collection.series.map(group => ({
        ...group,
        works: group.works.filter(work => category === allWork || work.categories.includes(category)),
      })).filter(group => group.works.length > 0)
      return { ...collection, cover, series }
    })
    .filter(collection => collection.cover || collection.series.length > 0)


  return <Page title="Visual Playground — Tal Rozen" description={visualIntroduction}>
    <section className="visual-hero shell">
      <div>
        <p className="eyebrow">Illustration & visual communication</p>
        <h1>Visual<br />Playground</h1>
        <p className="visual-intro">{visualIntroduction}</p>
        <a href="#visual-work" className="text-link">View the collection <ArrowDownRight size={18} aria-hidden /></a>
      </div>
      <figure className="visual-hero-art">
        <img src={assetUrl(visualHighlights[0].image.src)} width={581} height={405} alt={visualHighlights[0].image.alt} fetchPriority="high" />
        <figcaption>MindPlay mascot illustration</figcaption>
      </figure>
    </section>
    <section className="shell visual-work" id="visual-work" aria-label="Visual work gallery">
      <div className="visual-filter-bar">
        <div className="project-filters" role="group" aria-label="Filter visual work">
          {categories.map(label => <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>)}
        </div>
        <label className="visual-context-filter">Project context
          <select value={context} onChange={event => {
            const selected = contexts.find(item => item === event.target.value)
            if (selected) setContext(selected)
          }}>
            {contexts.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <p className="screen-reader-text" role="status">{collections.length} {collections.length === 1 ? 'collection' : 'collections'}</p>
      {collections.map(collection => <article key={collection.id} id={collection.id} className={`visual-collection visual-${collection.id} visual-layout-${collection.layout ?? 'editorial'}`} style={{ '--visual-accent': collection.accent } as CSSProperties}>
        <header className="visual-collection-header">
          <div><p className="eyebrow">{collection.projectType}{collection.client && ` · ${collection.client}`}</p><h2>{collection.title}</h2></div>
          <div><p>{collection.description}</p><p className="visual-context">{collection.context}</p>
            <p className="visual-contribution">{collection.contribution}</p>
            {collection.tools?.length ? <p className="visual-context">{collection.tools.join(' · ')}</p> : null}
            {collection.liveUrl && <LiveProjectLink url={collection.liveUrl} label="Open project website" />}
            {collection.relatedProject && <Link className="text-link" to={`/work/${collection.relatedProject}`}>View case study <ArrowUpRight size={15} aria-hidden /></Link>}
          </div>
        </header>
        {collection.cover && <ImageGallery key={category} images={[collection.cover]} layout="visual-featured" />}
        {collection.series.map(series => <section className="visual-series" key={series.title ?? collection.id} aria-label={series.title ?? collection.title}>
          {series.title && <h3>{series.title}</h3>}
          <ImageGallery key={category} images={series.works} layout="visual" />
        </section>)}
      </article>)}
      {collections.length === 0 && <p className="visual-empty">No works match these filters.</p>}
    </section>
  </Page>
}

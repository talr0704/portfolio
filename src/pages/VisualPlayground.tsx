import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CaseMedia from '../components/CaseMedia'
import WeddingMotion from '../components/WeddingMotion'
import { popaRoomMotion } from '../data/brandStudies'
import { Page, SectionHeading } from '../components/Layout'
import { assetUrl, ImageGallery, LiveProjectLink } from '../components/Projects'
import { featuredVisualCollections, printMarketingHighlights, visualCategories, visualCollections, visualHighlights, visualIntroduction, visualProjectTypes } from '../data/visualPlayground'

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
  const { hash } = useLocation()
  const navigate = useNavigate()
  const openId = hash.slice(1)
  const [showAll, setShowAll] = useState(false)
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


  const filtered = category !== allWork || context !== 'All Project Types'
  const visible = showAll || filtered
    ? collections
    : collections.filter(collection => featuredVisualCollections.includes(collection.id) || collection.id === openId)

  return <Page title="Visual Playground — Tal Rozen" description={visualIntroduction}>
    <section className="visual-hero shell">
      <div>
        <p className="eyebrow">Illustration & visual communication</p>
        <h1>Visual<br />Playground</h1>
        <p className="visual-intro">{visualIntroduction}</p>
        <div className="visual-hero-links">
          <a href="#visual-work" className="text-link">View the collections <ArrowDownRight size={18} aria-hidden /></a>
          <a href="#motion-design" className="text-link">Motion studies <ArrowDownRight size={18} aria-hidden /></a>
        </div>
      </div>
      <figure className="visual-hero-art">
        <img src={assetUrl(visualHighlights[0].image.src)} width={581} height={405} alt={visualHighlights[0].image.alt} fetchPriority="high" />
        <figcaption>MindPlay mascot illustration</figcaption>
      </figure>
    </section>
    <section className="shell visual-print-feature" aria-labelledby="print-feature-title">
      <h2 id="print-feature-title">Selected Print & Marketing Design</h2>
      <ImageGallery images={printMarketingHighlights} layout="comparison" />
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
      <p className="screen-reader-text" role="status">{visible.length} {visible.length === 1 ? 'collection' : 'collections'}</p>
      <div className="collection-previews" id="collection-previews">
        {visible.map(collection => {
          const open = collection.id === openId
          const preview = collection.cover ?? collection.series[0].works[0]
          const panelId = `${collection.id}-works`
          return <article key={collection.id} id={collection.id} className={`collection-preview${open ? ' is-open' : ''}`} style={{ '--visual-accent': collection.accent } as CSSProperties}>
            <header className="collection-preview-header">
              {!open && <div className="collection-preview-image">
                <img src={assetUrl(preview.src)} width={preview.width} height={preview.height} alt="" loading="lazy" decoding="async" />
              </div>}
              <div className="collection-preview-copy">
                <p className="eyebrow">{collection.projectType}{collection.client && ` · ${collection.client}`}</p>
                <h2>{collection.title}</h2>
                <button type="button" className="text-link" aria-expanded={open} aria-controls={panelId} onClick={() => void navigate({ hash: open ? '' : `#${collection.id}` }, { replace: true })}>
                  {open ? 'Close collection' : 'Open collection'} <ChevronDown size={17} aria-hidden />
                </button>
              </div>
            </header>
            <div id={panelId} hidden={!open}>
              {open && <div className={`visual-collection visual-${collection.id} visual-layout-${collection.layout ?? 'editorial'}`}>
                <div className="collection-description">
                  <p>{collection.description}</p>
                  <div><p className="visual-context">{collection.context}</p>
                    <p className="visual-contribution">{collection.contribution}</p>
                    {collection.tools?.length ? <p className="visual-context">{collection.tools.join(' · ')}</p> : null}
                    {collection.liveUrl && <LiveProjectLink url={collection.liveUrl} label="Open project website" />}
                    {collection.relatedProject && <Link className="text-link" to={`/work/${collection.relatedProject}`}>View case study <ArrowUpRight size={15} aria-hidden /></Link>}
                  </div>
                </div>
                {collection.cover && <ImageGallery key={category} images={[collection.cover]} layout="visual-featured" />}
                {collection.series.map(series => <section className="visual-series" key={series.title ?? collection.id} aria-label={series.title ?? collection.title}>
                  {series.title && <h3>{series.title}</h3>}
                  <ImageGallery key={category} images={series.works} layout={series.layout ?? 'visual'} />
                </section>)}
              </div>}
            </div>
          </article>
        })}
      </div>
      {!filtered && featuredVisualCollections.length < collections.length && <button type="button" className="button visual-show-all" aria-controls="collection-previews" aria-expanded={showAll} onClick={() => setShowAll(value => !value)}>{showAll ? 'Show featured collections' : `Browse all ${collections.length} collections`} <ChevronDown size={16} aria-hidden /></button>}
      {collections.length === 0 && <p className="visual-empty">No works match these filters.</p>}
    </section>
    <section className="shell motion-design" id="motion-design" aria-labelledby="motion-design-title">
      <SectionHeading label="Character motion & interaction"><span id="motion-design-title">Motion Design & Animation</span></SectionHeading>
      <div className="motion-studies">
        <article><h3>Popa’s World</h3><p>Movement from the playable browser prototype, captured in the illustrated room.</p><CaseMedia media={popaRoomMotion} /><Link className="text-link" to="/work/popas-world">See the game’s animation workflow <ArrowUpRight size={15} aria-hidden /></Link></article>
        <article><h3>Wedding RSVP</h3><p>The gouache couple uses layered eye illustrations to create a brief blink.</p><WeddingMotion /><Link className="text-link" to="/work/wedding-experience">See the invitation design <ArrowUpRight size={15} aria-hidden /></Link></article>
      </div>
      <div className="motion-related">
        <Link className="text-link" to="/work/mindplay-code#identity-and-motion">MindPlay mascot motion studies <ArrowUpRight size={15} aria-hidden /></Link>
        <Link className="text-link" to="/">Interactive 3D tart experiment <ArrowUpRight size={15} aria-hidden /></Link>
      </div>
    </section>
  </Page>
}

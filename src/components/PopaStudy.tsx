import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl, LiveProjectLink, NextProject } from './Projects'
import type { Project } from '../data/projects'
import CaseMedia from './CaseMedia'
import { popaRoomMotion } from '../data/brandStudies'
import './popa.css'

const root = assetUrl('assets/projects/popas-world/')
function Demo({ name }: { name: 'popa' | 'tour' }) {
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    function resize({ source, data }: MessageEvent) {
      const el = frame.current
      if (el && el.contentWindow === source && data?.type === 'popa-height' && data.height > 100 && data.height < 1600)
        el.style.height = Number(data.height) + 'px'
    }
    window.addEventListener('message', resize)
    return () => window.removeEventListener('message', resize)
  }, [])
  return <iframe ref={frame} title={name === 'tour' ? 'Interactive scene gallery' : 'Animate Popa'}
    src={root + name + '.html'} loading="lazy" sandbox="allow-scripts" height={name === 'tour' ? 820 : 550} />
}

function screen(name: string, alt: string) {
  return <img src={root + 'screens/' + name + '.png'} alt={alt} width="1440" height="900" loading={name === 'tailor' ? 'eager' : 'lazy'} />
}

function Chapter({ title, copy, children, id }: { title: string; copy: ReactNode; children?: ReactNode; id?: string }) {
  return <section className="case-section" id={id}>
    <div className="case-section-heading"><h2>{title}</h2></div>
    <div className="case-section-copy">{copy}</div>
    {children}
  </section>
}

export default function PopaStudy({ project }: { project: Project }) {
  return <div className="shell popa-study">
    <section className="case-hero">
      <Link to="/work" className="text-link back-link">← All work</Link>
      <p className="eyebrow">{project.type}</p>
      <h1>{project.title}</h1>
      <p className="case-subtitle">An illustrated world brought to life through interaction, animation and creative development.</p>
      <ul className="tag-list">{['Game Design','Interactive Design','Character Animation','UI/UX','Creative Development','Illustration'].map(tag => <li key={tag}>{tag}</li>)}</ul>
      {screen('tailor','Popa among sewing patterns, fabrics and tools in the tailor shop')}
    </section>
    <Chapter title="The concept" copy={<>
      <p className="case-statement">How do you turn an illustration into a place you can play in?</p>
      <p>I wanted Popa’s World to feel like a place a player could settle into. In this browser game, each room invites a different kind of play. A wardrobe opens up a collection of outfits. A patch of soil is where the next strawberry plant begins.</p>
    </>} />
    <Chapter title="Meet the characters" id="visual-style-guide" copy={<>
      <p>Popa, Lola and Momo share a storybook palette of soft pastels and warm brown outlines. Each has a distinct silhouette, expressions and way of moving.</p>
      <p>Try Wave, Happy, Curious, Walk and Rest. Watch how Popa’s eyes and mouth change in time with the body.</p>
    </>}>
      <div className="popa-pair">{screen('characters','The character selection screen with Popa, Lola and Momo')}<Demo name="popa" /></div>
    </Chapter>
    <Chapter title="Player journey" copy={<p>After the opening film, you choose a companion. Lola guides you around the city map to pick a home. Once you’ve chosen a career, you can settle in and rearrange the furniture.</p>}>
      <div className="popa-steps">{[
        ['characters','Choose a character'],['city','Pick a home on the city map'],
        ['careers','Choose a career'],['home','Step inside your home'],
      ].map(([name,label],i) => <figure key={name}>{screen(name,label)}<figcaption><span>0{i+1}</span>{label}</figcaption></figure>)}</div>
    </Chapter>
    <Chapter title="Explore the world" copy={<>
      <p>At home, you see the whole room so you can move furniture around Popa. In the bakery, the view shifts to the counter. At the salon, tools frame the face so you can see each change as you work.</p>
      <p>Swipe the illustration or choose a scene to explore nine screens, including the animation studio.</p>
    </>}><Demo name="tour" /></Chapter>
    <Chapter title="Behind the scenes" copy={<>
      <p>I built the character rig from separate layers. Keeping the eyes, mouth and outfits aligned lets me change an expression or swap clothes without redrawing the pose.</p>
      <p>In the scene editor, I can hold a frame, adjust a pose against the furniture and preview the sequence. I export positions and timing as JSON, separate from the artwork.</p>
    </>}>
      {screen('popa-studio','Popa Studio with character preview and animation controls')}
      <div className="popa-pair"><CaseMedia media={popaRoomMotion} />
        <div><h3>Giving objects a role</h3><p>In the garden, you drag the watering can over the soil and collect ripe berries in a basket. In the tailoring shop, fabrics and patterns set the stage for sewing clothes.</p>
        <ul className="tag-list">{['HTML5','CSS','JavaScript','Canvas','DOM','Web Animations','JSON','Local Storage'].map(tag => <li key={tag}>{tag}</li>)}</ul></div>
      </div>
    </Chapter>
    <section className="popa-start">
      <p className="eyebrow">Play the game</p><h2>Who will you choose?</h2>
      <LiveProjectLink prominent label="Enter Popa’s World" url="https://talr0704.github.io/pupa-s-world/game.html?newPlayer=1" />
    </section>
    <div className="case-end"><NextProject current={project} /></div>
  </div>
}

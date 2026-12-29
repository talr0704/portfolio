import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl, LiveProjectLink, NextProject } from './Projects'
import type { Project } from '../data/projects'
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
    src={root + name + '.html'} loading="lazy" sandbox="allow-scripts" height={name === 'tour' ? 460 : 550} />
}

const game = 'https://talr0704.github.io/pupa-s-world/game.html?newPlayer=1'
const activities = [
  { title: 'Change an outfit', text: 'Open the wardrobe and choose the cloud pajamas to dress Popa on the spot.',
    frames: [['room', 'Find the wardrobe beneath the window.'], ['closet', 'Choose the purple cloud pajamas.'], ['changed', 'Popa wears the new outfit back in the room.']] },
  { title: 'Pick a strawberry', text: 'Drag a ripe berry into the basket to add it to your harvest.',
    frames: [['berry', 'A ripe berry hangs beside the leaves.'], ['drag', 'Drag the berry toward the purple basket.'], ['basket', 'The berry lands in the basket.']] },
  { title: 'Wash and rinse', text: 'Work shampoo through the wet hair, then rinse each section to clear the bubbles.',
    frames: [['wet', 'Wet the hair with the shower head.'], ['foam', 'Shampoo leaves bubbles across the hair.'], ['clean', 'Rinse the bubbles away to finish the wash.']] },
]

function Gameplay() {
  const [choice, choose] = useState(0)
  const [step, select] = useState(0)
  const [playing, play] = useState(false)
  const stage = useRef<HTMLElement>(null)
  const { frames } = activities[choice]
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        if (!reduced.matches) play(true)
      }
    }, { threshold: .55 })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!playing) return
    if (step === frames.length - 1) { play(false); return }
    const timer = window.setTimeout(() => select(step + 1), 1900)
    return () => clearTimeout(timer)
  }, [playing, step, frames])

  return <section id="gameplay" tabIndex={-1} className="pw-row pw-play">
    <div>
      <p className="eyebrow">01　/　Gameplay</p>
      <h2>A day with Popa</h2>
      <div className="pw-options">{activities.map(({title,text},i) =>
        <button key={title} aria-pressed={i === choice} onClick={() => {
          choose(i); select(0); play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        }}><img src={root + ['dress','strawberry','hairdryer'][i] + '.png'} alt="" /><strong>{title}</strong><span>{text}</span></button>
      )}</div>
    </div>
    <figure ref={stage}>
      <p className="pw-summary">{activities[choice].text}</p>
      <div className="pw-stage">{frames.map(([name,caption],i) =>
        <img key={name} src={root + name + '.webp'} alt={caption} aria-hidden={i !== step} width="1280" height="800" />)}</div>
      <figcaption aria-live="polite">{frames[step][1]}</figcaption>
      <div className="pw-controls">
        <button onClick={() => { if (step === frames.length - 1) select(0); play(!playing) }}>
          {playing ? 'Pause' : step === frames.length - 1 ? 'Replay' : 'Play steps'}
        </button>
        {['Start','Action','Result'].map((name,i) => <button key={name} aria-pressed={step === i}
          onClick={() => { play(false); select(i) }}>{name}</button>)}
      </div>
    </figure>
  </section>
}

export default function PopaStudy({ project }: { project: Project }) {
  return <div className="shell popa-study">
    <Link to="/work" className="text-link">← All work</Link>
    <section className="pw-row pw-intro">
      <div>
        <p className="eyebrow">Independent browser game</p>
        <h1>Popa’s <em>World</em></h1>
        <p className="pw-lead">Choose a character, make a home in a cozy town and spend the day picking strawberries, trying on outfits or styling hair.</p>
        <p><strong>My role</strong> · I illustrated the characters and spaces, designed the interactions and built the game and its animation tools.</p>
        <div className="pw-links"><LiveProjectLink url={game} label="Play the game" prominent />
          <a className="text-link" href="#gameplay">See gameplay ↓</a></div>
      </div>
      <figure><img src={root + 'map.webp'} alt="Illustrated town with a river, windmill and coastal houses" width="2048" height="1152" />
        <img className="pw-mascot" src={root + "character.png"} alt="" /><figcaption>The town map is where you choose your first home.</figcaption></figure>
    </section>
    <Gameplay />
    <section className="pw-world">
      <p className="eyebrow">02　/　Explore the world</p>
      <h2>From home to town</h2>
      <p>Start as Popa, Lola or Momo. Pick a home on the map and choose a career. Then head out from your room to explore.</p>

      <Demo name="tour" /><p className="pw-hint">Select a place or swipe the illustration to explore.</p>
    </section>
    <section className="pw-process">
      <p className="eyebrow">03　/　Behind the scenes</p>
      <h2>Design &amp; development</h2>
      <article className="pw-row">
        <div><h3>Objects as controls</h3>
          <p>In a room full of illustrations, which objects can you use? I placed the salon tools around the face, leaving the hair in view. Bubbles disappear where you rinse, so you can see which sections still need attention.</p>
        </div>
        <figure><img src={root + 'foam.webp'} loading="lazy" alt="Shampoo bubbles on the character’s hair with wash tools on the right" />
          <figcaption>Foam shows progress directly on the hair.</figcaption></figure>
      </article>
      <article className="pw-row" id="visual-style-guide">
        <div><h3>An expressive character</h3>
          <p>Redrawing every outfit for every pose would make small changes expensive. I rigged Popa in layers so the clothes follow the body while the eyes and mouth change independently.</p>
          <p>Compare Wave with Curious. Watch the eyes as the head and paws move.</p></div>
        <figure><Demo name="popa" /><figcaption>Interactive character rig · Choose a motion to see the layers move together.</figcaption></figure>
      </article>
      <article className="pw-row">
        <div><h3>Timing a movement</h3>
          <p>A pose that looks right on its own can miss the furniture in a room. I built tools to preview Popa in isolation, then adjust position and timing in the scene. Saving the sequence as JSON lets me revise the motion without editing the drawings.</p>
        </div>
        <figure><img src={root + 'screens/popa-studio.png'} loading="lazy" alt="Popa standing alone in the animation studio beside the editing controls" />
          <figcaption>Popa Studio · A separate workspace for checking poses.</figcaption></figure>
      </article>
      <h3>Tools &amp; technologies</h3>
      <p>HTML5, CSS and JavaScript power the interface. I used the DOM, Canvas and Web Animations for scenes and motion, JSON for animation data and local storage for saved progress.</p>
    </section>
    <section className="pw-end">
      <img src={root + 'character.png'} alt="" width="96" />
      <div><h2>Meet Popa in town</h2><p>Start a new game in your browser.</p></div>
      <LiveProjectLink prominent label="Play the game" url={game} />
    </section>
    <div className="case-end"><NextProject current={project} /></div>
  </div>
}

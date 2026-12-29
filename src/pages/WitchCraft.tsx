import RecipeHints from './RecipeHints'
import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Play,
  X,
  Sparkles,
} from 'lucide-react'
import { assetUrl, LiveProjectLink } from '../components/Projects'
import { game, scenes } from '../data/witchCraft'
import { cookieSketches } from '../data/brandStudies'
import { projectImages } from '../data/projectImages'
import type { Project, ImageAsset } from '../data/projects'
import '../styles/witchcraft.css'

const steps = [
  ['Discover', 'Walk to the order book in the bakery.', game.bakery],
  [
    'Accept an order',
    'Read a witch’s letter for clues to her taste.',
    game.order,
  ],
  ['Build', 'Place the walls and towers where the glow appears.', game.walls],
  [
    'Decorate',
    'Choose windows and finish the roof with sweets.',
    game.roofDetail,
  ],
  ['Deliver', 'Bring the house back for a verdict and coins.', game.feedback],
] as const

const themes = [
  { title: 'Reading the model', items: [game.target, game.top, game.note] },
  {
    title: 'Ingredients to recipes',
    items: [scenes.market, game.price, game.mixing],
  },
  {
    title: 'From pencil to sugar',
    items: [projectImages.witch_game[7], scenes.grandma, scenes.frost],
  },
]
const portraitItems = [
  cookieSketches.characters,
  cookieSketches.costume,
  scenes.orders,
  scenes.intro,
]
const journey = [
  [
    game.order,
    'Read the brief',
    'The Frost Witch wants a crunch like breaking glass. Her letter points to transparent candy and sharp mint.',
  ],
  [
    game.windows,
    'Choose a window',
    'The order sets the palace silhouette and icy palette. The player builds the shell, then chooses an arch and a faceted crystal window.',
  ],
  [
    game.roofDetail,
    'Break up the blue',
    'A checkerboard biscuit stands out against the pale roof. A spiral candy tree adds a spot of colour beside the steps.',
  ],
  [
    game.feedback,
    'Hear what worked',
    'The witch loved the spiral tree but wished for a gingerbread window instead of crystal. Her reply makes a specific suggestion for the next build.',
  ],
] as const

const moments = [
  'Read the Frost Witch’s letter',
  'Raise towers on the blue walls',
  'Fit windows to the glowing targets',
  'Finish the roof with sweets',
  'Return to the bakery for feedback',
]

const witches = [
  'Grandmother Witch',
  'Frost Witch',
  'Botanical Witch',
  'Carnival Witch',
]
const portraitUrl = (id: string) =>
  assetUrl('atelier/portraits/' + id + '.webp')

function CookieBreak() {
  const [playing, setPlaying] = useState(false)
  const [take, replay] = useState(0)
  const host = useRef<HTMLElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false)
    })
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <section className="wc-break wc-dark" id="gingerbread" ref={host}>
      <div className="shell wc-block">
        <div>
          <p className="eyebrow">Interlude / The loading screen</p>
          <h2>Catch the gingerbread man</h2>
          <p>
            While the bakery loads, a gingerbread man walks beneath its swinging
            sign. Tap him and a bite disappears. Crumbs scatter, his smile turns
            to surprise and his walk becomes a hop.
          </p>
          <p>
            The scene gives players a small discovery before their first order.
            Here it stays open so you can try it at your own pace.
          </p>
          <div className="wc-actions">
            <button
              className="button"
              onClick={() => {
                replay((n) => n + 1)
                setPlaying(true)
              }}
            >
              <Play size={16} />
              {playing ? 'Replay' : 'Try the loading screen'}
            </button>
            {playing && (
              <button className="wc-stop" onClick={() => setPlaying(false)}>
                Stop
              </button>
            )}
          </div>
        </div>
        <figure>
          {playing ? (
            <iframe
              key={take}
              title="Interactive gingerbread loading screen"
              src={assetUrl('atelier/loading/index.html')}
            />
          ) : (
            <button
              className="wc-poster"
              aria-label="Play the original loading animation"
              onClick={() => setPlaying(true)}
            >
              <img
                alt=""
                loading="lazy"
                src={assetUrl('atelier/loading/0.webp')}
              />
              <span className="wc-biscuit">
                <img alt="" src={assetUrl('atelier/loading/1.webp')} />
                <img alt="" src={assetUrl('atelier/loading/7.webp')} />
              </span>
              <Play fill="currentColor" size={48} />
            </button>
          )}
          <figcaption>
            Tap the cookie or focus the animation and press Space.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
function Hero({
  project,
  pick,
  picture,
}: {
  project: Project
  pick: (id: string) => void
  picture: (item: ImageAsset) => React.ReactNode
}) {
  const movie = useRef<HTMLVideoElement>(null)
  const [failed, fail] = useState(false)
  const [moment, mark] = useState(0)
  const [running, run] = useState(false)
  useEffect(() => {
    const el = movie.current
    if (!el) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const stop = () => el.pause()
    media.addEventListener('change', stop)
    let started = false
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
      else if (!started && !media.matches) {
        started = true
        void el.play().catch(() => {})
      }
    })
    obs.observe(el)
    return () => {
      obs.disconnect()
      media.removeEventListener('change', stop)
    }
  }, [])
  function watch() {
    if (failed) {
      document.getElementById('frost-journey')?.focus()
      return
    }
    const el = movie.current!
    el.currentTime = 0
    void el.play().catch(() => fail(true))
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'center' })
  }
  return (
    <>
      <header className="wc-dark" id="gameplay">
        <div className="shell">
          <nav className="wc-nav" aria-label="WitchCraft">
            <Link to="/work">
              <ArrowLeft size={15} /> All work
            </Link>
            <div>
              <a href="#watch">Gameplay</a>
              <a href="#gingerbread">Loading screen</a>
              <a href="#process">Process</a>
              <a href="#houses">3D houses</a>
              <a href="#atelier-demo">Try the demo ↓</a>
            </div>
          </nav>
          <div className="wc-hero">
            <div>
              <p className="eyebrow">
                <Sparkles size={16} aria-hidden />
                Game design · Creative development
              </p>
              <h1>
                WitchCraft <span>Cookie Atelier</span>
              </h1>
              <p>
                Read a witch’s clues, build her candy house in 3D and decorate
                it to suit her taste. Deliver it to find out which details she
                loved.
              </p>
              <div className="wc-actions">
                <button className="button" onClick={watch}>
                  <Play size={16} fill="currentColor" />
                  {failed ? 'See the order in pictures' : 'Watch gameplay'}
                </button>
                <LiveProjectLink
                  url={project.liveUrl!}
                  label="Play the game"
                  prominent
                />
              </div>
            </div>
            <div className="wc-deck">
              <div className="wc-orbit" aria-hidden="true">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
              </div>
              {[3, 1, 0].map((i) => (
                <a
                  href="#houses"
                  key={i}
                  onClick={() => pick(houses[i][0])}
                  aria-label={'Explore the ' + witches[i] + '’s house in 3D'}
                >
                  <img
                    width="427"
                    height="640"
                    src={portraitUrl(houses[i][0])}
                    alt=""
                  />
                </a>
              ))}
              <span className="wc-deck-label">
                Choose a witch to explore her house
              </span>
            </div>
          </div>
          <dl className="wc-facts">
            {[
              ['My role', 'Game & UX designer, front-end developer'],
              [
                'My contribution',
                'Concept, interfaces, systems integration and mobile QA',
              ],
              ['Platform', 'Web browser'],
              ['Tools', project.technologies?.join(' · ')],
              ['Project type', 'Personal 3D game'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>{' '}
      <section className="shell wc-block wc-playback" id="watch">
        <p className="eyebrow">01 / Gameplay</p>
        <h2>One order, five steps</h2>
        <div className="wc-screening">
          {' '}
          <figure>
            <div className="wc-frame">
              {failed ? (
                <Shot item={game.windows} eager />
              ) : (
                <video
                  ref={movie}
                  aria-label="Frost Witch gameplay, silent. The complete sequence is described below."
                  muted
                  playsInline
                  loop
                  controls
                  onPlaying={() => run(true)}
                  onPause={() => run(false)}
                  onError={() => fail(true)}
                  poster={assetUrl(game.finished.src)}
                  preload="none"
                  onTimeUpdate={(e) =>
                    mark(
                      [2.34, 7.34, 14.34, 17.34].filter(
                        (t) => e.currentTarget.currentTime >= t,
                      ).length,
                    )
                  }
                  src={assetUrl('atelier/frost-order.mp4')}
                />
              )}
            </div>
            <figcaption>
              {failed ? (
                'Preview unavailable · See the illustrated journey below.'
              ) : (
                <>
                  <span>{running ? 'Playing' : 'Gameplay'} · 20s</span>
                  {moments[moment]}
                </>
              )}
            </figcaption>
          </figure>
          <ol className="wc-strip">
            {steps.map(([title, text, item], i) => (
              <li key={title}>
                {picture(item)}
                <h3>
                  <small>0{i + 1}</small> {title}
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
const demo = assetUrl('atelier/demo.html')

function Shot({ item, eager = false }: { item: ImageAsset; eager?: boolean }) {
  return (
    <img
      className="wc-shot"
      src={assetUrl(item.src)}
      alt={item.alt}
      width={item.width}
      height={item.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

const modelNotes = [
  'Golden biscuit tiles overlap in rows on a low, pitched gingerbread roof.',
  'A split staircase leads the eye from the broad sugar base to narrow spires.',
  'Dark ribs trace the greenhouse roof and leave the plants visible through amber panes.',
  'Red and white stripes converge at the peak of the tent, echoing a twisted sweet.',
]
const houses = [
  ['grandma', 'Gingerbread cottage'],
  ['frost', 'Ice palace'],
  ['botanical', 'Sugar greenhouse'],
  ['carnival', 'Circus tent'],
]

function HouseViewer({
  house,
  select,
}: {
  house: string
  select: React.Dispatch<React.SetStateAction<string>>
}) {
  const [status, setStatus] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const action = useRef<((name: string) => void) | null>(null)
  const host = useRef<HTMLDivElement>(null)
  const index = houses.findIndex(([id]) => id === house)
  const name = houses.find(([id]) => id === house)?.[1]
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          select((current) => current || 'grandma')
          observer.disconnect()
        }
      },
      { rootMargin: '240px' },
    )
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!house) return
    const controller = new AbortController()
    const { signal } = controller
    const target = canvas.current!
    setStatus('Loading ' + name + '…')
    import('./houseViewer.js')
      .then(({ loadHouse }) =>
        loadHouse(target, assetUrl('atelier/' + house + '.glb.bin'), signal),
      )
      .then((handler) => {
        if (!signal.aborted) {
          action.current = handler
          setStatus('')
        }
      })
      .catch(() => {
        if (!signal.aborted)
          setStatus('3D unavailable. Showing a still of the selected model.')
      })
    return () => {
      controller.abort()
      action.current = null
    }
  }, [house, name])
  return (
    <div className="wc-model" ref={host}>
      <div className="wc-options" role="group" aria-label="Choose a 3D house">
        {houses.map(([id, label], i) => (
          <button
            key={id}
            aria-pressed={id === house}
            onClick={() => select(id)}
          >
            <img
              loading="lazy"
              src={portraitUrl(id)}
              alt=""
              width="52"
              height="52"
            />
            <span>
              <small>{witches[i]}</small>
              {label}
            </span>
          </button>
        ))}
      </div>
      <p aria-live="polite">
        <strong>{modelNotes[index]}</strong>
      </p>
      <div className="wc-stage">
        <canvas
          key={house}
          ref={canvas}
          aria-label={'3D model of the ' + name}
        />
        {status.startsWith('3D') && (
          <img
            className="wc-still"
            src={assetUrl('atelier/model' + index + '.webp')}
            alt={name}
          />
        )}
        <span role="status">{status}</span>
      </div>
      <div className="wc-options" role="group" aria-label="Camera controls">
        {['Turn left', 'Turn right', 'Zoom in', 'Zoom out', 'Reset'].map(
          (label) => (
            <button
              key={label}
              disabled={!!status || !house}
              onClick={() => action.current?.(label)}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <p>
        Drag to rotate. Pinch or use the buttons to zoom. Use Reset to restore
        the original view.
      </p>
    </div>
  )
}

function Playground() {
  const [error, setError] = useState(false)
  const [playing, set] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  const [loaded, ready] = useState(false)
  function visit(index: 0 | 1) {
    const demoWindow = frame.current?.contentWindow as
      (Window & { swap: (scene: number) => void }) | null
    demoWindow?.swap(index)
  }
  const panel = useRef<HTMLDivElement>(null)
  const start = useRef<HTMLButtonElement>(null)
  const [wide, widen] = useState(false)
  useEffect(() => {
    if (!playing || loaded) return
    const timeout = window.setTimeout(() => setError(true), 25000)
    return () => clearTimeout(timeout)
  }, [playing, loaded])
  function close() {
    setError(false)
    if (document.fullscreenElement === panel.current)
      void document.exitFullscreen()
    widen(false)
    ready(false)
    set(false)
    requestAnimationFrame(() => start.current?.focus({ preventScroll: true }))
  }
  async function expand() {
    if (document.fullscreenElement) return document.exitFullscreen()
    if (wide) return widen(false)
    try {
      await panel.current!.requestFullscreen()
    } catch {
      widen(true)
    }
  }
  return (
    <div className="wc-dark" id="atelier-demo">
      <section className="shell wc-block">
        <div className="wc-split">
          <div>
            <p className="eyebrow">06 / Playable demo · Hebrew interface</p>
            <h2>Mix a potion</h2>
            <p>
              Try the shop and alchemy system here. House building is in the
              full game.
            </p>
            <a
              className="wc-external"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in new tab <ArrowUpRight size={18} />
            </a>
          </div>
          <div>
            <h3>How to start</h3>
            <ol>
              <li>Start the demo and choose Shop.</li>
              <li>Pick a jar and confirm the purchase.</li>
              <li>
                Choose Cauldron and drag ingredients into the pot to try a
                combination.
              </li>
            </ol>
            <p>
              On a phone, turn sideways and open the demo in a new tab for more
              space. Prefer to watch?{' '}
              <a href="#watch">See the building clip ↑</a>
            </p>
          </div>
        </div>
        <RecipeHints />
        <div
          ref={panel}
          className={'wc-player' + (wide ? ' wc-wide' : '')}
          onKeyDown={(e) => {
            if (e.key === 'Escape') widen(false)
          }}
        >
          <div className="wc-screen">
            {error ? (
              <div className="wc-error" role="alert">
                The embedded demo couldn’t load.{' '}
                <a href={demo} target="_blank" rel="noopener noreferrer">
                  Try a new tab ↗
                </a>{' '}
                or{' '}
                <a href="#watch" onClick={close}>
                  watch gameplay
                </a>
                .
              </div>
            ) : playing ? (
              <iframe
                tabIndex={0}
                ref={frame}
                onError={() => setError(true)}
                onLoad={() => {
                  try {
                    if (
                      typeof (
                        frame.current?.contentWindow as Window & {
                          swap?: unknown
                        }
                      )?.swap === 'function'
                    )
                      ready(true)
                    else setError(true)
                  } catch {
                    setError(true)
                  }
                }}
                src={demo}
                title="Cookie Atelier — ingredient shop and alchemy demo in Hebrew"
                allowFullScreen
              />
            ) : (
              <>
                <Shot item={scenes.market} />
                <button
                  className="wc-start"
                  ref={start}
                  onClick={() => {
                    set(true)
                    requestAnimationFrame(() =>
                      panel.current
                        ?.querySelector('button')
                        ?.focus({ preventScroll: true }),
                    )
                  }}
                >
                  <Play size={17} fill="currentColor" /> Start Experience
                </button>
              </>
            )}
          </div>
          <div className="wc-tools">
            {playing && (
              <>
                <button onClick={close}>
                  <X size={16} /> Close demo
                </button>
                {loaded && (
                  <>
                    <button onClick={() => visit(1)}>Shop</button>
                    <button onClick={() => visit(0)}>Cauldron</button>
                  </>
                )}
                <button onClick={expand}>
                  <Expand size={16} /> Full screen
                </button>
              </>
            )}
            <a href="#details" onClick={close}>
              Continue to gallery ↓
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function WitchCraft({ project }: { project: Project }) {
  const [house, select] = useState('')
  const [decision, setDecision] = useState(0)
  const [portrait, choose] = useState(0)
  const [slide, show] = useState(0)
  const [theme, setTheme] = useState(0)
  const details: ImageAsset[] = themes[theme].items
  const [zoom, change] = useState({ list: details, at: 0 })
  const viewer = useRef<HTMLDialogElement>(null)
  const touch = useRef([0, 0])
  const play = project.liveUrl!
  function open(item: ImageAsset, list: ImageAsset[] = project.gallery!) {
    change({ list, at: list.findIndex((asset) => asset.src === item.src) })
    viewer.current?.showModal()
  }
  function picture(item: ImageAsset, eager = false) {
    return (
      <button
        className="wc-photo"
        aria-label={'Enlarge ' + item.alt}
        onClick={() => open(item)}
      >
        <Shot item={item} eager={eager} />
        <Expand size={34} />
      </button>
    )
  }
  function carousel(modal: boolean) {
    const list = modal ? zoom.list : details
    const at = modal ? zoom.at : slide
    const item = list[at]
    function move(delta: number) {
      const next = (at + delta + list.length) % list.length
      if (modal) change({ list, at: next })
      else show(next)
    }
    function swipe(e: TouchEvent) {
      const t = e.changedTouches[0]
      const dx = t.clientX - touch.current[0]
      if (
        Math.abs(dx) > 45 &&
        Math.abs(dx) > Math.abs(t.clientY - touch.current[1])
      )
        move(dx < 0 ? 1 : -1)
    }
    return (
      <div
        className="wc-carousel"
        role="group"
        aria-label="Image gallery"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
      >
        <div
          onTouchStart={(e) => {
            touch.current = [e.touches[0].clientX, e.touches[0].clientY]
          }}
          onTouchEnd={swipe}
        >
          {modal ? (
            <Shot key={item.src} item={item} />
          ) : (
            <button
              className="wc-photo"
              aria-label="Open full-screen gallery"
              onClick={() => open(item, details)}
            >
              <Shot key={item.src} item={item} />
              <Expand size={34} />
            </button>
          )}
        </div>
        <div className="wc-controls">
          <button aria-label="Previous image" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <p aria-live="polite">
            {at + 1} / {list.length}　{item.caption || item.alt}
          </p>
          <button aria-label="Next image" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          {modal && (
            <button
              aria-label="Close gallery"
              onClick={() => viewer.current?.close()}
            >
              <X />
            </button>
          )}
        </div>
      </div>
    )
  }
  return (
    <article className="wc">
      <Hero project={project} pick={select} picture={picture} />
      <CookieBreak />
      <section className="wc-letter" tabIndex={-1} id="frost-journey">
        <div className="shell wc-block">
          <p className="eyebrow">02 / A commission from the order book</p>
          <div className="wc-customer">
            <img
              src={portraitUrl('frost')}
              alt="The Frost Witch with a crystal staff"
              loading="lazy"
            />
            <h2>The Frost Witch’s sugar palace</h2>
          </div>
          <div className="wc-journey">
            {journey.map(([item, title, copy], i) => (
              <figure key={title}>
                <div className={'wc-crop cut' + i}>{picture(item)}</div>
                <figcaption>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <details>
            <summary>About the recorded version</summary> The recording shows a
            17-order build. The published game’s catalogue lists 10. Its Frost
            order asks for a checkerboard cookie and two lines of vanilla icing.
            The feedback above comes from the recorded playthrough.
          </details>
        </div>
      </section>
      <section className="shell wc-block wc-work" id="process">
        <p className="eyebrow">03 / My design and development work</p>
        <div className="wc-split">
          <h2>When to guide the player</h2>
          <p>
            I designed the game concept, player rules and interfaces, drew the
            early sketches and worked on the front end, scene integration and
            mobile layouts. I used AI assistance for visual development,
            implementation and testing.
          </p>
        </div>
        <div className="wc-themes" role="group" aria-label="Design decisions">
          {['Placement cues', 'Order clues', 'Camera controls'].map(
            (name, i) => (
              <button
                key={name}
                aria-pressed={i === decision}
                onClick={() => setDecision(i)}
              >
                {name}
              </button>
            ),
          )}
        </div>
        <div className="wc-decision" hidden={decision !== 0}>
          <div>{picture(game.target)}</div>
          <div>
            <h3>Make the next move visible</h3>
            <p>
              <b>Challenge</b> A bright outline can disappear against white
              icing or hide the edge of a wall.
            </p>
            <p>
              <b>My approach</b> I placed a small glow and sparkles on the next
              target and grouped related pieces into a single action.
            </p>
            <p>
              <b>In play</b> The player can find a window’s exact position and
              see the wall change with each placement.
            </p>
          </div>
        </div>
        <div className="wc-decision" hidden={decision !== 1}>
          <div>{picture(game.note)}</div>
          <div>
            <h3>Keep the order open to interpretation</h3>
            <p>
              <b>Challenge</b> A checklist can give away the answer to a
              creative brief.
            </p>
            <p>
              <b>My approach</b> I separated required construction from taste
              and kept the letter available at the workbench.
            </p>
            <p>
              <b>In play</b> Players can revisit a clue, take a chance on a
              window and still deliver the finished house. The customer gets the
              last word.
            </p>
          </div>
        </div>
        <div className="wc-decision" hidden={decision !== 2}>
          <div>{picture(game.top)}</div>
          <div>
            <h3>Give the camera back to the player</h3>
            <p>
              <b>Challenge</b> A fixed overhead view made roof work easier but
              obscured the façade.
            </p>
            <p>
              <b>My approach</b> I made the top view optional, bounded the zoom
              and moved drawers away from the model on smaller screens.
            </p>
            <p>
              <b>In play</b> Players can check the gap between towers from
              above, then rotate back to the front door.
            </p>
          </div>
        </div>
        <aside>
          <strong>Reflection.</strong> I learned to distinguish a player who
          needs help finding a target from one who needs space to decide. I
          tightened the placement cues during development. Next I’d test whether
          players can find the order note on a phone without prompting.
        </aside>
      </section>
      <section className="wc-dark">
        <div className="shell wc-block wc-world">
          <div className="wc-studies">
            <div key={portrait}>{picture(portraitItems[portrait])}</div>
            <div className="wc-tools">
              {['Sketch', 'Costume', 'Order book', 'Prologue'].map(
                (title, index) => (
                  <button
                    key={title}
                    aria-pressed={portrait === index}
                    onClick={() => choose(index)}
                  >
                    {title}
                  </button>
                ),
              )}
            </div>
          </div>
          <div>
            <p className="eyebrow">04 / World &amp; character design</p>
            <h2>Drawing the witches</h2>
            <p>
              I started with round glasses, pointed hats and contrasting
              silhouettes. The illustrated prologue introduces the world. The
              order book turns a portrait into a design brief.
            </p>
            <p>
              The Grandmother Witch wants the smell of butter and cinnamon. A
              low roof and golden biscuit tiles suggest warmth. The Frost
              Witch’s sharp, glassy sweets call for tall spires and pale blue
              sugar.
            </p>
            <a className="text-link" href="#houses">
              Compare the two houses ↓
            </a>
          </div>
        </div>
      </section>
      <section id="houses" className="shell wc-block">
        <p className="eyebrow">05 / Interactive 3D</p>
        <div className="wc-split">
          <h2>Meet the houses</h2>
          <p>
            Rotate the assembled models to compare their roofs, walls and
            footprints. In the{' '}
            <a href={play} target="_blank" rel="noopener noreferrer">
              full game ↗
            </a>{' '}
            you place the pieces and add sweets. To experiment with ingredients
            here, <a href="#atelier-demo">try the demo ↓</a>.
          </p>
        </div>
        <HouseViewer house={house} select={select} />
      </section>
      <Playground />
      <section id="details" className="shell wc-block">
        <p className="eyebrow">07 / Visual gallery</p>
        <h2>Design details</h2>
        <div className="wc-themes" role="group" aria-label="Gallery theme">
          {themes.map(({ title }, i) => (
            <button
              key={title}
              aria-pressed={theme === i}
              onClick={() => {
                setTheme(i)
                show(0)
              }}
            >
              {title}
            </button>
          ))}
        </div>
        {carousel(false)}
      </section>
      <section className="wc-dark wc-finale">
        <img loading="lazy" alt="" src={portraitUrl('botanical')} />
        <div className="shell wc-block">
          <h2>Whose house will you bake?</h2>
          <div>
            <LiveProjectLink url={play} label="Play the full game" prominent />{' '}
            <a className="wc-back" href="#watch">
              Back to gameplay ↑
            </a>
          </div>
        </div>
      </section>
      <dialog
        className="wc-dialog"
        ref={viewer}
        aria-label="Full-screen gallery"
      >
        {carousel(true)}
      </dialog>
    </article>
  )
}

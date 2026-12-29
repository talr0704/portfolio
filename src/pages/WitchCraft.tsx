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
  [
    'Discover',
    'Explore the magical bakery. Walk up to the counter to find the order book.',
    game.bakery,
  ],
  [
    'Accept an Order',
    'Meet a witch and read between the lines of her wish.',
    game.order,
  ],
  [
    'Build',
    'Assemble a three-dimensional candy house piece by piece.',
    game.walls,
  ],
  [
    'Decorate',
    'Place cookies, pipe icing and add a personal touch to the roof.',
    game.roofDetail,
  ],
  [
    'Deliver',
    'Return to the counter for the witch’s verdict and your coin reward.',
    game.feedback,
  ],
] as const
const details: ImageAsset[] = [
  game.windows,
  game.top,
  game.note,
  game.mixing,
  game.target,
  scenes.alchemy,
  scenes.market,
  scenes.orders,
  scenes.intro,
  scenes.grandma,
  scenes.frost,
  projectImages.witch_game[7],
]
const portraits = [
  scenes.orders,
  cookieSketches.characters,
  cookieSketches.costume,
]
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

function Loop() {
  const [active, select] = useState(0)
  return (
    <div className="wc-loop">
      <div className="wc-steps" role="group" aria-label="Gameplay stages">
        {steps.map(([title, text], i) => (
          <button
            key={title}
            aria-pressed={i === active}
            onClick={() => select(i)}
          >
            <small>0{i + 1}</small>
            <span>
              {title}
              {i === active && <em>{text}</em>}
            </span>
            <ArrowRight size={18} />
          </button>
        ))}
      </div>
      <figure aria-live="polite">
        <Shot key={active} item={steps[active][2]} />
      </figure>
    </div>
  )
}

const houses = [
  ['grandma', 'Gingerbread cottage'],
  ['frost', 'Ice palace'],
  ['botanical', 'Sugar greenhouse'],
  ['carnival', 'Circus tent'],
]

function HouseViewer() {
  const [house, select] = useState('')
  const [status, setStatus] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const action = useRef<((name: string) => void) | null>(null)
  const host = useRef<HTMLDivElement>(null)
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
          setStatus(
            '3D unavailable. Enable WebGL in a recent browser or explore the screenshots below.',
          )
      })
    return () => {
      controller.abort()
      action.current = null
    }
  }, [house, name])
  return (
    <div className="wc-model" ref={host}>
      <div className="wc-options" role="group" aria-label="Choose a 3D house">
        {houses.map(([id, label]) => (
          <button
            key={id}
            aria-pressed={id === house}
            onClick={() => select(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="wc-stage">
        <canvas
          key={house}
          ref={canvas}
          aria-label={'3D model of the ' + name}
        />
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
        Drag to rotate. Pinch or scroll to zoom. Use Reset to restore the
        original view.
      </p>
    </div>
  )
}

function Playground() {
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
  function close() {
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
            <p className="eyebrow">07 / Interactive playground</p>
            <h2>A Little Magic, Right Here</h2>
            <p>Step inside the game and try it yourself.</p>
          </div>
          <p>
            Open the shop (לחנות), select an ingredient and buy it. Return to
            the cauldron (חזרה לקדרה) and drag ingredients into the pot. The
            demo is in Hebrew. On a phone, turn sideways for more room.
          </p>
        </div>
        <div
          ref={panel}
          className={'wc-player' + (wide ? ' wc-wide' : '')}
          onKeyDown={(e) => {
            if (e.key === 'Escape') widen(false)
          }}
        >
          <div className="wc-screen">
            {playing ? (
              <iframe
                ref={frame}
                onLoad={() => ready(true)}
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
                  onClick={() => set(true)}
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
            <a href={demo} target="_blank" rel="noopener noreferrer">
              Open in new tab <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function WitchCraft({ project }: { project: Project }) {
  const [portrait, choose] = useState(0)
  const [slide, show] = useState(0)
  const [zoom, change] = useState({ list: details, at: 0 })
  const viewer = useRef<HTMLDialogElement>(null)
  const touch = useRef([0, 0])
  const play = project.liveUrl!
  function open(item: ImageAsset, list = project.gallery!) {
    change({ list, at: list.indexOf(item) })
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
      <header className="wc-dark">
        <div className="shell">
          <nav className="wc-nav">
            <Link to="/work">
              <ArrowLeft size={15} /> All work
            </Link>
            <a href="#atelier-demo">Try the demo ↓</a>
          </nav>
          <div className="wc-hero">
            <div>
              <p className="eyebrow">
                <Sparkles size={16} /> 01 / Game design · Interactive 3D
              </p>
              <h1>
                WitchCraft <span>Cookie Atelier</span>
              </h1>
              <p className="wc-tag">
                A little magic. A lot of sugar.
                <br />A whole world to build.
              </p>
              <p>{project.description}</p>
              <LiveProjectLink url={play} prominent label="Play the Game" />
            </div>
            <div className="wc-frame">{picture(scenes.grandma, true)}</div>
          </div>
        </div>
      </header>
      <section className="shell wc-block wc-split">
        <div>
          <p className="eyebrow">02 / The concept</p>
          <h2>What if you could bake a home?</h2>
        </div>
        <div>
          <p>
            WitchCraft is an interactive fantasy game that transforms the
            familiar act of baking into a three-dimensional architectural
            experience.
          </p>
          <p>
            Players step into a magical bakery where every customer is a witch,
            every order tells a story, and every house is made entirely of
            sweets.
          </p>
          <p>
            The experience combines creative freedom, spatial thinking and
            playful problem-solving within a richly illustrated fantasy world.
          </p>
        </div>
      </section>
      <section className="shell wc-block wc-world">
        <div>{picture(scenes.intro)}</div>
        <div>
          <p className="eyebrow">03 / World building</p>
          <h2>Inside the Witch's World</h2>
          <p>
            The adventure opens with a narrated picture book. Turn a page and
            sound effects bring the illustrations to life. Then the young baker
            steps into a workshop the player can explore in 3D.
          </p>
          <p>
            I carried the book’s visual language into the controls. A parchment
            page holds the brief, jars on shelves hold the ingredients and
            drawers reveal the pieces that fit the house.
          </p>
          <a className="text-link" href="#atelier-demo">
            Visit the shop and cauldron ↓
          </a>
        </div>
      </section>
      <section className="shell wc-block">
        <p className="eyebrow">04 / The gameplay loop</p>
        <h2>From a Witch's Wish to a Candy House</h2>
        <Loop />
      </section>
      <section className="shell wc-block wc-world">
        <div className="wc-studies">
          <div key={portrait}>{picture(portraits[portrait])}</div>
          <div className="wc-tools">
            {['Order book', 'Characters', 'Costume'].map((label, i) => (
              <button
                key={label}
                aria-pressed={portrait === i}
                onClick={() => choose(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">05 / Character &amp; order design</p>
          <h2>Every Witch Has a Story</h2>
          <p>
            The 17 commissions begin with a voice. I used silhouette and costume
            to establish each witch’s personality, then gave the player clues to
            interpret in her letter.
          </p>
          <h3>The Grandmother Witch</h3>
          <p>
            Butter, cinnamon and childhood memories suggest a low gingerbread
            cottage, a golden roof and soft vanilla edges.
          </p>
          <h3>The Frost Witch</h3>
          <p>
            Frozen elegance calls for crystalline sugar. Pale blue walls rise
            into slender spires, with delicate white trim catching the light.
          </p>
        </div>
      </section>
      <section className="shell wc-block">
        <div className="wc-split">
          <div>
            <p className="eyebrow">06 / Interactive 3D building</p>
            <h2>Building with Sugar</h2>
          </div>
          <p>
            The first cottage takes 29 structural pieces, two butter cookies and
            a line of vanilla icing. Drag a piece or click to place it at the
            glowing target. Rotate the house, zoom in or switch to the overhead
            view before piping the finishing touches.
          </p>
        </div>
        <HouseViewer />
        <div className="wc-pair">
          {[scenes.grandma, scenes.frost].map((item) => (
            <figure key={item.src}>
              {picture(item)}
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p>
          From a sugar greenhouse to a circus tent, a Gothic castle and a doll’s
          mansion, the roofline sets the character of each commission. The
          player decides how to finish it.
        </p>
      </section>
      <Playground />
      <section className="shell wc-block">
        <p className="eyebrow">08 / Visual gallery</p>
        <h2>A Closer Look</h2>
        {carousel(false)}
      </section>
      <section className="shell wc-block wc-split">
        <div>
          <p className="eyebrow">09 / Design &amp; development</p>
          <h2>Behind the Magic</h2>
          <p className="wc-tech">{project.technologies?.join('  ·  ')}</p>
        </div>
        <div>
          <h3>From sketch to playable space</h3>
          <p>
            I designed the world, interfaces and game mechanics and developed
            the browser experience with AI assistance for visualization,
            implementation and testing. Blender models travel as GLB files into
            Three.js, where WebGL renders the workshop in real time.
          </p>
          <h3>One commission across multiple scenes</h3>
          <p>
            The shop, cauldron and modular builder load as needed. A purchase
            changes the coin balance and the ingredients available for alchemy.
            Discoveries unlock parts, and progress is saved locally in the
            browser.
          </p>
          <h3>What should stop a delivery?</h3>
          <p>
            Missing pieces block submission. A bold choice of window goes
            through to the customer for feedback. On smaller screens I moved
            drawers and instruction panels away from the model so players could
            check their choices against the letter.
          </p>
        </div>
      </section>
      <section className="wc-dark">
        <div className="shell wc-block wc-world">
          <Shot item={game.feedback} />
          <div>
            <h2>Ready to bake a little magic?</h2>
            <LiveProjectLink url={play} label="Play the Full Game" prominent />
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

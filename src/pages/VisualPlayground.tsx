import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Page, SectionHeading } from "../components/Layout";
import { assetUrl } from "../components/Projects";
import CaseMedia from "../components/CaseMedia";
import WeddingMotion from "../components/WeddingMotion";
import PlayLab from "../components/PlayLab";
import { popaRoomMotion } from "../data/brandStudies";
import { cookieAtelier as cookie } from "../data/cookieAtelier";
import {
  visualCollections as works,
  visualHighlights,
  visualIntroduction,
  visualProjectTypes,
} from "../data/visualPlayground";
import "../styles/playground.css";
export function VisualPlaygroundPreview() {
  return (
    <section className="visual-preview section-space">
      <div className="shell">
        <div className="heading-row">
          <SectionHeading label="Illustration & visual communication">
            Visual Playground
          </SectionHeading>
          <Link className="text-link" to="/visual-playground">
            Explore the gallery <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
        <div className="visual-preview-grid">
          {visualHighlights.map((item) => (
            <Link
              key={item.collectionId}
              to={`/visual-playground#${item.collectionId}`}
            >
              <div
                className="visual-preview-image"
                style={{ background: item.accent }}
              >
                <img
                  src={assetUrl(item.image.src)}
                  alt=""
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span>
                {item.title}
                <ArrowUpRight size={17} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

type Collection = (typeof works)[number];
const findWork = (id: string) => works.find((x) => x.id === id);
const byId = (id: string) => findWork(id)!;
const art = (c: Collection) => [
  ...(c.cover ? [c.cover] : []),
  ...c.series.flatMap((s) => s.works),
];
const routes: Record<string, string> = {
  mascot: "mindplay-code#identity-and-motion",
  educational: "mindplay-code",
};
function CaseLink({
  id,
  label = "View case study",
}: {
  id: string;
  label?: string;
}) {
  return (
    <Link className="text-link" to={"/work/" + id}>
      {label} <ArrowUpRight size={15} />
    </Link>
  );
}
function Viewer({ item, onClose }: { item: Collection; onClose: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [i, set] = useState(0),
    [zoom, magnify] = useState(false);
  const images = art(item),
    img = images[i],
    target = item.relatedProject || routes[item.id];
  function move(n: number) {
    set((i + n + images.length) % images.length);
    magnify(false);
  }
  useLayoutEffect(() => {
    const el = modal.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="cp-view"
      aria-label={item.title}
      ref={modal}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === modal.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="cp-details">
        <div>
          <div className="cp-row">
            <span className="eyebrow">{item.projectType}</span>
            <button onClick={onClose} aria-label="Close project">
              <X />
            </button>
          </div>
          <h2>{item.title}</h2>
          <b>{item.context}</b>
          <p>{item.description}</p>
          <small>Contribution</small>
          <p>{item.contribution}</p>
          {item.tools && <p>{item.tools.join(" · ")}</p>}
          {target && <CaseLink id={target} />}
        </div>
        <div>
          <div
            key={i}
            style={{ background: item.accent }}
            tabIndex={zoom ? 0 : undefined}
            className={"cp-art" + (zoom ? " zoom" : "")}
          >
            <img alt={img.alt} src={assetUrl(img.src)} />
          </div>
          <div className="cp-row">
            <button
              aria-label={zoom ? "Fit image" : "Zoom in"}
              onClick={() => magnify(!zoom)}
            >
              {zoom ? <ZoomOut /> : <ZoomIn />}
            </button>
            {images.length > 1 && (
              <>
                <button aria-label="Previous artwork" onClick={() => move(-1)}>
                  <ArrowLeft />
                </button>
                <span aria-live="polite">
                  {i + 1} / {images.length}
                </span>
                <button aria-label="Next artwork" onClick={() => move(1)}>
                  <ArrowRight />
                </button>
              </>
            )}
          </div>
          <p>{img.alt}</p>
        </div>
      </div>
    </dialog>
  );
}
const filters: Record<string, string[]> = {
  "All work": [],
  Characters: ["Character Design"],
  Illustration: ["Illustration"],
  Identity: ["Visual Identity", "Brand & Web Design"],
  "UX/UI": ["UX/UI Design"],
  "Interaction & motion": ["Interactive Design", "Animation"],
  Learning: ["Educational Design"],
  "Print & campaigns": ["Print Design", "Campaign Design", "Social Media"],
  "Graphic design": ["Graphic Design", "Digital Design"],
};
function Archive({ open }: { open: (c: Collection) => void }) {
  const [filter, set] = useState("All work"),
    [context, select] = useState("");
  const results = works.filter(
    (c) =>
      (!context || context === c.projectType) &&
      (!filters[filter].length ||
        art(c).some((a) =>
          a.categories.some((t) => filters[filter].includes(t)),
        ) ||
        (filter === "Interaction & motion" &&
          ["mascot", "wedding-visuals", "gamified-learning"].includes(c.id))),
  );
  return (
    <section className="cp-block" id="visual-work">
      <div className="eyebrow">06 / The archive</div>
      <h2>Explore all work.</h2>
      <div className="cp-row cp-filters">
        {Object.keys(filters).map((s) => (
          <button key={s} aria-pressed={s === filter} onClick={() => set(s)}>
            {s}
          </button>
        ))}
        <select
          aria-label="Project context"
          value={context}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">All project types</option>
          {visualProjectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="cp-row">
        <p aria-live="polite">{results.length} collections</p>
        {(context || filter !== "All work") && (
          <button
            onClick={() => {
              set("All work");
              select("");
            }}
          >
            Clear filters <X size={15} />
          </button>
        )}
      </div>
      <div id="collection-previews" key={context + filter}>
        {results.map((c) => (
          <button className="cp-tile" key={c.id} onClick={() => open(c)}>
            <span style={{ background: c.accent }}>
              <img
                loading="lazy"
                alt={art(c)[0].alt}
                src={assetUrl(art(c)[0].src)}
              />
            </span>
            <strong>
              {c.title}
              <ArrowUpRight />
            </strong>
            <small>
              {c.projectType} · {art(c).length} works
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
function Robot({ hero = false }: { hero?: boolean }) {
  const robot = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) act("stop");
    });
    observer.observe(robot.current!);
    return () => observer.disconnect();
  }, []);
  const [current, set] = useState("stop");
  function act(action: string) {
    const w = robot.current?.contentWindow as
      | (Window & { act?: (s: string) => void })
      | null;
    w?.act?.(action);
    set(action);
  }
  return (
    <div className={hero ? "cp-hello" : "cp-robot"}>
      <iframe
        ref={robot}
        src={assetUrl("mind/robot.html")}
        loading={hero ? "eager" : "lazy"}
        tabIndex={-1}
        title="Animated MindPlay mascot"
        onLoad={() => act("stop")}
      />
      {hero ? (
        <button onClick={() => act(current === "wave" ? "dance" : "wave")}>
          {current === "wave" ? "Dance with me" : "Say hello"} ↗
        </button>
      ) : (
        <div className="cp-row">
          {["wave", "ponder", "dance", "split", "stop"].map((a) => (
            <button key={a} aria-pressed={current === a} onClick={() => act(a)}>
              {a === "split" ? "Layers" : a}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
const boards = [
  {
    id: "matchia",
    name: "Matchia",
    order: [1, 0, 2],
    steps: ["Sketch & palette", "Expressions", "In the app"],
    note: "A cool purple silhouette gives Matchia a futuristic edge. Warm cheeks and small changes around the eyes bring affection into the interface.",
  },
  {
    id: "mascot",
    name: "MindPlay",
    order: [1, 0, 2, 4],
    steps: ["Expression", "Props", "In class", "Costume"],
    note: "The blue face stays readable as the robot moves from a telephone conversation to a tiny classroom badge. Props tell the rest of the story.",
  },
  {
    id: "brand-style-guides",
    name: "Cookie Atelier",
    order: [0, 1, 2, 3],
    steps: ["Wordmark", "Type", "App icon", "Interface"],
    note: "Follow the identity from the full wordmark down to the space of an app icon. The interface carries the same shapes into controls.",
  },
  {
    id: "popa-visuals",
    name: "Popa’s World",
    order: [0, 1],
    steps: ["Character", "Game screen"],
    note: "Compare the character artwork with the scale of the interactive world. In the kitchen lab, separate layers give illustrated objects their own moving parts.",
  },
];
function Process({ open }: { open: (c: Collection) => void }) {
  const [b, pick] = useState(0),
    [step, set] = useState(0);
  const board = boards[b],
    c = byId(board.id),
    img = art(c)[board.order[step]];
  return (
    <section className="cp-block" id="process">
      <div className="eyebrow">02 / Character & identity studio</div>
      <h2>On the drawing board.</h2>
      <div className="cp-row">
        {boards.map((a, i) => (
          <button
            key={a.id}
            aria-pressed={i === b}
            onClick={() => {
              pick(i);
              set(0);
            }}
          >
            {a.name}
          </button>
        ))}
      </div>
      <div className="cp-process">
        <button
          style={{ background: c.accent }}
          onClick={() => set((step + 1) % board.steps.length)}
          aria-label="Show next process stage"
        >
          <img
            key={img.src}
            src={assetUrl(img.src)}
            loading="lazy"
            alt={img.alt}
          />
        </button>
        <div>
          <small>{c.context}</small>
          <h3>{board.name}</h3>
          <p>{board.note}</p>
          {board.steps.map((s, i) => (
            <button key={s} aria-pressed={step === i} onClick={() => set(i)}>
              0{i + 1}　{s}
            </button>
          ))}
          <button className="text-link" onClick={() => open(c)}>
            View collection ↗
          </button>
        </div>
      </div>
    </section>
  );
}
const screens = [
  ["Loading screen", "play/1.webp"],
  ["Violet at the counter", "play/2.webp"],
  ["Biscuit wall workshop", "play/3.webp"],
  ["Sugar Lace Manor", "play/4.webp"],
  ["V31 · Atelier overview", cookie.atelier.src],
  ["V31 · Placement guide", cookie.placement.src],
  ["V31 · Cottage reference", cookie.cottage.src],
];
function Atelier() {
  const [i, pick] = useState(1),
    [live, play] = useState(false);
  return (
    <section id="atelier" className="cp-block">
      <div className="eyebrow">04 / 3D & creative development</div>
      <h2>The Cookie Atelier.</h2>
      <div className="cp-at">
        <div>
          <h3>A bakery in miniature</h3>
          <p>
            Step behind Violet’s counter. The illustrated order becomes a
            construction problem when each biscuit wall needs to snap into the
            right place.
          </p>
          <div className="cp-row">
            {screens.map(([label], n) => (
              <button
                key={label}
                aria-pressed={i === n}
                onClick={() => pick(n)}
              >
                {label}
              </button>
            ))}
          </div>
          <CaseLink id="cookie-atelier" label="Inside the 3D prototype" />
        </div>
        <figure>
          <img
            key={i}
            loading="lazy"
            src={assetUrl(screens[i][1])}
            alt={screens[i][0]}
          />
          <figcaption>Still image · {screens[i][0]}</figcaption>
        </figure>
      </div>
      <div className="cp-block" id="small">
        <div className="eyebrow">05 / Small experiments</div>
        <h2>Just a little bite.</h2>
        <div className="cp-pair">
          <div>
            {live ? (
              <iframe
                title="Interactive lemon tart"
                sandbox="allow-scripts"
                src={assetUrl("experiments/lemon-tart-bite.html")}
              />
            ) : (
              <button
                style={{
                  backgroundImage: "url(" + assetUrl("play/tart.webp") + ")",
                }}
                className="cp-start"
                onClick={() => play(true)}
              >
                Launch 3D ↗
              </button>
            )}
            <h3>Lemon tart</h3>
            <p>
              Drag to rotate. Tap the surface or press Enter to take a bite.
            </p>
            {live && (
              <button className="text-link" onClick={() => play(false)}>
                Close experiment
              </button>
            )}
          </div>
          <Detail />
        </div>
      </div>
    </section>
  );
}
function Detail() {
  const [i, set] = useState(0);
  return (
    <div>
      <div className="cp-sculpt">
        <img
          loading="lazy"
          src={assetUrl(
            [
              cookie.faceMarkup,
              cookie.headSculpt,
              cookie.scaleBefore,
              cookie.scaleAfter,
            ][i].src,
          )}
          alt={
            [
              "Facial proportion notes",
              "Browser render of the sculpt",
              "Earlier character scale",
              "Adjusted character scale",
            ][i]
          }
        />
      </div>
      <h3>Finding Violet’s scale</h3>
      <p>Compare the facial study, the sculpt and two in-game heights.</p>
      <div className="cp-row">
        {["Markup", "Mesh", "1.75 units", "2.10 units"].map((s, n) => (
          <button key={s} aria-pressed={i === n} onClick={() => set(n)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
export default function VisualPlayground() {
  const trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) (entry.target as HTMLVideoElement).pause();
    });
    const video = document.querySelector(".cp-walk video");
    if (video) observer.observe(video);
    return () => observer.disconnect();
  }, []);
  const [project, show] = useState<Collection | undefined>(() =>
    findWork(location.hash.slice(1)),
  );
  function open(c?: Collection) {
    if (c) trigger.current = document.activeElement as HTMLElement;
    else
      requestAnimationFrame(() =>
        trigger.current?.focus({ preventScroll: true }),
      );
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search + (c ? "#" + c.id : ""),
    );
    show(c);
  }
  useEffect(() => {
    function change() {
      show(findWork(location.hash.slice(1)));
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  return (
    <Page
      title="The Creative Playground — Tal Rozen"
      description={visualIntroduction}
    >
      <div className="cp shell">
        <section className="cp-hero">
          <div>
            <div className="eyebrow">
              Illustration　 /　 Motion　 /　 Creative coding
            </div>
            <h1>
              The Creative
              <br />
              <em>Playground.</em>
            </h1>
            <p>
              I draw characters, build little worlds and write the code that
              makes them respond to you.
            </p>
            <div className="cp-row">
              <a href="#lab">
                Go ahead. Play a little. <ArrowDown size={17} />
              </a>
              <a href="#visual-work" className="text-link">
                All work ↓
              </a>
            </div>
          </div>
          <Robot hero />
        </section>
        <section aria-label="Featured projects" className="cp-feature">
          {[
            [
              "lab",
              "play/kitchen.webp",
              "Popa’s World",
              "Interactive kitchen · 16 studies",
            ],
            [
              "atelier",
              "play/2.webp",
              "The Cookie Atelier",
              "3D game development",
            ],
            [
              "motion-design",
              "assets/projects/wedding-rsvp/couple.webp",
              "Wedding RSVP",
              "Illustration in motion",
            ],
            [
              "process",
              art(byId("matchia"))[0].src,
              "Matchia",
              "Character development",
            ],
          ].map(([id, src, name, tag]) => (
            <a className="cp-tile" key={id} href={"#" + id}>
              <span>
                <img src={assetUrl(src)} alt="" />
              </span>
              <strong>
                {name}
                <ArrowUpRight />
              </strong>
              <small>{tag}</small>
            </a>
          ))}
        </section>
        <PlayLab />
        <Process open={open} />
        <section className="cp-block" id="motion-design">
          <div className="eyebrow">03 / Motion studio</div>
          <h2>A blink, a wave, a walk.</h2>
          <div className="cp-pair">
            <div>
              <WeddingMotion />
              <h3>Wedding RSVP</h3>
              <p>
                Layered gouache eyes give the couple a quick blink in this
                personal invitation.
              </p>
              <CaseLink id="wedding-experience" />
            </div>
            <div>
              <Robot />
              <h3>MindPlay</h3>
              <p>
                Choose a gesture or pull the mascot apart to see the moving
                layers.
              </p>
              <CaseLink id="mindplay-code#identity-and-motion" />
            </div>
          </div>
          <div className="cp-walk">
            <CaseMedia media={popaRoomMotion} />
            <div>
              <h3>Popa in motion</h3>
              <p>
                Gameplay recording · Watch how the walk reads against a room
                full of furniture.
              </p>
              <CaseLink id="popas-world" />
            </div>
          </div>
        </section>
        <Atelier />
        <Archive open={open} />
        {project && <Viewer item={project} onClose={() => open()} />}
      </div>
    </Page>
  );
}

import { useState, useEffect, useRef } from "react";
import "../styles/wedding.css";

const root = import.meta.env.BASE_URL + "rsvp/";
const app = root + "index.html?mode=";
const shot = (name: string) => root + "shots/" + name + ".webp";
const art = (name: string) => root + "art/" + name + ".webp";
const chapters = [
  "Overview",
  "Guest Experience",
  "Visual Identity",
  "Animation",
  "Host Dashboard",
  "Technology",
  "Reflection",
];
const guestStates = [
  [
    "yes",
    "Attending",
    "I limit the adult selector to the invitation’s allowance. Separate fields distinguish children aged five and up from younger children. A free-text note carries requests like a gluten-free meal.",
  ],
  [
    "maybe",
    "Maybe",
    "A dove appears and the estimate folds away. Guests can share tentative numbers without changing the confirmed headcount.",
  ],
  [
    "no",
    "Declining",
    "The count fields disappear. A short thank-you leaves room for a personal note and the saved counts return to zero.",
  ],
  [
    "event",
    "Getting there",
    "The time, venue and parking stay below the form, even after a reply. Guests can return to the same link for directions.",
  ],
];
const hostStates = [
  [
    "host",
    "Guest list",
    "The highlighted row follows the open invitation. Each row keeps the quota, reply, notes and message history together.",
  ],
  [
    "filter",
    "Status filter",
    "Isolating tentative replies gives me a follow-up list while the totals above still describe the whole event.",
  ],
  [
    "search",
    "Search",
    "A partial name or phone number narrows the table. The note under each party’s counts keeps dietary requests visible.",
  ],
  [
    "edit",
    "Edit invitation",
    "Changing a guest’s allowance affects the adult selector. Validation prevents a new limit below an existing reply.",
  ],
  [
    "messages",
    "Reminders",
    "I can preview a personal message and work through eligible invitations in a queue. Marking a message as sent records a manual action.",
  ],
];
const steps = [
  [
    "Personal link",
    "React Router reads an invitation identifier. The Vite-built client requests the public event and the invitation separately.",
    "const { token } = useParams()",
  ],
  [
    "Guest form",
    "A callable Firebase function resolves a hashed identifier to one guest. React uses the returned adult limit to build the selector.",
    "Array.from({ length: inv.maxAdults })",
  ],
  [
    "Validation",
    "On submission a Cloud Function checks the status, counts, note length and adult allowance against the invitation.",
    'if (data.adults > inv.maxAdults) throw Error("Invalid adult quota")',
  ],
  [
    "Firestore",
    "The response transaction reads the invitation reference and updates the matching guest document. A revised answer replaces the previous one.",
    'db.collection("guests").doc(t.data().guestId)',
  ],
  [
    "Host totals",
    "The admin function checks the Firebase Auth admin claim. The dashboard fetches the list and sums each age group for confirmed replies. The portfolio preview synchronizes locally.",
    'sum("adults") + sum("children") + sum("under5")',
  ],
];
type Store = Window & {
  rsvpActive?: string;
  rsvpSample?: {
    guests: { token: string; name: string; response?: { status: string } }[];
  };
};
function Tabs({
  items,
  value,
  select,
  label,
}: {
  items: string[];
  value: number;
  select: (n: number) => void;
  label: string;
}) {
  return (
    <div className="wrTabs" role="group" aria-label={label}>
      {items.map((v, i) => (
        <button key={v} aria-pressed={i === value} onClick={() => select(i)}>
          {v}
        </button>
      ))}
    </div>
  );
}
function Gallery({ host = false }: { host?: boolean }) {
  const [i, set] = useState(0);
  const [saved, save] = useState(false);
  const items = host ? hostStates : guestStates;
  const [key, title, copy] = items[i];
  const src = shot(key + (saved ? "saved" : ""));
  return (
    <div className={"wrGallery " + (host ? "wrWide" : "")}>
      <div>
        <h3>{host ? "Managing the list" : "One question, three paths"}</h3>
        <Tabs
          label="Screen details"
          items={items.map((x) => x[1])}
          value={i}
          select={(n) => {
            set(n);
            save(false);
          }}
        />
        <p>{copy}</p>
        {!host && i < 3 && (
          <button className="wrLink" onClick={() => save(!saved)}>
            {saved ? "Back to selection" : "Show saved reply"} ↗
          </button>
        )}
      </div>
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        aria-label={"Enlarge " + title}
      >
        <img
          loading="lazy"
          src={src}
          alt={title + (saved ? " confirmation" : " screen")}
        />
        <small>Enlarge ↗</small>
      </a>
    </div>
  );
}
function Artwork() {
  const [layer, set] = useState(0),
    [motion, play] = useState(0),
    [angle, turn] = useState(-22),
    [box, swap] = useState(0);
  const net = root + (box ? "sunset.webp" : "net.png");
  const scene = useRef<HTMLIFrameElement>(null),
    portrait = useRef<HTMLIFrameElement>(null);
  function isolate(n: number) {
    set(n);
    const body = scene.current?.contentDocument?.body;
    if (body) body.dataset.layer = String(n);
  }
  function animate(n: number) {
    play(n);
    const view = portrait.current?.contentWindow as
      | (Window & { showMotion?: (s: string) => void })
      | null;
    view?.showMotion?.(["idle", "blink", "veil", "still"][n]);
  }
  return (
    <>
      <section id="wr2">
        <div className="wrHead">
          <h2>Painting the invitation</h2>
          <p>
            I built the scene from separate pieces of gouache artwork. The grass
            can fill a wide screen while the figures, lettering and clouds keep
            their own proportions.
          </p>
        </div>
        <Tabs
          label="Illustration layers"
          items={[
            "Assembled",
            "Meadow",
            "Clouds & doves",
            "Portrait",
            "Moving parts",
            "Lettering",
            "Exploded",
          ]}
          value={layer}
          select={isolate}
        />
        <iframe
          title="Invitation layer study"
          loading="lazy"
          ref={scene}
          onLoad={() => isolate(layer)}
          className="wrScene"
          src={app + "layers"}
          tabIndex={-1}
        />
        <div className="wrStrip">
          {[
            "bloom-5",
            "event-pin",
            "event-clock",
            "event-parking",
            "event-chuppah",
            "bit-gift",
            "response-maybe-dove",
          ].map((name, i) => (
            <figure key={name}>
              <img loading="lazy" src={art(name)} alt="" />
              <figcaption>
                {
                  [
                    "Saved",
                    "Venue",
                    "Time",
                    "Parking",
                    "Ceremony",
                    "Gift",
                    "Maybe",
                  ][i]
                }
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="wr3">
        <div className="wrSplit">
          <iframe
            title="Original animated portrait"
            ref={portrait}
            onLoad={() => animate(motion)}
            src={app + "motion"}
            loading="lazy"
            className="wrPortrait"
          />
          <div>
            <span className="eyebrow">Character study</span>
            <h2>A blink in five seconds</h2>
            <p>
              Two painted eye patches sit over a closed-eye portrait. I switch
              between them in steps, while the veil and bouquet ribbon turn
              gently on separate loops.
            </p>
            <Tabs
              label="Character motion"
              items={["Full loop", "Blink once", "Veil only", "Closed eyes"]}
              value={motion}
              select={animate}
            />
            <p>
              After exploring changes in gaze and smile, I kept the couple’s
              expression steady. The RSVP carries the feedback. A saved yes
              opens a flower in five frames.
            </p>
            <div className="wrBloom">
              {[1, 2, 3, 4, 5].map((n) => (
                <img
                  key={n}
                  loading="lazy"
                  src={art("bloom-" + n)}
                  alt={"Bloom frame " + n}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="wrHead">
          <h3>From meadow to gift box</h3>
          <p>
            I carried the portrait and doves onto a folding carton. Turn the
            model to see how each panel crops the same painted landscape.
          </p>
        </div>
        <Tabs
          items={["Spring meadow", "Sunset study"]}
          label="Carton artwork"
          value={box}
          select={swap}
        />
        <div className="wrSplit wrPackaging">
          <figure>
            <img
              src={net}
              alt="Original flat carton with four illustrated panels and folding tabs"
              loading="lazy"
            />
            <figcaption>Original dieline</figcaption>
          </figure>
          <figure>
            <div className="wrStage">
              <div
                style={{
                  transform: "rotateX(-10deg) rotateY(" + angle + "deg)",
                }}
              >
                {[2, 3, 0, 1].map((n, i) => (
                  <span
                    key={n}
                    style={{
                      backgroundImage: "url(" + net + ")",
                      backgroundPositionX: [9, 39, 69, 99][n] + "%",
                      transform: "rotateY(" + i * 90 + "deg) translateZ(65px)",
                    }}
                  />
                ))}
              </div>
            </div>
            <label>
              3D concept · Rotate{" "}
              <input
                aria-label="Rotate box"
                type="range"
                min="-180"
                max="180"
                value={angle}
                onChange={(e) => turn(+e.target.value)}
              />
            </label>
          </figure>
        </div>
      </section>
    </>
  );
}
function Technology() {
  const [i, set] = useState(0);
  return (
    <section id="wr5">
      <div className="wrHead">
        <h2>Where a reply goes</h2>
        <p>
          In the private application, guests have access through individual
          links. Hosts sign in separately to work with the entire guest list.
        </p>
      </div>
      <div className="wrFlow">
        <Tabs
          items={steps.map((s, n) => "0" + (n + 1) + "  " + s[0])}
          value={i}
          select={set}
          label="Application data flow"
        />
        <p>{steps[i][1]}</p>
        <code dir="ltr">{steps[i][2]}</code>
      </div>
    </section>
  );
}
export default function Wedding() {
  const [active, set] = useState(0),
    [desktop, wide] = useState(0),
    [version, reset] = useState(0),
    [rev, refresh] = useState(0),
    [info, report] = useState("");
  const guest = useRef<HTMLIFrameElement>(null);
  const store = window as Store;
  useEffect(() => {
    const frame = document.querySelector<HTMLElement>(".wrMain")!;
    const resize = new ResizeObserver(() =>
      frame.style.setProperty("--scale", String(frame.clientWidth / 1260)),
    );
    resize.observe(frame);
    return () => resize.disconnect();
  }, []);
  function update() {
    const g = store.rsvpSample?.guests.find(
      (g) => g.token === store.rsvpActive,
    );
    report(
      g
        ? g.name +
            " · " +
            ({ yes: "Attending", maybe: "Maybe", no: "Declined" }[
              g.response?.status || ""
            ] || "Pending")
        : "Invitation removed · Reset to try again",
    );
  }
  useEffect(() => {
    function follow() {
      set(
        chapters.reduce(
          (a, _, i) =>
            (document.getElementById("wr" + i)?.getBoundingClientRect().top ??
              999) < 130
              ? i
              : a,
          0,
        ),
      );
    }
    function change(e: Event) {
      update();
      if (!(e as CustomEvent).detail) refresh((n) => n + 1);
    }
    function open(e: Event) {
      store.rsvpActive = (e as CustomEvent).detail;
      window.dispatchEvent(new Event("rsvp-change"));
      document.getElementById("wr1")?.scrollIntoView();
    }
    follow();
    window.addEventListener("scroll", follow);
    window.addEventListener("rsvp-change", change);
    window.addEventListener("rsvp-open", open);
    window.addEventListener("rsvp-ready", update);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("rsvp-change", change);
      window.removeEventListener("rsvp-open", open);
      window.removeEventListener("rsvp-ready", update);
      delete store.rsvpSample;
      delete store.rsvpActive;
    };
  }, []);
  function restart() {
    delete store.rsvpSample;
    delete store.rsvpActive;
    reset((n) => n + 1);
  }
  const resetButton = (
    <button className="wrLink" onClick={restart}>
      Reset demo ↺
    </button>
  );
  return (
    <article className="wr shell">
      <header id="wr0">
        <div className="wrIntro">
          <div>
            <span className="eyebrow">
              Personal project · Product design & development
            </span>
            <h1>Wedding RSVP</h1>
          </div>
          <p>
            I designed and built both sides of our wedding RSVP, from the
            illustrated invitation each guest opens to the list we use to plan
            the event.
          </p>
        </div>
        <div className="wrHero">
          <div className="wrMain">
            <img
              src={shot("desktop")}
              alt="Desktop invitation with the illustrated couple in a meadow"
            />
            <iframe
              inert
              title="Animated invitation preview"
              tabIndex={-1}
              src={app + "cover"}
            />
          </div>
          <img
            src={shot("mobile")}
            alt="Personalized Hebrew invitation on mobile"
          />
          <img src={shot("host")} alt="Host dashboard with sample responses" />
        </div>
        <div className="wrMeta">
          <p>
            <b>My role</b>Product design, illustration, motion and development
          </p>
          <p>
            <b>Scope</b>Responsive invitation and host tools
          </p>
          <p>
            <b>Stack</b>React, Vite, Firebase and Cloud Functions
          </p>
        </div>
      </header>
      <nav aria-label="Wedding case study">
        {chapters.map((c, i) => (
          <a
            href={"#wr" + i}
            key={c}
            aria-current={active === i ? "location" : undefined}
          >
            {c}
          </a>
        ))}
        <select
          aria-label="Jump to chapter"
          value={active}
          onChange={(e) =>
            document.getElementById("wr" + e.target.value)?.scrollIntoView()
          }
        >
          {chapters.map((c, i) => (
            <option key={c} value={i}>
              {c}
            </option>
          ))}
        </select>
      </nav>
      <section id="wr1">
        <div className="wrHead">
          <h2>One invitation can mean five seats</h2>
          <p>
            Guests need a quick way to reply. As hosts, we need to know who is
            coming and how many places to prepare. I linked each household’s
            reply to one invitation so guests can change their plans without
            creating duplicate entries.
          </p>
        </div>
        <div className="wrBar">
          <Tabs
            items={["Mobile", "Desktop"]}
            label="Guest preview"
            value={desktop}
            select={wide}
          />
          {resetButton}
        </div>
        <div className={"wrPair " + (desktop ? "wrDesktop" : "")}>
          <div className="wrViewport">
            <iframe
              key={version + "-" + rev}
              ref={guest}
              title="Try the Hebrew RSVP"
              src={app + "guest"}
            />
          </div>
          <div>
            <span className="eyebrow">Live host view · Sample data</span>
            <h3 aria-live="polite" dir="auto">
              {info}
            </h3>
            {desktop === 1 && (
              <p>
                On a narrow screen, scroll sideways to inspect the desktop
                layout.
              </p>
            )}
            <p>
              Choose a reply, then press the green save button. Watch the
              highlighted household and confirmed total below.
            </p>
            <button
              className="wrLink"
              onClick={() =>
                guest.current?.contentDocument
                  ?.getElementById("rsvp")
                  ?.scrollIntoView({ block: "center" })
              }
            >
              Jump to RSVP ↓
            </button>
            <iframe
              key={version}
              title="Host totals and linked invitation"
              src={app + "summary"}
              className="wrSummary"
            />
            <a className="wrLink" href="#wr4">
              Open full dashboard ↓
            </a>
          </div>
        </div>
        <small>
          Interactive Hebrew demo · Use fictional details only. Changes stay in
          this tab. Maps, gifts and external messaging are disabled.
        </small>
        <Gallery />
        <div className="wrHead">
          <h3>Keeping the choices in reach</h3>
          <p>
            Below 600px, clouds move beyond the edges so the names stay clear.
            The three painted choices share a single row with 6px gaps. On wide
            screens, I shift the couple 27px to balance the veil. The form stops
            growing at 600px, while the meadow fills the desktop.
          </p>
        </div>
        <div className="wrTokens">
          {["#fbf3df", "#385e2d", "#dc9da2", "#ffdf83", "#fff4dd"].map(
            (color, i) => (
              <div key={color}>
                <span style={{ backgroundColor: color }} />
                {["Paper", "Action", "Yes", "Maybe", "No"][i]}{" "}
                <small>{color}</small>
              </div>
            ),
          )}
        </div>
        <p>
          Gveret Levin gives the names a handwritten rhythm. Rubik keeps Hebrew
          labels and counts easy to scan. In the dashboard, green marks
          confirmed replies, gold marks tentative ones and rose marks declines.
          Every state also has a text label.
        </p>
      </section>
      <Artwork />
      <section id="wr4">
        <div className="wrHead">
          <h2>The host’s view</h2>
          <p>
            I separated the number of invitations from the number of people.
            Four status counts tell me who still needs a reminder. The fifth
            figure adds up confirmed adults and both groups of children.
          </p>
        </div>
        <div className="wrBar">
          <b>32 fictional invitations to start</b>
          {resetButton}
        </div>
        <p>
          Try searching for אביב or filtering by status. Scroll across the table
          to edit a record or select פתיחת הזמנה to open that household’s
          invitation above.
        </p>
        <iframe
          key={version}
          className="wrHost"
          title="Interactive host dashboard"
          src={app + "host"}
          loading="lazy"
        />
        <Gallery host />
      </section>
      <Technology />
      <section id="wr6" className="wrSplit">
        <img
          src={art("event-chuppah")}
          loading="lazy"
          alt="Painted garden wedding canopy"
        />
        <div>
          <span className="eyebrow">Reflection · Private application</span>
          <h2>Designing for a change of plans</h2>
          <p>
            The hardest reply to design was “maybe”. I wanted to let someone
            share an estimate without committing them to a seat. Keeping that
            estimate on the invitation and out of the confirmed count gave
            guests room to reconsider and gave us a reliable number to plan
            around.
          </p>
          <p>
            I took a similar approach to motion. The couple blinks quietly while
            people read. The flower opens only when there’s something worth
            celebrating.
          </p>
        </div>
      </section>
    </article>
  );
}

import { useState, useEffect, useRef } from "react";
import { Maximize, Minimize, RotateCcw } from "lucide-react";
import { assetUrl } from "./Projects";
import { Link } from "react-router-dom";

const studies = [
  [
    "Warm oven",
    "oven-v11-warm-light",
    "Open the door, then switch on the heat.",
    "A hinged door reveals the rack behind it. The light changes independently so you can check the oven in either position.",
  ],
  [
    "Gas stove",
    "popa-stove-v7",
    "Tap a burner or turn a mint knob.",
    "Each knob and its flame share a level. Change one while the other three keep burning.",
  ],
  [
    "Fruit cutting",
    "popa-fruit-cutting-v5",
    "Choose a fruit and press the cut button.",
    "The halves separate on impact. Try slow motion to see the timing of the bounce.",
  ],
  [
    "Dough transfer",
    "Popas_World_Dough_V16",
    "Start the transfer or scrub through it.",
    "Follow the changing outline as the dough leaves the bowl and settles on the board.",
  ],
  [
    "Cookie workshop",
    "popa-cookie-workshop-v5",
    "Pick a cutter below the board. Press it into a fresh patch of dough. The demo button also cuts a cookie.",
    "A valid cut leaves a hole behind and sends its matching cookie to the tray.",
  ],
  [
    "Milk jug",
    "milk-jug-v4",
    "Try the third button to pour.",
    "The stream needs to meet the lip of the jug throughout its rotation. Inspect the join in close-up.",
  ],
  [
    "Refrigerator",
    "popa-fridge-v7",
    "Open the fridge and adjust its speed.",
    "A moving door and a fixed interior create depth on a flat drawing.",
  ],
  [
    "Wooden pantry",
    "pantry-v3",
    "Open each door separately or both together.",
    "Mirrored hinges keep the panels aligned with the frame.",
  ],
  [
    "Window",
    "popa-window-v5",
    "Tap either shutter to change the view.",
    "The landscape stays still while the wooden frame changes perspective.",
  ],
  [
    "Kitchen storage",
    "popa-kitchen-v9",
    "Open a drawer and drag an item inside, or use the first button to reveal the storage.",
    "Drawer fronts mask the items behind them as the drawers move.",
  ],
  [
    "Mixing bowl",
    "popa-bowl-v3",
    "Switch the background or zoom in.",
    "Inspect the overlapping whisk, batter and ceramic rim at different scales.",
  ],
  [
    "Crack an egg",
    "popa-egg-v4",
    "Switch from the asset sheet to the cracking sequence.",
    "Separate shell pieces let the yolk fall between them.",
  ],
  [
    "Flour bag",
    "flour-opening-v8",
    "Compare closed, open and tilted poses.",
    "The folded paper changes shape before the whole bag rotates.",
  ],
  [
    "Sugar",
    "popa-sugar-v4.1",
    "Tear the corner, then hold the pour button or Space.",
    "The fill meter connects the length of a press to the quantity in the bowl.",
  ],
  [
    "Butter",
    "popa-butter-cutting-v1",
    "Tap the knife or the butter.",
    "A single knife stroke divides the block into separate pieces.",
  ],
  [
    "Piping bag",
    "popa-piping-v5",
    "Choose free piping and drag to draw, or use the second button for a demo.",
    "A continuous pointer path turns a hand movement into a trail of icing.",
  ],
];
const groups = [
  "Object",
  "Object",
  "Mechanic",
  "Mechanic",
  "Mechanic",
  "Mechanic",
  "Object",
  "Object",
  "Object",
  "Object",
  "Detail",
  "Mechanic",
  "Detail",
  "Mechanic",
  "Mechanic",
  "Mechanic",
];

// Preserve each standalone document. Add only a keyboard escape route and focus styling.
function Study({
  file,
  title,
  exit,
}: {
  file: string;
  title: string;
  exit: () => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [doc, setDoc] = useState("");
  const [status, setStatus] = useState("Loading study…");
  useEffect(() => {
    const controller = new AbortController();
    fetch(assetUrl("play/" + file + ".html"), { signal: controller.signal })
      .then(async (r) => {
        const html = await r.text();
        if (!r.ok || !html.includes("<svg")) throw Error();
        const keys = file.startsWith("popa-sugar")
          ? '<script>addEventListener("DOMContentLoaded",()=>{const pour=document.getElementById("pour");pour.onkeydown=e=>{if(["Enter"," "].includes(e.key)){e.preventDefault();start()}};pour.onkeyup=pour.onblur=()=>stop()})</script>'
          : "";
        setDoc(
          html.replace(
            /<html[^>]*>/i,
            (tag) =>
              tag +
              '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:"><style>:focus-visible{outline:3px solid #3042c0!important}</style><script>addEventListener("keydown",e=>{if(e.key==="Escape")parent.postMessage("exit-study","*")})</script>' +
              keys,
          ),
        );
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setStatus("Study unavailable. Check your connection and reset.");
      });
    return () => controller.abort();
  }, [file]);
  useEffect(() => {
    function listen(e: MessageEvent) {
      if (e.source === frame.current?.contentWindow && e.data === "exit-study")
        exit();
    }
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, [exit]);
  return (
    <div className="cp-frame">
      {status && <p role="status">{status}</p>}
      {doc && (
        <iframe
          ref={frame}
          title={title}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          srcDoc={doc}
          onLoad={() => setStatus("")}
        />
      )}
    </div>
  );
}
export default function PlayLab() {
  const [visible, load] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          load(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(panel.current!);
    return () => observer.disconnect();
  }, []);
  const [index, choose] = useState(0),
    [key, reset] = useState(0),
    [large, expand] = useState(false);
  const panel = useRef<HTMLDialogElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  const [title, file, hint, logic] = studies[index];
  function size(big: boolean) {
    const el = panel.current!;
    el.close();
    if (big) el.showModal();
    else el.show();
    expand(big);
    toggle.current?.focus({ preventScroll: true });
  }
  return (
    <section id="lab" className="cp-block">
      <div className="eyebrow">01 / Creative coding lab · Popa’s World</div>
      <h2>From illustration to interaction.</h2>
      <div className="cp-lab">
        <div>
          <div className="cp-picks">
            {studies.slice(0, 6).map(([name], i) => (
              <button
                key={name}
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <small>0{i + 1}</small>
                {name}
              </button>
            ))}
          </div>
          <label>
            All 16 studies
            <select value={index} onChange={(e) => choose(+e.target.value)}>
              {studies.map(([name], i) => (
                <option key={name} value={i}>
                  {groups[i]} · {name}
                </option>
              ))}
            </select>
          </label>
          <p>{logic}</p>
          <small>HTML · CSS · SVG · JavaScript</small>
          <br />
          <Link className="text-link" to="/work/popas-world">
            Explore the game ↗
          </Link>
        </div>
        <dialog
          open
          ref={panel}
          aria-label="Interactive workbench"
          onCancel={(e) => {
            e.preventDefault();
            size(false);
          }}
        >
          <div className="cp-row">
            <h3>{title}</h3>
            <button onClick={() => reset(key + 1)}>
              <RotateCcw size={16} /> Reset
            </button>
            <button
              ref={toggle}
              aria-label={large ? "Collapse" : "Expand"}
              onClick={() => size(!large)}
            >
              {large ? <Minimize /> : <Maximize />}
            </button>
          </div>
          <p aria-live="polite">
            {hint}{" "}
            <small>
              {index === 9
                ? "English controls."
                : "Original controls in Hebrew."}
            </small>
          </p>
          {visible ? (
            <Study
              key={file + key}
              title={title}
              file={file}
              exit={() => {
                if (large) size(false);
                else toggle.current?.focus();
              }}
            />
          ) : (
            <div style={{ height: 640 }} />
          )}
        </dialog>
      </div>
    </section>
  );
}

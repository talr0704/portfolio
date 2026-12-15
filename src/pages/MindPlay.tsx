import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  RotateCcw,
  Maximize2,
  Play,
} from "lucide-react";
import { assetUrl } from "../components/Projects";
import { projectImages } from "../data/projectImages";
import {
  mindplayRunning,
  mindplayProjects,
  mindplayAssets,
} from "../data/projects";
import "../styles/mind.css";

const base = assetUrl("mind/");
const shot = (name: string) => base + "shots/" + name + ".webp";
const design = (i: number) => assetUrl(projectImages.mindplay_code[i].src);
const chapters = [
  "Overview",
  "Product map",
  "Workspace",
  "Components",
  "Character",
  "Engineering",
  "Outcome",
];
type Panel = [string, string, string, string];
function Choices({
  values,
  index,
  onChange,
  label,
}: {
  values: string[];
  index: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <div className="mpChoices" role="group" aria-label={label}>
      {values.map((v, i) => (
        <button key={v} aria-pressed={index === i} onClick={() => onChange(i)}>
          {v}
        </button>
      ))}
    </div>
  );
}
function Screen({ src, title }: { src: string; title: string }) {
  return (
    <a
      className="mpScreen"
      href={src}
      target="_blank"
      rel="noreferrer"
      aria-label={"Enlarge " + title}
    >
      <img key={src} src={src} loading="lazy" alt={title} />
      <span>
        <Maximize2 size={14} /> Enlarge
      </span>
    </a>
  );
}
const roles: Panel[] = [
  [
    "Learner",
    "Where did I leave off?",
    "A learner can find a project by title, open its files and run it again. I kept those actions close to the work so the next lesson could start with the last saved idea.",
    shot("db"),
  ],
  [
    "Instructor",
    "How can I give everyone a starting point?",
    "An instructor can share a project with the class. Learners can experiment in a shared view and save their own copies. Teachers also have account tools for helping students get started.",
    shot("remix"),
  ],
  [
    "Manager",
    "Who has access?",
    "The management view separates student records from teacher accounts. Managers can inspect teacher projects and maintain accounts. These sample rows illustrate registration activity, not learning progress.",
    shot("admin"),
  ],
];
const map: Panel[] = [
  [
    "Sign in",
    "Choose a way in",
    "Google sign-in leads to a personal dashboard. A trial workspace also lets visitors try code temporarily and download it before registering.",
    shot("login"),
  ],
  [
    "Dashboard",
    "Find a project",
    "Search, sorting and folders narrow the list. The project type determines which editor mode opens next. Open My projects in the demo to try it.",
    shot("db"),
  ],
  [
    "Create",
    "Choose a starting point",
    "Start a Python or web project, or bring in a ZIP. The demo supports both languages with a local file library.",
    design(5),
  ],
  [
    "Editor",
    "Work across files",
    "Open a tab to edit a file. The image library sits in the same panel, so checking an asset name leaves the output in view.",
    shot("assets"),
  ],
  [
    "Run",
    "See what changed",
    "Run assembles the web files in a preview. Python takes a separate route through Skulpt, with console output or a Turtle canvas.",
    assetUrl(mindplayRunning.src),
  ],
  [
    "Share",
    "Pass on a snapshot",
    "Publishing writes a separate public version. A shared link leads to a project view where another learner can save a copy under their own account.",
    shot("remix"),
  ],
];
const states: Panel[] = [
  [
    "New project",
    "Start with a name",
    "I kept the title field and the primary action in one short dialog. The product also offers ZIP import.",
    shot("create"),
  ],
  [
    "New folder",
    "Group a set of ideas",
    "The folder dialog reuses the name, save and cancel pattern. A new folder becomes the current destination.",
    shot("folder"),
  ],
  [
    "No results",
    "Keep a route back",
    "A search with no matches leaves the query in view so the learner can revise it.",
    shot("empty"),
  ],
  [
    "Delete",
    "Confirm the target",
    "The dialog repeats the project name. The destructive action changes color and sits beside cancel.",
    shot("delete"),
  ],
  [
    "Asset library",
    "Check the filename",
    "The workspace switches from code to images without hiding the running program. Here the sprites belong to the maze project.",
    assetUrl(mindplayAssets.src),
  ],
  [
    "Original dashboard",
    "Recognize the work",
    "Project thumbnails give a visual cue alongside the title. Folder cards use a separate icon but share the familiar Open action.",
    assetUrl(mindplayProjects.src),
  ],
];
const versions: Panel[] = [
  [
    "Desk scene",
    "A welcome below the action",
    "The first layout puts a warm band behind the sign-in button and leaves the illustration at its own desk below.",
    design(0),
  ],
  [
    "Rounded panel",
    "A character at the edge",
    "The character now peeks around the side. A broad yellow capsule brings the invitation and button together.",
    design(2),
  ],
  [
    "Compact panel",
    "A tighter frame",
    "A finer border and smaller corner radius give the same elements a more compact silhouette.",
    design(3),
  ],
  [
    "Application",
    "A moving welcome",
    "In the implemented sign-in screen, the desk scene returns under the Google button. The character is a separate Lottie animation.",
    shot("login"),
  ],
];
function Panels({
  data,
  title,
  route = false,
}: {
  data: Panel[];
  title: string;
  route?: boolean;
}) {
  const [i, set] = useState(0);
  const [name, heading, copy, img] = data[i];
  return (
    <div className={route ? "mpPanels mpRoute" : "mpPanels"}>
      <Choices
        label={title}
        values={data.map((v) => v[0])}
        index={i}
        onChange={set}
      />
      <div className="mpPair">
        <div>
          <div className="mpTag">
            {title} / 0{i + 1}
          </div>
          <h3>{heading}</h3>
          <p>{copy}</p>
        </div>
        <Screen src={img} title={name} />
      </div>
    </div>
  );
}
type RobotWindow = Window & {
  act?: (name: string, part: string, facing: string) => void;
};
function Robot({
  action = "idle",
  part = "all",
  left = false,
}: {
  action?: string;
  part?: string;
  left?: boolean;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  function show() {
    const w = ref.current?.contentWindow as RobotWindow | null;
    w?.act?.(
      action === "idle" && matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "stop"
        : action,
      part,
      left ? "left" : "right",
    );
  }
  useEffect(show, [action, part, left]);
  return (
    <iframe
      className="mpBot"
      ref={ref}
      title="MindPlay character animation"
      tabIndex={-1}
      loading="lazy"
      src={base + "robot.html"}
      onLoad={show}
    />
  );
}
function Motion() {
  const names = [
    "Idle",
    "Wave",
    "Ponder",
    "Look around",
    "Nod",
    "Bounce",
    "Dance",
    "Talk",
    "Inspired",
    "Sway",
    "Desk",
    "Still",
  ];
  const acts = [
    "idle",
    "wave",
    "ponder",
    "lookAround",
    "nod",
    "bounce",
    "dance",
    "talk",
    "inspired",
    "floatWaveAndSway",
    "desk",
    "stop",
  ];
  const [pose, set] = useState(0),
    [layer, isolate] = useState(0),
    [left, turn] = useState(false),
    [replay, again] = useState(0);
  return (
    <section id="mp4">
      <div className="mpHead">
        <h2>Giving the robot a voice</h2>
        <p>
          I drew a character that could greet a learner, think through a problem
          and return to work. The desk scene places the robot in the same role
          as the person opening the editor.
        </p>
      </div>
      <div className="mpMotion">
        <div className="mpStage">
          <Robot
            key={replay}
            action={layer ? "split" : acts[pose]}
            left={left}
            part={["all", "all", "head", "body", "hand", "leg"][layer]}
          />
        </div>
        <div>
          <div className="mpTag">Motion lab / original assets</div>
          <h3>{layer ? "Inside the rig" : names[pose]}</h3>
          <Choices
            label="Play motion"
            values={names}
            index={layer ? -1 : pose}
            onChange={(n) => {
              set(n);
              isolate(0);
              again((r) => r + 1);
            }}
          />
          <p>
            Six SVG pieces move around individual pivots. Turning the robot
            swaps in a second set of drawings with different anchor points. The
            sign-in scene uses its own Lottie timeline.
          </p>
          <Choices
            label="Character layers"
            values={["Together", "Explode", "Head", "Body", "Hands", "Feet"]}
            index={layer}
            onChange={(n) => {
              isolate(n);
              set(11);
            }}
          />
          <button
            className="mpText"
            onClick={() => {
              turn(!left);
              if (pose === 10) set(11);
            }}
          >
            Face {left ? "right" : "left"} ↔
          </button>
        </div>
      </div>
      <details>
        <summary>View the original desk layers and motion frames</summary>
        <div className="mpArchive">
          <Screen
            src={design(8)}
            title="Chair, desk, laptop and character parts"
          />
          <Screen src={design(9)} title="Four frames of the coding scene" />
          <Screen src={design(10)} title="Wave animation study" />
          <Screen src={design(11)} title="Step animation study" />
        </div>
      </details>
    </section>
  );
}
const samples = [
  "Orbit club",
  "Pixel garden",
  "Ocean radio",
  "Neon spiral",
  "Pixel cat",
  "Catch the sun",
];
const pythonTips = [
  [
    "Change angle from 91 to 121 in main.py and press Run to reshape the spiral.",
    "Change angle",
  ],
  [
    "Change the fur color in main.py, then run the nested loops again.",
    "Recolor the cat",
  ],
  [
    "Tap the sun to score. Change radius from 32 to 18 and press Run for a smaller target.",
    "Change difficulty",
  ],
];
type WorkspaceView = Window & { changeExample?: () => void };
function Studio() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [key, reset] = useState(0),
    [view, set] = useState(3),
    [full, expand] = useState(false);
  function open(i: number) {
    const w = frame.current?.contentWindow;
    if (w)
      w.location.replace(
        base + (i === -2 ? "dashboard.html" : "editor.html?id=p" + i),
      );
  }
  function sync() {
    const url = new URL(frame.current!.contentWindow!.location.href);
    set(
      url.pathname.endsWith("dashboard.html")
        ? -2
        : url.searchParams.has("remix")
          ? -3
          : samples
              .map((_, i) => "p" + i)
              .indexOf(url.searchParams.get("id") || ""),
    );
  }
  useEffect(() => {
    if (!full) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") expand(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [full]);
  return (
    <section id="mp2">
      <div className="mpHead">
        <h2>Write it. Run it. Change it.</h2>
        <p>
          I put the files and the result side by side. A learner can change one
          value, predict the effect and run the project again while the relevant
          line is still visible.
        </p>
      </div>
      <div className={"mpConsole" + (full ? " mpFull" : "")}>
        <div className="mpTools">
          <button onClick={() => open(-2)} aria-pressed={view === -2}>
            My projects
          </button>
          <button aria-pressed={view >= 3} onClick={() => open(3)}>
            Python editor
          </button>
          <button aria-pressed={view >= 0 && view < 3} onClick={() => open(0)}>
            Web editor
          </button>
          <button onClick={() => reset((k) => k + 1)}>
            <RotateCcw size={15} /> Reset all
          </button>
          <button onClick={() => expand(!full)}>
            <Maximize2 size={15} /> {full ? "Close" : "Expand"}
          </button>
        </div>
        <div className="mpPrompt" aria-live="polite">
          {view >= 3 ? (
            <>
              <span>
                <b>Python · {samples[view]}</b> — {pythonTips[view - 3][0]}
              </span>
              <button
                onClick={() =>
                  (
                    frame.current?.contentWindow as WorkspaceView
                  )?.changeExample?.()
                }
              >
                <Play size={14} />
                {pythonTips[view - 3][1]}
              </button>
            </>
          ) : view === 0 ? (
            <>
              <span>
                Open <b>style.css</b>, replace <code>#312259</code> with{" "}
                <code>#cb4059</code> and press the green Run button.
              </span>
              <button
                onClick={() =>
                  (
                    frame.current?.contentWindow as WorkspaceView
                  )?.changeExample?.()
                }
              >
                <Play size={14} /> Try the color change
              </button>
            </>
          ) : view === -2 ? (
            "Choose Python or HTML to start a project, or open an existing one. Use שכפל to duplicate a card."
          ) : view === -3 ? (
            "You’re editing a local snapshot. Select שמור עותק to add a separate remix to My Projects."
          ) : (
            "Edit a file and press Run. Use שמור to save here, or שתף to preview the remix flow."
          )}
        </div>
        <iframe
          key={key}
          ref={frame}
          onLoad={sync}
          title="Interactive MindPlay Python and web editor and project dashboard"
          src={base + "editor.html?id=p3"}
        />
        <small>
          Portfolio sandbox · Python (Skulpt and Turtle) and web projects. Save
          lasts until reset or leaving this page. Switching projects discards
          unsaved edits. Share opens a local copy.
        </small>
      </div>
      <details className="mpGuide">
        <summary>Try a project from creation to remix</summary>
        <ol>
          <li>
            <b>Create</b> · In My projects, choose Python or HTML. Give the
            project a name, then edit the starter page.
          </li>
          <li>
            <b>Save</b> · Press <bdi>שמור</bdi> and return to My projects.
            Search for the title or use <bdi>בחירה</bdi> to move work into a
            folder.
          </li>
          <li>
            <b>Remix</b> · Open a card, select <bdi>שתף</bdi>, edit the shared
            version and press <bdi>שמור עותק</bdi>. Look for the new Remix card
            beside the original.
          </li>
        </ol>
      </details>
      <div className="mpHead mpGap">
        <h3>Six experiments in one editor</h3>
        <p>
          Explore loops, coordinates and events in Python, or edit a web project
          with HTML, CSS and JavaScript. These examples were made for the
          portfolio.
        </p>
      </div>
      <div className="mpSamples">
        {[3, 4, 5, 0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => {
              open(i);
              frame.current?.parentElement?.scrollIntoView({ block: "start" });
            }}
          >
            <img loading="lazy" src={shot("out" + i)} alt="" />
            <b>
              <span>
                <small>{i >= 3 ? "Python · Turtle" : "HTML · CSS · JS"}</small>
                {samples[i]}
              </span>
              <ArrowUpRight size={19} />
            </b>
          </button>
        ))}
      </div>
      <div className="mpPair mpGap">
        <div>
          <div className="mpTag">Python / original product</div>
          <h3>From coordinates to a maze</h3>
          <p>
            The Python runner uses Skulpt and a custom Turtle engine. Wall
            coordinates in the file become boundaries on the canvas. A learner
            can trace a misplaced wall back to the line that drew it.
          </p>
        </div>
        <Screen
          src={assetUrl(mindplayRunning.src)}
          title="Python maze running in the original workspace"
        />
      </div>
    </section>
  );
}
const tech = [
  [
    "Open",
    ["Sign in", "Resolve owner", "Read project", "Load files"],
    "The editor captures the requested project ID and waits for authentication. The private read uses the signed-in owner’s path. The file tabs are built from the returned code.",
    "const snap = await getDocFromServer(docRef(userId, projectId));",
    "js/projects.js",
  ],
  [
    "Edit & run",
    ["CodeMirror", "Active file", "Build HTML", "Preview"],
    "The change listener copies the current text into a file map. Run combines the HTML, styles, scripts and image references, then refreshes the output frame.",
    "if (activeFile) files[activeFile] = editor.getValue();",
    "editor.html",
  ],
  [
    "Save",
    ["Save button", "File snapshot", "Owner path", "Firestore"],
    "Save collects the title, file map and image metadata. The update targets the private project document and sets a server timestamp.",
    "await saveProject(target.uid, target.projectId, snapshot);",
    "editor.html",
  ],
  [
    "Images",
    ["Choose image", "Check name", "Storage", "File metadata"],
    "The interface checks image names for conflicts. Storage rules require the owner, an allowed image type and a maximum of 1 MiB. The project stores the resulting image reference.",
    "images: arrayUnion({ ...imageMeta, uploadedAt: new Date().toISOString() })",
    "js/projects.js",
  ],
  [
    "Remix",
    ["Private files", "Public snapshot", "Shared view", "New owner copy"],
    "A published snapshot is publicly readable. The rules check ownership of the referenced project for writes. Saving a remix creates a new editable copy for the signed-in recipient.",
    'const snap = await getDoc(doc(_db, "publicProjects", publicId));',
    "js/projects.js",
  ],
  [
    "AI",
    ["Python call", "Verify identity", "Cloud Function", "Gemini"],
    "The Python module passes the prompt to a Firebase HTTPS function. It verifies the ID token and provider, rejects anonymous callers and checks for a prompt before requesting a response.",
    "const prompt = req.body.prompt;",
    "ai/index.js",
  ],
] as const;
const runPath = [
  [
    "CodeMirror",
    "Editing a line",
    "A change event fires when the learner types. The highlighted file tab tells the editor which entry should change.",
    'editor.on("change", () => {',
    "style",
    16,
    22,
  ],
  [
    "Active file",
    "Keeping the edit",
    "The file map holds the new text while other files stay intact. It is still an unsaved change.",
    "if (activeFile) files[activeFile] = editor.getValue();",
    "style",
    10,
    37,
  ],
  [
    "Build HTML",
    "Collecting dependencies",
    "Run passes all the files to the preview builder. Referenced stylesheets and scripts are inlined and image names are resolved against the project library.",
    "buildHtmlPreview(files, editor.getValue(), projectImages)",
    "assets",
    42,
    20,
  ],
  [
    "Preview",
    "Replacing the output",
    "The resulting document replaces the contents of the preview frame. Running the project and persisting it are separate actions.",
    "htmlPreview.srcdoc = buildHtmlPreview(files, editor.getValue(), projectImages);",
    "ed0",
    76,
    50,
  ],
  [
    "Save",
    "Committing the snapshot",
    "Save submits a snapshot to the owner’s private document. The portfolio version keeps the snapshot in memory.",
    "await saveProject(target.uid, target.projectId, snapshot);",
    "ed0",
    95,
    12,
  ],
] as const;
function Walkthrough() {
  const [stage, pick] = useState(0);
  const [, title, body, fragment, image, x, y] = runPath[stage];
  return (
    <div className="mpWalk">
      <Choices
        label="Follow an edit"
        values={runPath.map((v) => v[0])}
        index={stage}
        onChange={pick}
      />
      <div className="mpTrace">
        <div className="mpAnnotated">
          <img
            src={shot(image)}
            alt="Original editor with the selected step marked"
            loading="lazy"
          />
          <span style={{ left: x + "%", top: y + "%" }}>{stage + 1}</span>
        </div>
        <div>
          <h3>{title}</h3>
          <p>{body}</p>
          <pre>
            <small>editor.html</small>
            <code>{fragment}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
function Engineering() {
  const [i, set] = useState(1),
    [role, choose] = useState(0),
    [q, ask] = useState(0);
  const [name, steps, description, snippet, file] = tech[i];
  return (
    <section id="mp5">
      <div className="mpHead">
        <h2>From design to development</h2>
        <p>
          I connected a JavaScript interface to two execution paths and a
          Firebase backend. I used AI-assisted development while implementing
          the workspace. The product also has its own Python module for asking
          questions.
        </p>
      </div>
      <div className="mpEngine">
        <Choices
          label="Implementation path"
          index={i}
          onChange={set}
          values={tech.map((t) => t[0])}
        />
        {i === 1 ? (
          <Walkthrough />
        ) : (
          <>
            <ol key={name}>
              {steps.map((s, j) => (
                <li key={s}>
                  <small>0{j + 1}</small>
                  {s}
                </li>
              ))}
            </ol>
            <div className="mpTrace">
              <p>{description}</p>
              <pre>
                <small>{file}</small>
                <code>{snippet}</code>
              </pre>
            </div>
          </>
        )}
      </div>
      <div className="mpColumns mpGap">
        <div>
          <div className="mpTag">Access model / verified permissions</div>
          <h3>Who can do what?</h3>
          <Choices
            label="Permissions"
            values={["Visitor", "Owner", "Teacher", "Manager"]}
            index={role}
            onChange={choose}
          />
          <p>
            {
              [
                "A visitor with the link can read a published snapshot. The trial workspace keeps work temporary and offers a download.",
                "A signed-in learner can manage their own projects and folders. Private document paths must match the authenticated user ID.",
                "Teacher and manager functions can list students and create student accounts. These roles do not automatically grant access to every private project.",
                "Manager-only functions list teachers and their projects and handle student renaming and removal. Role checks run in the backend.",
              ][role]
            }
          </p>
        </div>
        <div>
          <div className="mpTag">Python / simulated response</div>
          <h3>Ask from the program</h3>
          <Choices
            label="Example AI prompt"
            values={["Loops", "Coordinates"]}
            index={q}
            onChange={ask}
          />
          <pre>
            <code>
              import mindplay_ai{"\n"}print(mindplay_ai.ask("
              {q ? "What does x do?" : "Why use a loop?"}"))
            </code>
          </pre>
          <p>
            {q
              ? "The x coordinate sets the horizontal position. Keeping y fixed, try changing x from 0 to 50."
              : "A loop repeats an instruction. Try drawing four equal lines with a quarter turn after each one."}
          </p>
          <small>
            Illustrative prompts and fixed replies. No AI request is sent.
          </small>
        </div>
      </div>
    </section>
  );
}
export default function MindPlay() {
  const [active, set] = useState(0);
  useEffect(() => {
    function scroll() {
      set(
        chapters.reduce(
          (a, _, i) =>
            (document.getElementById("mp" + i)?.getBoundingClientRect().top ??
              999) < 130
              ? i
              : a,
          0,
        ),
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <article className="mp shell">
      <header id="mp0">
        <div className="mpHead">
          <div>
            <div className="mpTag">
              MindPlay / EdTech · Design & development
            </div>
            <h1>MindPlay Code</h1>
          </div>
          <div>
            <p>
              I led the design and development of a browser workspace where
              young programmers can write code, run a game and pick up their
              projects next lesson.
            </p>
            <a href="#mp2" className="mpCTA">
              Try the editor <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <div className="mpHero">
          <img
            src={shot("style")}
            alt="MindPlay Code editor with a stylesheet and a working robot project"
          />
          <img src={shot("db")} alt="Personal project library" />
          <Robot />
        </div>
        <div className="mpFacts">
          <div>
            <b>My role</b>Product and learning design, illustration, motion and
            implementation
          </div>
          <div>
            <b>For</b>Programming students, instructors and managers
          </div>
          <div>
            <b>Built with</b>JavaScript, CodeMirror, Skulpt, Firebase and Cloud
            Functions
          </div>
        </div>
      </header>
      <nav aria-label="MindPlay case study">
        {chapters.map((v, i) => (
          <a
            key={v}
            href={"#mp" + i}
            aria-current={active === i ? "location" : undefined}
          >
            {v}
          </a>
        ))}
        <select
          aria-label="Jump to chapter"
          value={active}
          onChange={(e) =>
            document.getElementById("mp" + e.target.value)?.scrollIntoView()
          }
        >
          {chapters.map((v, i) => (
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
      </nav>
      <section id="mp1">
        <div className="mpChallenge">
          <div>
            <div className="mpTag">The design challenge</div>
            <h2>
              How might we make programming feel like a creative playground
              rather than a complex technical task?
            </h2>
            <p>
              When an external provider ended its service, I initiated MindPlay
              Code. I wanted a student to be able to open yesterday’s work, make
              one change and see what it did without switching tools.
            </p>
          </div>
          <div className="mpDesk">
            <svg viewBox="0 0 480 480" aria-hidden="true">
              <g
                fill="#fffdf5"
                stroke="#523d22"
                strokeWidth="2"
                transform="translate(21 72) rotate(-7)"
              >
                <rect x="12" y="-10" width="111" height="76" rx="6" />
                <rect width="111" height="76" rx="6" />
                <path d="M0 18H111 M12 31h52m-41 11h62m-62 11h35m-46 11h40" />
                <circle cx="10" cy="9" r="3" fill="#ffb882" />
                <circle cx="21" cy="9" r="3" fill="#ffd63e" />
              </g>
              <g
                transform="translate(355 100) rotate(9)"
                stroke="#523d22"
                strokeWidth="2"
              >
                <rect width="98" height="84" rx="6" fill="#292637" />
                <path
                  d="M10 67h19V29h34v17h24M40 68h24"
                  fill="none"
                  stroke="#ffdb4d"
                  strokeWidth="4"
                />
                <circle cx="49" cy="47" r="5" fill="#ff8888" />
              </g>
              <path
                d="M126 48 Q235 -14 336 63"
                fill="none"
                stroke="#523d22"
                strokeDasharray="5 6"
                strokeWidth="2"
              />
              <path
                d="M334 52l5 14-16-2"
                stroke="#523d22"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <Robot action="desk" />
          </div>
        </div>
        <h2>One workspace, different needs</h2>
        <Panels title="Illustrative tasks" data={roles} />
        <div className="mpHead mpGap">
          <h2>Product map</h2>
          <p>
            A project connects the screens. A learner can begin with a blank
            file or someone else’s shared starting point, then return to a
            personal copy.
          </p>
        </div>
        <Panels title="Product path" data={map} route />
      </section>
      <Studio />
      <section id="mp3">
        <div className="mpHead">
          <h2>A familiar way in</h2>
          <p>
            I explored how much space the robot should occupy around the sign-in
            action. Compare the three studies with the implemented screen. The
            wordmark uses Instrument Sans, while Cascadia Code distinguishes
            code from interface labels.
          </p>
        </div>
        <Panels title="Sign-in studies" data={versions} />
        <div className="mpHead mpGap">
          <h2>Color with a job to do</h2>
          <p>
            I used warm panels to group the tools. The code itself sits on a
            quiet surface, with a separate color for the action learners repeat
            most often.
          </p>
        </div>
        <div className="mpTokens">
          {[
            ["#FEF7E2", "Page"],
            ["#FFD63E", "Primary action"],
            ["#BDA858", "Scroll handle"],
            ["#22C55E", "Green accent"],
          ].map(([c, t]) => (
            <div key={c} style={{ background: c }}>
              {t}
              <small>{c}</small>
            </div>
          ))}
        </div>
        <Panels title="Project states" data={states} />
        <details>
          <summary>
            Inspect the original project and folder dialog studies
          </summary>
          <div className="mpArchive">
            {[1, 4, 5, 6, 7].map((i) => (
              <Screen
                key={i}
                src={design(i)}
                title={projectImages.mindplay_code[i].alt}
              />
            ))}
          </div>
        </details>
      </section>
      <Motion />
      <Engineering />
      <section id="mp6">
        <div className="mpHead">
          <h2>Where the lesson meets the tool</h2>
          <p>
            An instructor can prepare a starting project and share it. In class,
            students can run it, compare results and save their own versions.
            Independent practice gives them another place to revisit the same
            concept.
          </p>
        </div>
        <div className="mpRelated">
          {[
            [
              "interactive-coding-exercises",
              "Interactive Coding Learning Experiences",
            ],
            [
              "instructor-onboarding",
              "Building a Technical Instructor Enablement Program",
            ],
          ].map(([url, v]) => (
            <Link key={url} to={"/work/" + url}>
              {v}
              <ArrowUpRight />
            </Link>
          ))}
          <a
            href="https://www.mindplay.co.il/programming-python/practiceinpython"
            target="_blank"
            rel="noreferrer"
          >
            Explore Python practice
            <ArrowUpRight />
          </a>
        </div>
        <div className="mpHead mpGap">
          <h2>What shipped</h2>
          <div>
            <p>
              I brought project management, a multi-file editor, two execution
              paths and sharing into one working product. Feedback from students
              and instructors informed how I refined finding, running and
              sharing projects.
            </p>
            <p>
              The design decision I’d keep is the visible connection between a
              line of code and its result. Next, I’d test where learners
              hesitate when moving from a shared example to a copy they own.
            </p>
            <a
              className="mpCTA"
              href="https://mindplay-programming.github.io/mindplay_code/dashboard.html"
              target="_blank"
              rel="noreferrer"
            >
              Visit MindPlay Code <ArrowUpRight size={16} />
            </a>
            <small> Live product · Sign-in may be required</small>
          </div>
        </div>
      </section>
    </article>
  );
}

import { Shot, Reel, Detail } from './Evidence'
import { useEffect, Suspense, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '../styles/coding.css'
import Studio, { Playground } from './Studio'
import { Contrast, Scene } from './StudyArt'
const formats = [
  [
    'Single choice',
    '◉ browser   ○ server',
    'Choose where a page appears. One decision isolates a misconception.',
    'Compare the option index.',
  ],
  [
    'True or false',
    '3 > 5   →   False',
    'Judge one claim about a condition before using it in a loop.',
    'Map the Boolean to one of two options.',
  ],
  [
    'Multiple selection',
    '☑ 2   ☐ 3   ☑ 4',
    'Pick every even value. Applying one rule repeatedly reveals omissions.',
    'Compare the entire selection set.',
  ],
  [
    'Ordering',
    '↕ send  ↕ read  ↕ reply',
    'Rearrange events to expose which operation depends on another.',
    'Compare the ordered lines.',
  ],
  [
    'Fill the gaps',
    '[ ? ]("Go")',
    'Recall a missing command while the surrounding syntax stays visible.',
    'Check accepted values for every blank.',
  ],
  [
    'Output prediction',
    '2 ** 3   →   ?',
    'Trace an expression mentally to distinguish powers from multiplication.',
    'Check the chosen output index.',
  ],
  [
    'Debugging',
    'prnt  →  print',
    'Repair a misspelling to practice reading closely.',
    'Compare normalized text to a reference solution.',
  ],
  [
    'Matching',
    'len  ↔  length',
    'Pair functions with their roles to distinguish similar commands.',
    'Check each selected pair.',
  ],
  [
    'Indentation',
    'if ready:\n    start()',
    'Shift a line to reveal which action depends on the condition.',
    'Compare the level of every line.',
  ],
  [
    'Code assembly',
    'SELECT [title] FROM [films]',
    'Place fragments into slots to practice grammar without typing overhead.',
    'Validate the pieces in each blank.',
  ],
]
function Chapter({
  id,
  label,
  title,
  children,
  theme = '',
}: {
  id: string
  label: string
  title: string
  children: ReactNode
  theme?: string
}) {
  return (
    <section id={id} className={theme}>
      <div className="shell">
        <span className="eyebrow">{label}</span>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}
function Demo({ name }: { name: string }) {
  return (
    <Suspense fallback={<p role="status">Loading exercise…</p>}>
      <Studio name={name} />
    </Suspense>
  )
}

const needs = [
  [
    'Copying a solution',
    'Reason about a loop',
    'Predict the last number before running it',
    'Compare the last line with the target of 5',
    'loop',
    87,
  ],
  [
    'Starting alone',
    'Break a problem into steps',
    'Edit one boundary in a working loop',
    'Run again and inspect the missing iteration',
    'off',
    60,
  ],
  [
    'English symbols',
    'Find punctuation on a keyboard',
    'Type parentheses with Shift',
    'Follow the key cue and check each character',
    'keys',
    43,
  ],
  [
    'Invisible syntax',
    'Recognize a block',
    'Move a statement inside the condition',
    'Compare the indentation of each line',
    'blocks',
    57,
  ],
  [
    'Execution order',
    'Trace cause and effect',
    'Reorder a POST request',
    'Check whether the route runs before the field is read',
    'post',
    61,
  ],
  [
    'Separate files',
    'Connect a form to Python',
    'Match the form name to the server lookup',
    'Check the submitted key and value separately',
    'form',
    34,
  ],
  [
    'Waiting for help',
    'Diagnose a mistake independently',
    'Revise an architecture answer',
    'Read the explanation and retry before advancing',
    'hit',
    87,
  ],
  [
    'Finishing early',
    'Extend a familiar skill',
    'Choose a mini project and combine commands',
    'Use the task criteria to check the result',
    'mini_projects',
    34,
  ],
  [
    'Practice at home',
    'Close gaps between lessons',
    'Repeat a short typing challenge',
    'Watch the correct character count change',
    'commands',
    63,
  ],
]
function Decisions() {
  const [n, set] = useState(0)
  const [, goal, act, check, id, y] = needs[n]
  return (
    <>
      <div className="decisions">
        <div>
          {needs.map(([name], i) => (
            <button key={name} aria-pressed={n === i} onClick={() => set(i)}>
              {name} <span>→</span>
            </button>
          ))}
        </div>
        <div key={n} className="appear" aria-live="polite">
          <b>0{n + 1} / Learning objective</b>
          <h3>{goal}</h3>
          <div className="thread">
            <p>{act}.</p>
            <p>{check}.</p>
          </div>
          <Detail
            id={String(id)}
            x={[4, 95, 45, 90, 62, 20, 55, 80, 50][n]}
            y={Number(y)}
          />
        </div>
        <Shot id={String(id)} label={String(act)} />
      </div>
    </>
  )
}
const paths = [
  ['Basics', '31', 'basics', 'Revisit a single command.'],
  ['Year 1', '10', 'projects_y1', 'Combine familiar instructions.'],
  ['Year 2', '2', 'projects_y2', 'Apply a sequence to a project.'],
  [
    'Year 3',
    '11',
    'projects_y3',
    'Trace data across files. One entry opens the film lab.',
  ],
  [
    'Mini projects',
    '2',
    'mini_projects',
    'Extend a lesson with an independent build.',
  ],
  [
    'Typing',
    '3 paths',
    'commands',
    'Practice keystrokes separately from the 56 challenges.',
  ],
]
function Tour() {
  const [n, set] = useState(0)
  const [title, count, id, note] = paths[n]
  return (
    <>
      <div className="duo">
        <Shot
          id="home"
          label="The original Hebrew menu reads right to left"
          active={n}
          choose={set}
          marks={[
            [78, 42],
            [55, 42],
            [32, 42],
            [78, 65],
            [55, 65],
            [32, 65],
          ]}
        />
        <div>
          {paths.map(([label], i) => (
            <button key={label} aria-pressed={n === i} onClick={() => set(i)}>
              {i + 1}　{label}
            </button>
          ))}
          <p aria-live="polite">
            <b>
              {title} · {count}
            </b>
            　{note}
          </p>
          <Shot id={id} label={title + ' · original practice menu'} />
        </div>
      </div>
      <div className="three inset">
        {[
          'In class|Complete the assigned challenge after a demonstration.',
          'At home|Choose a short refresher and repeat it at your own pace.',
          'Finished early?|Open a mini project while classmates finish the core task.',
        ].map((s, i) => (
          <div key={s}>
            <Detail
              id={['loop', 'commands', 'mini_projects'][i]}
              x={[7, 50, 76][i]}
              y={[57, 67, 31][i]}
            />
            <h3>{s.split('|')[0]}</h3>
            {s.split('|')[1]}
          </div>
        ))}
      </div>
    </>
  )
}
function Engine() {
  const [n, set] = useState(0)
  const types =
    'quiz trueFalse multiSelect order fill predictOutput debug match indent dragIntoCode'.split(
      ' ',
    )
  const [title, code, action, rule] = formats[n]
  return (
    <div className="inset">
      <h3>One question engine, ten ways to answer</h3>
      <p>
        I chose the response by skill and difficulty. Recognition needs a
        choice. Writing a condition demands control over every space.
      </p>
      {formats.map(([name], i) => (
        <button key={name} aria-pressed={n === i} onClick={() => set(i)}>
          {name}
        </button>
      ))}
      <div className="duo inset">
        <div aria-live="polite">
          <Shot
            id={'format' + n}
            label={
              title +
              ([1, 2].includes(n)
                ? ' · original renderer with new sample data'
                : ' · original question')
            }
          />
          <p>
            Practice idea　<code>{code}</code>
          </p>
          {action}
        </div>
        <div>
          Original dispatch · question-renderers.js
          <pre>
            {'case "' +
              types[n] +
              '":\n  render' +
              types[n][0].toUpperCase() +
              types[n].slice(1) +
              '(fb, root)\n  break'}
          </pre>
          {rule}
        </div>
      </div>
    </div>
  )
}
const tech = [
  [
    'HTML + CSS',
    'home',
    'Hebrew instructions flow right to left. Code retains its left-to-right reading order.',
    'index.html → category.html → challenge.html',
  ],
  [
    'JavaScript',
    'blocks',
    'A question type selects the renderer. The renderer builds controls and checks a response.',
    'fb.type → renderIndent → line levels',
  ],
  [
    'Python',
    'fixed',
    'Pyodide captures printed output in the browser. The exercise compares normalized text when it has a target.',
    'const out = pyodide.runPython(wrapped);',
  ],
  [
    'Typing',
    'typed',
    'The original counts correct actions per minute and correct actions as a share of attempts. A streak grows on completion.',
    'key input → target → accuracy + speed',
  ],
  [
    'Local history',
    'saved',
    'The editor restores work on this device. The film lab separately saves attempts and expected answers.',
    'editor.value = localStorage.getItem(key) ?? (ch.starter ?? "");',
  ],
  [
    'Reporting',
    'review',
    'After review, a learner could open a prefilled Google Form and submit it manually. This exhibit sends nothing.',
    'local history → review → prefill → manual submission',
  ],
]
function Stack() {
  const [n, set] = useState(0)
  const [name, id, body, snippet] = tech[n]
  return (
    <>
      <h3 className="inset">How the original platform worked</h3>
      <div className="duo">
        <div>
          {tech.map(([s], i) => (
            <button key={s} aria-pressed={n === i} onClick={() => set(i)}>
              {s}
            </button>
          ))}
          <h3>{name}</h3>
          <p>{body}</p>
          <pre>{snippet}</pre>
        </div>
        <Shot id={id} label={name + ' · original interface'} />
      </div>
      <Engine />
      <p>
        AI assisted development. Predefined checks evaluate practice answers,
        and Pyodide runs Python. Learners receive feedback from these rules.
      </p>
    </>
  )
}
const chapters = [
  ['top', 'Overview'],
  ['challenge', 'Challenge'],
  ['approach', 'Approach'],
  ['experiences', 'Experiences'],
  ['play', 'Interactive demo'],
  ['original-examples', 'Product'],
  ['movie', 'Technology'],
  ['assessment', 'Assessment'],
  ['impact', 'Reflection'],
]
function Index() {
  const [current, set] = useState('top')
  useEffect(() => {
    const nodes = chapters.map(([id]) => document.getElementById(id)!)
    function update() {
      set(
        nodes.reduce(
          (prev, node) =>
            node.getBoundingClientRect().top <= 110 ? node.id : prev,
          'top',
        ),
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <nav className="studyNav" aria-label="Case study">
      <div className="shell">
        {chapters.map(([id, name]) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={current === id ? 'location' : undefined}
          >
            {name}
          </a>
        ))}
        <select
          aria-label="Jump to section"
          value={current}
          onChange={(e) => (location.hash = e.target.value)}
        >
          {chapters.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </nav>
  )
}
const logic = [
  [
    'Choose',
    'onClick={() => set(a)}',
    'A click records the predicted number. Asking first makes the learner commit to a result.',
  ],
  [
    'Read',
    "const [answer, set] = useState('')",
    'The selected button supplies a string. Keeping the selection visible gives the learner a chance to reconsider.',
  ],
  [
    'Validate',
    "answer === '6'",
    'Check compares the choice with the expected answer. Multiplication happens first.',
  ],
  [
    'Explain',
    "ok ? 'Correct! ' : 'Try again. '",
    'The message explains which operation to perform first, even after an incorrect choice.',
  ],
  [
    'Revise',
    'onClick={() => check(false)}',
    'Choosing another number clears the old verdict. The learner can test a new prediction immediately.',
  ],
]
function Logic() {
  const [n, set] = useState(0)
  return (
    <div className="logic">
      <h3>Inside the prediction demo</h3>
      {logic.map(([x], i) => (
        <button key={x} aria-pressed={i === n} onClick={() => set(i)}>
          {i + 1} {x}
        </button>
      ))}
      <div className="duo inset" key={n}>
        <div className="sample appear">
          <pre>pairs = 2{'\n'}print(2 + pairs * 2)</pre>
          <span className={n < 2 ? 'lit' : ''}>8</span>
          <span className={n === 4 ? 'lit' : ''}>6</span>
          <span>4</span>
          <b className={n === 2 ? 'lit' : ''}>Check answer</b>
          <p className={n === 3 ? 'lit' : ''}>
            {n === 3
              ? 'Try again. Python multiplies before adding. Double 2, then add 2.'
              : n === 4
                ? '6 selected · ready to check'
                : '8 selected'}
          </p>
        </div>
        <div aria-live="polite">
          <b>Studio.tsx / {logic[n][0]}</b>
          <pre>{logic[n][1]}</pre>
          {logic[n][2]}
        </div>
      </div>
    </div>
  )
}
export default function Coding() {
  const [launch, openDemo] = useState({ index: -1 })
  return (
    <article id="top" className="coding">
      <Index />
      <header className="shell">
        <div>
          <Link to="/work">← All work</Link>
          <span className="eyebrow">
            MindPlay / Interactive Coding Learning Experiences
          </span>
          <h1>
            From copying code to <em>thinking like a programmer.</em>
          </h1>
          <p>
            I designed and built a self-paced programming platform for learners
            aged 8–16. I wanted them to predict what a line would do, test an
            idea and recover from a mistake without waiting for an instructor.
          </p>
          <a className="primary" href="#play">
            Try the interactive demo ↓
          </a>
          　<a href="#original-examples">Product tour ↓</a>
        </div>
        <div className="cover">
          <Shot hero id="home" label="Original platform · six entry points" />
          <Shot hero id="fixed" label="Python loop printing 1 through 5" />
          <Shot hero id="keys" label="Shift and number keys" />
        </div>
      </header>
      <div className="shell meta">
        <div>
          <b>My role</b>Learning Experience Designer &amp; Developer
          <br />
          End-to-end ownership
        </div>
        <div>
          <b>Scope</b>≈50–100 learners · ages 8–16
          <br />
          56 challenges · 10 question formats
          <br />7 lab stations · 3 typing paths
        </div>
        <div>
          <b>Responsibilities</b>Instructional design, UX/UI, frontend
          development, testing and rollout
        </div>
        <div>
          <b>Technology</b>HTML, CSS, JavaScript, Pyodide, browser storage and
          Google Forms
        </div>
      </div>
      <Chapter
        id="challenge"
        theme="sage"
        label="01 / The learning challenge"
        title="One classroom, different stopping points."
      >
        <div className="three classroom">
          {[
            'Reading the logic',
            'Writing the code',
            'Working at a different pace',
          ].map((t, i) => (
            <div key={t}>
              <Scene active={i === 2} variant={i} />
              <h3>{t}</h3>
              {
                [
                  'A copied solution could run perfectly while the learner still struggled to explain the output or follow a value across files.',
                  'Starting from a blank editor meant juggling English keys, syntax and indentation while trying to solve the problem.',
                  'Some learners waited for help or lacked a way to practice at home. Others finished early and needed a new challenge.',
                ][i]
              }
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="approach"
        label="02 / My design approach"
        title="What happens if I change one line?"
      >
        <Contrast />
        <h3>From a learning barrier to an interaction</h3>
        <Decisions />
      </Chapter>
      <Chapter
        id="experiences"
        theme="forest"
        label="03 / Learning formats"
        title="Six ways into practice."
      >
        <Playground launch={launch} />
      </Chapter>
      <Chapter
        id="original-examples"
        label="04 / Inside the product"
        title="Start where the learner is."
      >
        <Tour />
        <h3 id="python">Where did the last number go?</h3>
        <div className="duo">
          <Shot
            id="loop"
            label="Python · count up to five"
            notes={[
              'Read the goal before editing.',
              'Change one boundary in the starter code.',
              'Keep the target visible for comparison.',
              'Run the code to test the prediction.',
              'Compare the last number with 5.',
              'Use the verdict to decide what to change.',
            ]}
            marks={[
              [90, 27],
              [87, 56],
              [56, 72],
              [12, 73],
              [18, 89],
              [70, 78],
            ]}
          />
          <div>
            <p>
              Follow the same loop from its first run to the corrected output.
              Changing a single boundary makes the missing iteration easy to
              spot.
            </p>
            <Reel
              frames={[
                ['initial', 'Starter code'],
                ['editing', 'Boundary changed to 4'],
                ['running', 'Running Python in the browser'],
                ['off', 'Output stops at 4'],
                ['fixed', 'Corrected loop reaches 5'],
              ]}
            />
          </div>
        </div>
        <button onClick={() => openDemo({ index: 0 })}>Run Python ↑</button>
      </Chapter>
      <Chapter
        id="keyboard"
        theme="sage"
        label="04 / Programming literacy"
        title="Before the first line of code."
      >
        <p>
          Finding a bracket can interrupt a whole thought. I separated command
          recall, line structure and keyboard shortcuts so learners could
          practice each at their own pace.
        </p>
        <div className="three">
          {[
            ['commands', 'Commands · type a Python keyword'],
            ['code', 'Lines · preserve spaces and indentation'],
            ['keys', 'Symbols & shortcuts · locate Shift'],
          ].map(([id, label]) => (
            <Shot key={id} id={id} label={label} />
          ))}
        </div>
        <div className="duo inset">
          <Reel
            frames={[
              ['start', 'Follow the highlighted character'],
              ['wrong', 'A mismatch appears in red'],
              ['typed', 'The command is complete'],
            ]}
          />
          <div>
            <h3>One key at a time</h3>
            <p>
              The cursor shows where to look. A mismatch stays visible until the
              learner repairs it.
            </p>
            <button onClick={() => openDemo({ index: 5 })}>
              Try the symbol keyboard ↑
            </button>
          </div>
        </div>
      </Chapter>
      <Chapter
        id="movie"
        label="05 / Movie recommendation lab"
        title="Follow one choice across an application."
      >
        <div className="duo">
          <Shot id="entry" label="Lab entrance · blank demonstration" />
          <p className="lead">
            A learner chooses comedy. How does that one word travel from an HTML
            field to a list of films?
          </p>
        </div>
        <Demo name="movie" />
      </Chapter>
      <Chapter
        id="technology"
        theme="sage"
        label="06 / Development"
        title="What happens behind the screen?"
      >
        <Logic />
        <Stack />
      </Chapter>
      <Chapter
        id="assessment"
        label="07 / Feedback & assessment"
        title="What the score leaves out."
      >
        <div className="duo">
          <Reel
            frames={[
              ['miss', 'First choice · incorrect'],
              ['revise', 'Revised answer before checking'],
              ['hit', 'Correct · continue'],
              ['lab2', 'Next station unlocked'],
            ]}
          />
          <div>
            <h3>Progress and points answer different questions.</h3>
            <p>
              A correct answer opens the next station. Only the first attempt
              earns a point. Learners can keep working through a mistake without
              erasing it from the history.
            </p>
            <Shot
              id="review"
              label="Example history · synthetic learner, seven stations"
            />
          </div>
        </div>
        <div className="inset">
          <Demo name="score" />
        </div>
      </Chapter>
      <Chapter
        id="impact"
        theme="forest"
        label="08 / Classroom use"
        title="What I saw in the classroom."
      >
        <p>
          Approximately 50–100 learners aged 8–16 used the platform. I took the
          project from identifying needs through exercise design, interface
          development, testing, rollout and ongoing maintenance.
        </p>
        <div className="three">
          {[
            'Listen|Students and instructors described where practice stalled.',
            'Revise|I added exercises and interaction types, clarified feedback and fixed usability issues.',
            'Return to practice|I brought changes back to learners and used their responses to guide the next revision.',
          ].map((s, i) => (
            <div key={s}>
              <Detail
                id={['wrong', 'blocks', 'fixed'][i]}
                x={[50, 89, 97][i]}
                y={[65, 55, 58][i]}
              />
              <h3>
                0{i + 1}　{s.split('|')[0]}
              </h3>
              {s.split('|')[1]}
            </div>
          ))}
        </div>
        <h3>What I observed</h3>
        <p className="lead">
          In class, I saw learners work more independently and ask for less
          help. I noticed progress in typing and problem solving. Students and
          instructors shared positive feedback in conversation and in writing.
        </p>
        <small>
          These outcomes reflect observations and feedback gathered during the
          project's use. Historical quantitative records are no longer
          available, so the outcomes are presented qualitatively rather than as
          measured performance improvements.
        </small>
      </Chapter>
      <Chapter
        id="related"
        label="09   /   Reflection"
        title="Start with the skill."
      >
        <p>
          The key design decision was what to ask the learner to do. That choice
          shaped the interface I built, the answer I could evaluate and the
          guidance I could offer on the next attempt.
        </p>
        <p>
          Next, I would ask learners to explain a corrected answer in their own
          words. That would give an instructor something to examine alongside
          the attempt history.
        </p>
        <h3>
          I design learning experiences across technology, content, interaction,
          and people.
        </h3>
        {[
          ['Technology', 'MindPlay Code', 'mindplay-code'],
          [
            'Curriculum',
            'From Code to Learning Experience',
            'teen-software-development',
          ],
          [
            'People',
            'Technical Instructor Enablement',
            'instructor-onboarding',
          ],
          [
            'Interaction & assessment',
            'Interactive Coding Learning Experiences',
            '',
          ],
        ].map(([area, title, path]) => (
          <Link key={area} to={path ? '/work/' + path : '#top'}>
            {area}
            <b>
              {title} {path ? '↗' : '↑'}
            </b>
          </Link>
        ))}
        <p>
          These projects connect through my practice. The coding platform was an
          independent application with no technical integration with MindPlay
          Code.
        </p>
      </Chapter>
    </article>
  )
}

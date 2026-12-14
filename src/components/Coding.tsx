import { Shot, Reel, Detail } from './Evidence'
import { lazy, Suspense, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '../styles/coding.css'
const Studio = lazy(() => import('./Studio'))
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
      <div className="duo">
        <div>
          <h3>Copy the example</h3>
          <pre>
            {
              'points = 0\nwhile points < 5:\n    points += 1\n    print(points)'
            }
          </pre>
          Five lines of output can hide a guess.
        </div>
        <div>
          <h3>Change the stopping point</h3>
          <pre>{'while points < 4:    # What changes?'}</pre>Predict → edit →
          run → explain why 5 disappeared.
        </div>
      </div>
      <h3>Which difficulty is getting in the way?</h3>
      {needs.map(([name], i) => (
        <button key={name} aria-pressed={n === i} onClick={() => set(i)}>
          {name}
        </button>
      ))}
      <div className="duo inset">
        <div aria-live="polite">
          <span className="eyebrow">0{n + 1} / Learning objective</span>
          <h3>{goal}</h3>
          <div className="trace">
            {[
              'Tracing',
              'Decomposition',
              'Key location',
              'Scope',
              'Dependencies',
              'Data mapping',
              'Self-correction',
              'Transfer',
              'Recall',
            ]
              .slice(n, n + 1)
              .concat([
                String(act),
                [
                  'Python editor',
                  'Boundary test',
                  'Guided keyboard',
                  'Line controls',
                  'Ordering',
                  'Code gaps',
                  'Station retry',
                  'Project menu',
                  'Timed typing',
                ][n],
              ])
              .map((x) => (
                <span key={x}>{x}</span>
              ))}
          </div>
          <Detail
            id={String(id)}
            x={[4, 95, 45, 90, 62, 20, 55, 80, 50][n]}
            y={Number(y)}
          />
          <p>
            <b>Feedback</b>　{check}.
          </p>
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
export default function Coding() {
  return (
    <article id="top" className="coding">
      <header className="shell">
        <div>
          <Link to="/work">← All work</Link>
          <span className="eyebrow">Professional / MindPlay</span>
          <h1>Interactive Coding Learning Experiences</h1>
          <div className="lead">
            From copying code to thinking like a programmer.
          </div>
          <p>
            I designed and developed a self-paced platform where young
            programmers could test a prediction, repair a mistake and try again
            while the question was still fresh.
          </p>
          <a className="primary" href="#play">
            Try the exercises ↓
          </a>{' '}
          <a href="#original-examples">Product tour ↓</a>
        </div>
        <div className="cover">
          <Shot hero id="home" label="Original platform · six entry points" />
          <img
            src={import.meta.env.BASE_URL + 'practice-examples/fixed.png'}
            alt="Python loop printing 1 through 5"
          />
          <img
            src={import.meta.env.BASE_URL + 'practice-examples/keys.png'}
            alt="Keyboard with highlighted Shift and number keys"
          />
        </div>
      </header>
      <div className="shell stats">
        {[
          '≈50–100|students',
          '8–16|ages',
          '56|coding challenges',
          '10|question formats',
          '7|lab stations',
          '3|typing paths',
        ].map((x) => (
          <div key={x}>
            <strong>{x.split('|')[0]}</strong>
            {x.split('|')[1]}
          </div>
        ))}
      </div>
      <div className="shell meta">
        <div>
          <b>Role</b>Learning Experience Designer & Developer
          <br />
          End-to-End Ownership
        </div>
        <div>
          <b>Disciplines</b>Instructional Design, Interaction Design, Learning
          Technologies, UI/UX Design, Frontend Development
        </div>
        <div>
          <b>Technology</b>HTML, CSS, JavaScript, Pyodide, Google Forms
        </div>
        <div>
          <b>Audience</b>Young programming learners, ages 8–16. Tasks varied by
          level.
        </div>
      </div>

      <Chapter
        id="challenge"
        theme="sage"
        label="01 / Instructional design"
        title="What happens if I change one line?"
      >
        <Decisions />
      </Chapter>
      <Chapter
        id="original-examples"
        label="02 / Product tour"
        title="Six ways into practice."
      >
        <Tour />
      </Chapter>
      <Chapter
        id="play"
        theme="forest"
        label="03 / Interaction studio"
        title="Try the work of a learner."
      >
        <p>
          Open any image for the original Hebrew interface. The English
          exercises alongside it are working adaptations for this portfolio.
        </p>
        <div className="duo">
          <Shot
            id="loop"
            label="Python · count up to five"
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
            <h3>Where did the last number go?</h3>
            <p>
              ① Read the task. ② Edit the loop. ③ Check the target. ④ Run. ⑤
              Read the output. ⑥ Use the verdict to revise.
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
        <div className="paper inset" id="python">
          <Demo name="python" />
        </div>
        <Demo name="play" />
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
            <Demo name="keys" />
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
        id="assessment"
        label="06 / Feedback & assessment"
        title="What did the second try reveal?"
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
        <Demo name="score" />
      </Chapter>
      <Chapter
        id="technology"
        theme="sage"
        label="07 / Development"
        title="What happens behind the screen?"
      >
        <Stack />
      </Chapter>
      <Chapter
        id="impact"
        theme="forest"
        label="08 / Classroom use"
        title="Practice shaped by feedback."
      >
        <p>
          I took the project from identifying needs through exercise design,
          interface development, testing, rollout and ongoing maintenance.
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

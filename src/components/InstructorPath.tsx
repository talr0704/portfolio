import { useState, useEffect } from 'react'
import { Room } from './Faculty'
import { Sample, Seminar, Outcome } from './InstructorArt'
import { assetUrl } from './Projects'
const links = [
  ['scope', 'Overview'],
  ['analysis', 'Instructor needs'],
  ['change', 'Onboarding'],
  ['lifecycle', 'Journey'],
  ['resources', 'Materials'],
  ['platform', 'Teaching practice'],
  ['demo', 'Technical learning'],
  ['assessment', 'Readiness'],
  ['improve', 'Improvement'],
  ['impact', 'Impact'],
]
export function Guide() {
  const [id, set] = useState('scope')
  useEffect(() => {
    const targets = links.map(([k]) => document.getElementById(k)!)
    function locate() {
      set(
        targets.reduce(
          (last, node) =>
            node.getBoundingClientRect().top <= 108 ? node.id : last,
          'scope',
        ),
      )
    }
    locate()
    window.addEventListener('scroll', locate, { passive: true })
    return () => window.removeEventListener('scroll', locate)
  }, [])
  return (
    <nav aria-label="Explore the case study">
      {links.map(([key, label]) => (
        <a
          key={key}
          href={'#' + key}
          aria-current={key === id ? 'location' : undefined}
        >
          {label}
        </a>
      ))}
      <select
        aria-label="Case study section"
        value={id}
        onChange={(e) => (location.hash = e.target.value)}
      >
        {links.map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
    </nav>
  )
}
export function Overview() {
  return (
    <div className="brief">
      <div>
        <strong>21–30</strong>computer science students teaching children to
        program
      </div>
      <div>
        <b>My role</b>I designed and delivered the training, assessed teaching
        practice and managed ongoing support.
      </div>
      <div>
        <b>Program design</b>Seven sources informed the needs analysis. I
        developed eight resource types and used six assessment methods.
      </div>
      <div>
        <b>Learning formats</b>Google Slides and Docs for preparation, MindPlay
        Code for programming practice and Zoom for individual and group
        training.
      </div>
    </div>
  )
}
function Trial() {
  const [code, edit] = useState('for i in range(3):\n    print(i)'),
    [out, write] = useState('0\n1\n2')
  function trace() {
    const match = code
      .trim()
      .match(/^for i in range\(([1-6])\):\n +print\(i\)$/)
    write(
      match
        ? Array.from({ length: +match[1] }, (_, i) => i).join('\n')
        : 'Use range(1) to range(6) and indent print(i) on the next line.',
    )
  }
  return (
    <div className="trial">
      <label>
        Loop rehearsal · edit the limit (1–6)
        <textarea
          aria-label="Loop rehearsal"
          rows={2}
          value={code}
          onChange={(e) => {
            edit(e.target.value)
            write('Ready')
          }}
          spellCheck={false}
        />
      </label>
      <button onClick={trace}>Trace loop</button>
      <button
        onClick={() => {
          edit('for i in range(3):\n    print(i)')
          write('0\n1\n2')
        }}
      >
        Reset
      </button>
      <pre aria-live="polite">
        Output{'\n'}
        {out}
      </pre>
      <small>Portfolio simulation for this loop only.</small>
    </div>
  )
}
export function Situations() {
  return (
    <div className="situations">
      <div>
        <div>
          <small>01 / Technical competence</small>
          <h3>Solve the task</h3>
          <p>
            An unexpected result can interrupt a lesson. I gave instructors
            examples and coding exercises to work through independently, so they
            could trace the output and fix mistakes before class.
          </p>
        </div>
        <Trial />
      </div>
      <div>
        <Seminar />
        <div>
          <small>02 / Instructional competence</small>
          <h3>Explain the idea</h3>
          <p>
            A child might follow the steps without seeing what repeats. I
            modeled a familiar example on video. Instructors could replay it,
            rehearse in a group and ask a learner to predict the next step.
          </p>
          <a href="#demo">Explore the cookie analogy ↓</a>
        </div>
      </div>
      <div>
        <div>
          <small>03 / Professional readiness</small>
          <h3>Lead a class</h3>
          <p>
            Preparing alone leaves a question open. Can the instructor guide a
            group through the task? I combined independent preparation with
            supervised teaching and feedback to identify where more practice was
            needed.
          </p>
          <a href="#assessment">See the readiness criteria ↓</a>
        </div>
        <Outcome />
      </div>
    </div>
  )
}
const tools = [
  [
    'Google Slides',
    'Review a concept',
    'I paired technical ideas with visual explanations that instructors could revisit after group training.',
    'Carry the example into the lesson plan.',
  ],
  [
    'Google Docs',
    'Plan the lesson',
    'I organized written guidance, templates and references around the steps an instructor would need in class.',
    'Use the plan to rehearse the student project.',
  ],
  [
    'MindPlay Code',
    'Rehearse the project',
    'I built the programming environment instructors and students used. Running the same project helped instructors anticipate questions about what appeared on screen.',
    'Bring a difficult step to a live session.',
  ],
  [
    'Zoom',
    'Teach and discuss',
    'I coached instructors individually and in groups. We could rehearse an explanation and identify one teaching decision to revisit.',
    'Return to the demonstration or plan for another attempt.',
  ],
]
export function Workspace() {
  const [n, set] = useState(0)
  return (
    <div className="workspace">
      <div className="stations">
        {tools.map(([t, a], j) => (
          <button key={t} aria-pressed={j === n} onClick={() => set(j)}>
            <b>
              0{j + 1}　{t}
            </b>
            {a}
          </button>
        ))}
        <div className="centerScene" key={n}>
          {n === 3 ? <Seminar /> : <Room n={n === 2 ? 1 : 0} />}
        </div>
      </div>
      <div className="toolDetail" aria-live="polite" key={n}>
        <small>{tools[n][0]}</small>
        <h3>{tools[n][1]}</h3>
        {n === 2 ? (
          <a href="#platform">
            <img
              loading="lazy"
              src={assetUrl('instructor-dino/teach.png')}
              width="1896"
              height="813"
              alt="See the original Dinosaur editor in the walkthrough below"
            />
          </a>
        ) : n === 3 ? (
          <Sample n={5} />
        ) : (
          <Sample n={n} />
        )}
        <small>
          {n === 2
            ? 'Original screenshot · explore below'
            : 'Illustrative training material'}
        </small>
        <p>{tools[n][2]}</p>
        <b>→ {tools[n][3]}</b>
      </div>
    </div>
  )
}

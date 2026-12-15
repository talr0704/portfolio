import { Room } from './Faculty'
import { Research, Sample, Biscuit } from './InstructorArt'
import { useEffect, useState, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

import { assetUrl } from './Projects'
import { cycle, evidence, scenes } from '../data/instructor'

export function Switch({
  labels,
  value,
  onChange,
  label,
}: {
  labels: string[]
  value: number
  onChange: (n: number) => void
  label: string
}) {
  return (
    <div className="pick" role="group" aria-label={label}>
      {labels.map((l, i) => (
        <button
          type="button"
          key={l}
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
export function Explorer({ kind }: { kind: 'sources' | 'cycle' | 'support' }) {
  const [i, set] = useState(0)
  const items =
    kind === 'cycle' ? cycle : kind === 'sources' ? evidence : scenes
  const response = [
    'Troubleshooting documentation',
    'Individual coaching or teaching rehearsal',
    'Recorded demonstrations',
    'Visual lesson plans',
    'Educational infographics',
    'Review alongside classroom observations',
    'Instructor checklists',
  ]
  const names =
    kind === 'cycle'
      ? ['Instructor activity', 'Purpose', 'Resources', 'Competency']
      : kind === 'sources'
        ? ['What it can reveal', 'Possible design decision']
        : [
            'Illustrative situation',
            'Individual support',
            'Possible resource revision',
          ]
  return (
    <div className={'explorer explore-' + kind}>
      <div role="group" aria-label={kind} className="track">
        {items.map(([s], j) => (
          <button key={s} aria-pressed={i === j} onClick={() => set(j)}>
            {kind === 'sources' ? (
              <Research n={j} />
            ) : kind === 'cycle' ? (
              j === 2 || j === 3 ? (
                <Room n={j - 1} />
              ) : (
                <Sample n={[7, 2, 0, 0, 6, 1][j]} />
              )
            ) : null}
            <span>
              0{j + 1} · {s}
            </span>
            {kind === 'cycle' && <small>{items[j][1]}</small>}
            {kind === 'sources' && (
              <i>
                {
                  [
                    'Missing step?',
                    'Code or delivery?',
                    'From talk to task',
                    'Find the next cue',
                    'Make it concrete',
                    'Check context',
                    'Shared preparation',
                  ][j]
                }
              </i>
            )}
          </button>
        ))}
      </div>
      {kind === 'sources' && (
        <small>
          Illustrative evidence wall · reconstructed notes and possible
          responses, with no original records or quotations.
        </small>
      )}
      {kind === 'support' && (
        <div className="coaching" key={i}>
          <Room n={i === 1 ? 1 : 0} />
          <Sample n={[6, 3, 7][i]} />
        </div>
      )}
      <div aria-live="polite" className="interpret">
        <div key={i}>
          {kind !== 'support' && (
            <div className="interpretArt">
              {kind === 'cycle' ? (
                <Room n={[0, 0, 1, 2, 2, 1][i]} />
              ) : (
                <Sample n={[6, 4, 2, 1, 3, 7, 7][i]} />
              )}
            </div>
          )}
          <div>
            <p className="eyebrow">
              {kind === 'sources'
                ? 'From evidence to a design choice'
                : kind === 'cycle'
                  ? 'Continuing development'
                  : 'Personalized guidance'}
            </p>
            <h3>{items[i][0]}</h3>
            {names.map((name, j) => (
              <p key={name}>
                <b>{name}</b> {items[i][j + 1]}
              </p>
            ))}
            {kind === 'sources' && (
              <p>
                <b>Training response</b> {response[i]}
              </p>
            )}
            {kind === 'cycle' && (
              <button className="inklink" onClick={() => set((i + 1) % 6)}>
                Next · {cycle[(i + 1) % 6][0]} →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const views = [
  {
    name: 'Prepare',
    heading: 'Rehearse the student project',
    file: 'prepare',
    width: 400,
    height: 243,
    alt: 'Dinosaur 364 in My Projects with the Hebrew Open control below the project title.',
    caption:
      'Original dashboard detail. The steps after opening the project are a suggested rehearsal.',
    purpose: 'Establish what a learner should see before teaching the code.',
    marks: [
      [50, 14, 48, 43],
      [15, 84, 27, 62],
    ],
    steps: [
      [
        'Choose the upcoming project',
        'Find the dinosaur thumbnail and confirm the project title, דינו 364. The matching title appears in the editor.',
      ],
      [
        'Open the project',
        'פתח means Open. Review the jump handler, then run the project.',
      ],
      [
        'Rehearse the demonstration',
        'Press Space on the ground and again in midair. Predict which press should initiate a jump.',
      ],
    ],
  },
  {
    name: 'Teach',
    heading: 'Trace a key press to the screen',
    file: 'teach',
    width: 1896,
    height: 813,
    alt: 'The jump function, Space binding and a dinosaur in midair in the game preview.',
    caption:
      'Original editor and game preview. The numbered reading order follows program behavior.',
    purpose: 'Ask why the dinosaur cannot start a second jump in midair.',
    marks: [
      [21, 70, 28, 75],
      [11, 37, 28, 34],
      [22, 49, 33, 46],
      [22, 56, 32, 60],
      [58, 31, 67, 21],
    ],
    steps: [
      [
        'Bind the key · 60',
        'The program registers jump as the handler for Space. A key event invokes the function.',
      ],
      [
        'Enter the function · 52–53',
        'jump() declares is_jump global so the handler can update the shared flag.',
      ],
      [
        'Check the condition · 55',
        'The body runs only when is_jump == "no". Another press during a jump skips it.',
      ],
      [
        'Update movement state · 56–57',
        'dino.y_place = 6 sets the starting vertical motion. The flag switches to "yes". The game loop applies motion and gravity over time.',
      ],
      [
        'Observe the preview',
        'The dinosaur is above the ground. Ask learners to connect that frame to the condition and the changing state.',
      ],
    ],
  },
  {
    name: 'Improve',
    heading: 'Read an error in two languages',
    file: 'improve',
    width: 1906,
    height: 817,
    alt: 'AttributeError for height in the output, with line 36 highlighted and high selected on line 32.',
    caption:
      'The Hebrew explanation gives beginners a starting point. The original Python message preserves the exact attribute and line number for diagnosis.',
    purpose:
      'Compare the definition with the failing reference before editing.',
    marks: [
      [63, 79, 58, 91],
      [81, 71, 86, 59],
      [36, 71, 43, 77],
      [10, 55, 18, 48],
    ],
    steps: [
      [
        'Start with the output',
        'AttributeError tells us that Python could not find the requested attribute on this Turtle object.',
      ],
      [
        'Locate the failure · 36',
        'The Hebrew heading identifies line 36. The editor highlights that expression in pink.',
      ],
      [
        'Identify the missing name',
        'The calculation reads dino.height. The error names height as missing.',
      ],
      [
        'Compare the definition · 32',
        'The earlier assignment is dino.high = 64. Python treats high and height as different names.',
      ],
      [
        'Try a consistent name',
        'One possible correction is dino.height = 64 on line 32. Check other references and rerun to verify. This change has not been tested here.',
      ],
    ],
  },
]
function Annotated({
  i,
  marked = true,
  active = -1,
}: {
  i: number
  marked?: boolean
  active?: number
}) {
  const v = views[i]
  return (
    <span className={'evidenceImage shot' + i}>
      <img
        loading="lazy"
        src={assetUrl('instructor-dino/' + v.file + '.png')}
        alt={v.alt}
        width={v.width}
        height={v.height}
      />
      {marked && (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {v.marks.map(([x, y, a, b], j) => (
              <line
                key={j}
                x1={x}
                y1={y}
                x2={a}
                y2={b}
                stroke={j === active ? '#a03d1d' : '#263b30'}
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {active >= 0 && (
            <span
              className="locator"
              style={{
                left: v.marks[active][0] + '%',
                top: v.marks[active][1] + '%',
              }}
            />
          )}
          {v.marks.map(([, , a, b], j) => (
            <span
              className={j === active ? 'pin selected' : 'pin'}
              data-index={j + 1}
              aria-hidden="true"
              key={j}
              style={{ left: a + '%', top: b + '%' }}
            ></span>
          ))}
        </>
      )}
    </span>
  )
}
export function Platform() {
  const [i, set] = useState(0),
    [zoom, resize] = useState(false),
    [marked, mark] = useState(true)
  const [step, focus] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const v = views[i]
  return (
    <div className="mp">
      <Switch
        label="Instructor activity"
        labels={views.map((x) => x.name)}
        value={i}
        onChange={(j) => {
          set(j)
          focus(0)
        }}
      />
      <div className={'walk walk' + i} key={i}>
        <figure>
          <button
            className="mp-open"
            onClick={() => dialog.current?.showModal()}
            aria-label={'Expand ' + v.name + ' screenshot'}
          >
            <Annotated i={i} active={Math.min(step, v.marks.length - 1)} />
            <u>Expand {v.name} screenshot +</u>
          </button>
          <figcaption>{v.caption}</figcaption>
        </figure>
        <div className="walkText">
          <h3>{v.heading}</h3>
          <p>
            <b>Learning goal　</b>
            {v.purpose}
          </p>
          <div className="walkChoices">
            {v.steps.map(([title], j) => (
              <button
                key={title}
                aria-pressed={j === step}
                onClick={() => focus(j)}
              >
                {j < v.marks.length ? j + 1 : '→'}　{title}
              </button>
            ))}
          </div>
          <div className="focusNote" aria-live="polite" key={step}>
            <div>
              <b>{v.steps[step][0]}</b>
              <p>{v.steps[step][1]}</p>
              {i === 2 && (
                <p>
                  <b>In learner language　</b>
                  {
                    [
                      'The program asked the dinosaur for something it could not find.',
                      'The message points us to line 36. Let’s see which name the code uses there.',
                      'The program asked for height. Where did we give the dinosaur its height?',
                      'We saved it as high. Python looks for exactly the name we wrote.',
                      'Use one spelling throughout, then run again and see what changes.',
                    ][step]
                  }
                </p>
              )}
            </div>
            {i !== 0 && (
              <div>
                <small>Detail from the original screen</small>
                <div
                  className="lens"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      'url(' +
                      assetUrl('instructor-dino/' + v.file + '.png') +
                      ')',
                    backgroundSize:
                      i === 2 && step === 0 ? '320% auto' : '225% auto',
                    backgroundPosition: (i === 1
                      ? ['0% 77%', '0% 33%', '0% 49%', '0% 56%', '62% 23%']
                      : ['75% 85%', '100% 75%', '3% 78%', '0% 56%', '0% 56%'])[
                      step
                    ],
                  }}
                />
                {i === 2 && (
                  <code>
                    {
                      [
                        'AttributeError · height · line 36',
                        'שגיאת מאפיין (שורה 36)',
                        '36　dino.height',
                        '32　dino.high = 64',
                        'Proposed　dino.height = 64',
                      ][step]
                    }
                  </code>
                )}
              </div>
            )}
          </div>
          <button
            className="inklink"
            disabled={!step}
            onClick={() => focus(step - 1)}
          >
            ← Back
          </button>
          <button
            className="inklink"
            onClick={() => focus((step + 1) % v.steps.length)}
          >
            {step === v.steps.length - 1 ? 'Start again' : 'Next step →'}
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        onClose={() => {
          resize(false)
          mark(true)
        }}
        aria-label={v.name + ' screenshot'}
      >
        <div className="mp-controls">
          <strong>{v.name}</strong>
          <button onClick={() => mark(!marked)}>
            {marked ? 'Hide notes' : 'Show notes'}
          </button>
          <button onClick={() => resize(!zoom)}>
            {zoom ? 'Fit image' : 'Zoom in'}
          </button>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <div
          className={'mp-pan' + (zoom ? ' enlarged' : '')}
          tabIndex={0}
          role="region"
          aria-label="Screenshot detail"
        >
          <Annotated i={i} marked={marked} />
        </div>
      </dialog>
    </div>
  )
}

export function Loop() {
  const [body, highlight] = useState(false)
  const [mode, M] = useState(1),
    [n, N] = useState(4),
    [step, S] = useState(0),
    [running, R] = useState(false),
    [answer, A] = useState(-1)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!running) return
    const t = setTimeout(
      () => {
        highlight(!body)
        if (!body) {
          S(step + 1)
          if (step + 1 === n) R(false)
        }
      },
      body ? 550 : 400,
    )
    return () => clearTimeout(t)
  }, [running, n, step, body])
  const reset = () => {
    R(false)
    S(0)
    highlight(false)
    A(-1)
  }
  return (
    <div className={'loop mode' + mode}>
      <Switch
        label="Explanation mode"
        labels={[
          'Technical explanation',
          'Visual explanation',
          'Teaching approach',
        ]}
        value={mode}
        onChange={(j) => {
          reset()
          M(j)
        }}
      />
      <div className="loopgrid">
        <div>
          <label>
            Repetitions <strong>{n}</strong>
            <input
              aria-label="Repetitions"
              type="range"
              min="1"
              max="6"
              value={n}
              onChange={(e) => {
                reset()
                N(+e.target.value)
              }}
            />
          </label>
          <div className="editorTitle">Python　/　greetings.py</div>
          <pre>
            <code>
              <span className={!body ? 'line' : ''}>
                <em>for</em> i <em>in</em> range({n}):
              </span>
              {'\n'}
              <span className={body ? 'line' : ''}>
                {'    '}
                print(<em>"Hello!"</em>)
              </span>
            </code>
          </pre>
          <button
            className="run"
            onClick={() => {
              highlight(!!reduce)
              S(reduce ? n : 0)
              R(!reduce)
            }}
            disabled={running}
          >
            Run loop
          </button>
          <button onClick={reset}>Reset</button>
          <output>
            Iteration {step} / {n}{' '}
            {body && step > 0 ? ' · i = ' + (step - 1) : ''}{' '}
            {step === n ? '· Complete' : running ? '· Running' : '· Ready'}
          </output>
        </div>
        <div>
          <p>
            {mode === 0
              ? 'Python assigns i each integer from 0 through ' +
                (n - 1) +
                '. The indented print runs once for each value.'
              : mode === 1
                ? 'Imagine setting out one cookie per plate. Each cookie stands for one printed greeting.'
                : 'Start with the plates. Ask the learner to predict the output before pressing Run.'}
          </p>
          {mode !== 0 && (
            <div
              className={'plates count' + n}
              aria-label={step + ' cookies on ' + n + ' plates'}
              role="img"
            >
              {Array.from({ length: n }, (_, i) => (
                <div key={i} className={step === i + 1 ? 'serving' : ''}>
                  <Biscuit variation={i} filled={i < step} />
                  <small>i = {i}</small>
                </div>
              ))}
            </div>
          )}
          {mode === 0 && (
            <div className="indices">
              {Array.from({ length: n }, (_, i) => (
                <code key={i} className={step === i + 1 ? 'liveIndex' : ''}>
                  i = {i}
                </code>
              ))}
            </div>
          )}
          <p>
            <b>Output</b>
          </p>
          <div className="prints" aria-live="polite">
            {!step && <small>Run the loop to reveal each greeting.</small>}
            {Array.from({ length: step }, (_, i) => (
              <code key={i}>Hello!</code>
            ))}
          </div>
        </div>
      </div>
      <div className="repeatMap">
        <h3>What repeats?</h3>
        <div key={step + '-' + n}>
          <span>
            <b>Action</b>One cookie per plate
          </span>
          <span>
            <b>Count</b>
            {n} plates
          </span>
          <span>
            <b>Python</b>
            <code>range({n})</code>
          </span>
          <span>
            <b>Output</b>
            {step} of {n} greetings
          </span>
        </div>
      </div>
      {mode === 2 && (
        <div className="lesson-demo">
          <div>
            <Sample n={3} />
            <small>Teaching example · three turns</small>
          </div>
          <ol>
            {[
              'Set out ' + n + ' plates.',
              'Place one cookie on each.',
              'Match one plate to one iteration.',
              'Read the loop together.',
              'Predict a new output.',
              'Try a new challenge.',
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          <h3>What happens if four repetitions become six?</h3>
          <Switch
            label="Choose an answer"
            labels={['Four greetings', 'Six greetings', 'Seven greetings']}
            value={answer}
            onChange={A}
          />
          <p role="status">
            {
              [
                'The range changed too. Count the values from 0 to 5.',
                'Exactly. Six values, 0 through 5, each trigger one greeting.',
                'The upper limit is excluded. The loop stops before 6.',
              ][answer]
            }
          </p>
          <p>
            <b>Try it in Python</b> Write a loop that prints your name five
            times. Which two parts of the example change?
          </p>
          <details>
            <summary>Show a solution</summary>
            <pre>{'for i in range(5):\n    print("Tal")'}</pre>
          </details>
        </div>
      )}
    </div>
  )
}

const tips = [
  'Trace each iteration aloud.',
  'Replace jargon with everyday words.',
  'Move from a familiar action to code.',
  'Show one cookie for each plate.',
  'Ask for a prediction before running.',
]
const criteria = [
  'Technical accuracy',
  'Age-appropriate language',
  'Explanation structure',
  'Practical examples',
  'Checking learner understanding',
]
export function Assessment() {
  const [scores, set] = useState([4, 2, 3, 4, 3])
  const [index, inspect] = useState(1)
  const observations = [
    'Traces 0, 1, 2 and predicts three greetings.',
    'Introduces “iteration” before showing what repeats.',
    'Moves from the plates to the loop without pausing to connect them.',
    'Places a cookie on each plate to model the repeated action.',
    'Asks whether the learner understands but leaves the prediction to the end.',
  ]
  const focus = [
    'Technical knowledge',
    'Teaching performance',
    'Teaching performance',
    'Practical application',
    'Teaching performance',
  ]
  const level = scores[index]
  return (
    <div className="rubric">
      <div>
        <h3>
          Explain a programming loop to a 12-year-old student who has never
          written code.
        </h3>
        <p>
          Rate each behavior from 1 (needs guidance) to 5 (independent). Use the
          profile to plan another rehearsal.
        </p>
        <div className="observation" key={index} aria-live="polite">
          <small>Hypothetical observation · {focus[index]}</small>
          <h3>{criteria[index]}</h3>
          {index === 0 ? (
            <pre>{'for i in range(3):\n    print("Hello!")'}</pre>
          ) : index === 3 ? (
            <Sample n={3} />
          ) : (
            <Room n={index === 4 ? 2 : 1} />
          )}
          <p>{observations[index]}</p>
          <b>Professional feedback · {level}/5</b>
          <p>
            {level < 3
              ? 'Rehearse with guidance. '
              : level === 3
                ? 'Try this again with one prompt. '
                : 'Repeat independently with a new example. '}
            {tips[index]}
          </p>
        </div>
        <output>
          <strong>{scores.reduce((x, y) => x + y)} / 25</strong>
          <b>Strengths</b>
          {criteria.filter((_, j) => scores[j] >= 4).join(' · ') ||
            'Look for a step the learner can repeat.'}
          <b>Next rehearsal</b>
          {scores.every((x) => x >= 4)
            ? 'Try the explanation with a different example.'
            : tips[scores.indexOf(Math.min(...scores))]}
        </output>
      </div>
      <div>
        {criteria.map((c, i) => (
          <div
            key={c}
            className={index === i ? 'criterion observed' : 'criterion'}
          >
            <button
              type="button"
              aria-label={'Inspect ' + c}
              aria-pressed={index === i}
              onClick={(e) => {
                e.preventDefault()
                inspect(i)
              }}
            >
              Inspect
            </button>
            {c}
            <span>{scores[i]} / 5</span>
            <small>{tips[i]}</small>
            {index === i && (
              <p className="mobileFeedback">
                {observations[i]}{' '}
                <b>
                  {level < 3
                    ? 'Needs guidance'
                    : level === 3
                      ? 'With prompting'
                      : 'Independent practice'}
                </b>
              </p>
            )}
            <input
              aria-label={c}
              onFocus={() => inspect(i)}
              type="range"
              min="1"
              max="5"
              value={scores[i]}
              onChange={(e) =>
                set(scores.map((s, j) => (j === i ? +e.target.value : s)))
              }
            />
          </div>
        ))}
        <button
          className="inklink"
          onClick={() => {
            set([4, 2, 3, 4, 3])
            inspect(1)
          }}
        >
          Reset profile
        </button>
      </div>
    </div>
  )
}

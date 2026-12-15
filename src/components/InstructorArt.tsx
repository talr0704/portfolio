import { useRef, useState } from 'react'
import { resources } from '../data/instructor'
import { InstructorFigure, Monitor, Room, Motion } from './Faculty'
const pine = '#314637',
  ochre = '#d4a74e',
  rust = '#9e553c',
  cream = '#fffaf1',
  mint = '#dce5d3'
export function Biscuit({
  filled = true,
  variation = 1,
}: {
  filled?: boolean
  variation?: number
}) {
  return (
    <svg viewBox="0 0 124 100" aria-hidden="true">
      <ellipse cx="64" cy="62" rx="56" ry="34" fill="#634420" opacity=".18" />
      <ellipse cx="62" cy="54" rx="56" ry="35" fill="#a8b3a0" />
      <ellipse cx="62" cy="49" rx="56" ry="35" fill={cream} />
      <ellipse
        cx="62"
        cy="49"
        rx="50"
        ry="30"
        stroke="#75907f"
        strokeWidth="1.7"
        fill="none"
      />
      <ellipse cx="62" cy="50" rx="41" ry="24" fill="#e2e2d2" />
      <path
        className="caseDetail"
        display="none"
        d="M13 46Q22 11 79 20M109 60Q99 75 74 77"
        stroke="#d2d8c8"
        strokeWidth="2"
        fill="none"
      />
      <path d="M28 60Q57 83 93 62" stroke="white" strokeWidth="3" fill="none" />
      {filled && (
        <g className="dropCookie">
          <path
            className="caseDetail"
            display="none"
            d="M22 44C19 75 105 85 102 45Q66 64 22 44"
            fill="#66411d"
            opacity=".14"
          />
          <ellipse
            cx="63"
            cy="54"
            rx="35"
            ry="22"
            fill="#66411d"
            opacity=".2"
          />
          <path
            fill="#995322"
            d="M28 44Q31 20 70 21Q108 28 95 54Q88 70 55 69Q28 68 28 44"
          />
          <path
            fill={['#d99b4e', '#e6ae5e', '#e2a65c'][variation % 3]}
            d="M28 46Q26 32 41 26Q49 18 65 20Q83 19 91 31Q102 38 94 51Q90 60 70 63Q53 66 43 60Q27 56 28 46"
          />
          <path
            stroke="#f6cf87"
            strokeWidth="3"
            fill="none"
            d="M34 39Q40 24 66 24M74 25l9 4"
          />
          {Array.from({ length: 26 }, (_, k) => (
            <ellipse
              display="none"
              className="caseDetail"
              key={k}
              cx={62 + Math.cos(k * 2.4 + variation) * Math.sqrt(k) * 5.9}
              cy={43 + Math.sin(k * 2.4 + variation) * Math.sqrt(k) * 3.5}
              rx={k % 3 === 1 ? 1.5 : 0.9}
              ry=".8"
              fill={k % 2 ? '#ffe0a3' : '#ac6135'}
              opacity=".65"
            />
          ))}
          <g transform={'translate(' + ((variation % 3) - 1) * 3 + ' 0)'}>
            {[
              [45, 35],
              [69, 31],
              [86, 43],
              [59, 44],
              [71, 54],
              [40, 48],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={'translate(' + x + ' ' + y + ')'}
                d="M-4 1L0-4Q6-3 4 2Q1 5-4 1"
                fill="#633923"
              />
            ))}
          </g>
          <path
            d="M53 31h3m-2 23h4m26-2h3M35 44h2m33-4h4"
            stroke="#b17038"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  )
}
export function Sample({ n }: { n: number }) {
  const title = [
    'One loop, three turns',
    'Planning the lesson',
    'Replay the example',
    'What repeats?',
    'Make two greetings',
    'Teaching template',
    'Why no output?',
    'Before class',
  ][n]
  const lines = [
    ['for i in range(3):', '    print(i)'],
    [
      'Aim    Predict the output',
      'Prep   Three counters',
      'Model  Count from zero',
      'Try    Change the limit',
    ],
    [],
    [],
    ['for i in range(2):', '    print("Hi")'],
    [
      '01   Familiar example',
      '02   Guided attempt',
      '03   Check understanding',
    ],
    ['No lines printed', 'Could the range be empty?', 'Inspect the stop value'],
    [
      'Run the project',
      'Check the example',
      'Prepare a question',
      'Rehearse the transition',
    ],
  ][n]
  return (
    <svg
      className="specimen"
      viewBox="0 0 340 215"
      role="img"
      aria-label={title + '. ' + lines.join('. ')}
    >
      {n === 2 ? (
        <g transform="translate(22 5) scale(1.45)">
          <Monitor />
        </g>
      ) : (
        <>
          {n === 1 || n === 7 ? (
            <>
              <rect
                x="56"
                y="13"
                width="230"
                height="195"
                rx="6"
                fill={n === 7 ? '#a07851' : pine}
              />
              <path fill={cream} d="M66 23H276V198H66Z" />
              <path fill="#99a08b" d="M139 16h19q12-23 24 0h19v16h-62Z" />
              {n === 1 &&
                [0, 1, 2, 3, 4, 5].map((i) => (
                  <path
                    key={i}
                    d={'M51 ' + (50 + i * 25) + 'h20'}
                    stroke="#d5b365"
                    strokeWidth="5"
                  />
                ))}
            </>
          ) : (
            <>
              <rect
                x="30"
                y="21"
                width="296"
                height="176"
                fill={n === 0 ? pine : '#b4ab98'}
                rx="6"
              />
              <rect
                x="21"
                y="13"
                width="296"
                height="176"
                rx="6"
                fill={n === 4 ? pine : cream}
              />
            </>
          )}
          <text
            x={n === 1 || n === 7 ? 81 : 39}
            y="58"
            fontSize="21"
            fontFamily="Georgia"
            fill={n === 4 ? cream : pine}
          >
            {title}
          </text>
          {lines.map((t, i) => (
            <g
              key={t}
              transform={
                'translate(' +
                (n === 1 || n === 7 ? 80 : 39) +
                ' ' +
                (83 + i * (n === 6 ? 38 : n === 5 ? 34 : 26)) +
                ')'
              }
            >
              {n === 7 && (
                <>
                  <rect
                    y="-10"
                    width="13"
                    height="13"
                    stroke={pine}
                    fill="none"
                  />
                  {i < 2 && (
                    <path
                      d="M1-6l5 5 9-11"
                      stroke={rust}
                      strokeWidth="2"
                      fill="none"
                    />
                  )}
                </>
              )}
              {n === 6 && (
                <>
                  <circle cx="6" cy="-4" r="5" fill={i === 0 ? rust : pine} />
                  {i < 2 && (
                    <path d="M6 2v25" stroke={pine} strokeDasharray="3 2" />
                  )}
                </>
              )}
              {n === 5 && (
                <rect
                  x="-5"
                  y="-15"
                  width={225 + i * 15}
                  height="27"
                  fill={[mint, '#f4dfac', '#eed9ca'][i]}
                />
              )}
              <text
                xmlSpace="preserve"
                x={n >= 6 ? 23 : 0}
                fontSize="14"
                fontFamily={n === 0 || n === 4 ? 'monospace' : 'inherit'}
                fill={n === 4 ? '#fbe2a7' : pine}
              >
                {t}
              </text>
              {(n === 1 || n === 7) && <path stroke="#c8cab9" d="M0 8H180" />}
            </g>
          ))}
          {n === 0 && (
            <>
              <path stroke={ochre} strokeWidth="4" d="M38 128h120" />
              <g transform="translate(246 99) scale(-.34 .34)">
                <InstructorFigure pose="teach" />
              </g>
            </>
          )}
          {n === 4 && (
            <>
              <path stroke="#859478" d="M39 130H298" />
              <text x="39" y="161" fill="white" fontFamily="monospace">
                Hi　Hi　✓ Two lines
              </text>
            </>
          )}
          {n === 3 && (
            <>
              <path
                stroke={rust}
                strokeDasharray="4 4"
                fill="none"
                d="M65 105Q165 46 270 105"
              />
              {[0, 1, 2].map((i) => (
                <g key={i} transform={'translate(' + (30 + i * 94) + ' 86)'}>
                  <svg width="85" height="72">
                    <Biscuit />
                  </svg>
                  <text x="24" y="84" fill={pine} fontSize="14">
                    i = {i}
                  </text>
                </g>
              ))}
            </>
          )}
        </>
      )}
    </svg>
  )
}
export function Desk() {
  const [i, set] = useState(1),
    [note, annotate] = useState(false),
    ref = useRef<HTMLDialogElement>(null)
  const cues = [
    'Pair the loop with its visible result.',
    'Find the preparation cue before modeling the task.',
    'Replay one step before explaining it aloud.',
    'Trace one plate per turn, starting at zero.',
    'Compare the two printed lines with the requested output.',
    'Move from an example to a guided attempt.',
    'Follow the diagnostic question before changing code.',
    'Check the materials before starting the lesson.',
  ]
  return (
    <>
      <div className="library">
        <div className="catalog">
          {resources.map(([t], j) => (
            <button
              key={t}
              aria-pressed={i === j}
              onClick={() => {
                set(j)
                annotate(false)
              }}
            >
              0{j + 1}　{t}
            </button>
          ))}
        </div>
        <div className="featured" key={i}>
          <div className="folio paper">
            <button
              aria-label={'Enlarge ' + resources[i][0]}
              onClick={() => ref.current?.showModal()}
            >
              <Sample n={i} />
            </button>
            {note && (
              <div
                className="pointerNote"
                style={{ top: [42, 29, 51, 44, 48, 53, 41, 38][i] + '%' }}
              >
                01
              </div>
            )}
            <div className="corner">
              {i === 2 || i === 5 ? (
                <Seminar />
              ) : (
                <Room n={[0, 1, 3, 5].includes(i) ? 1 : 0} />
              )}
            </div>
          </div>
          <h3>{resources[i][0]}</h3>
          <p>{resources[i][1]}</p>
          <button className="inklink" onClick={() => ref.current?.showModal()}>
            Enlarge example +
          </button>
          <button
            className="inklink"
            aria-expanded={note}
            onClick={() => annotate(!note)}
          >
            Teaching cue {note ? '−' : '+'}
          </button>
          {note && <p className="cue">01　{cues[i]}</p>}
        </div>
      </div>
      <dialog ref={ref} aria-label="Resource illustration">
        <button onClick={() => ref.current?.close()}>Close ×</button>
        <small>Illustrative reconstruction</small>
        <h3>{resources[i][0]}</h3>
        <Sample n={i} />
        <p>{resources[i][1]}</p>
        <p className="cue">{cues[i]}</p>
      </dialog>
    </>
  )
}
export function Research({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 92 68" aria-hidden="true">
      <g transform={'rotate(' + (n % 2 ? 6 : -6) + ' 46 34)'}>
        <path fill="#9c845d" opacity=".4" d="M14 15h67v47H14Z" />
        <path fill={cream} d="M11 10h67v48H11Z" />
        {n === 2 || n === 1 || n === 6 ? (
          <>
            <g transform="translate(31 28) scale(.19)">
              <InstructorFigure pose="teach" />
            </g>
            {n !== 2 ? (
              <g transform="translate(61 27) scale(-.2 .2)">
                <InstructorFigure pose="mentor" />
              </g>
            ) : (
              <path d="M47 25h24v15H47Z" fill={pine} />
            )}
          </>
        ) : n === 5 ? (
          <>
            <path
              d="M20 21H70M20 30H70M20 39H70M20 48H70M36 20V48M51 20V48"
              stroke="#97a286"
            />
            <path d="M21 25h14m2 9h13m2 10h17" stroke={ochre} strokeWidth="6" />
          </>
        ) : (
          <>
            <path
              fill={n === 4 ? ochre : '#bdcfae'}
              d="M17 19h35v20H32l-8 6v-6h-7Z"
            />
            <path fill={rust} d="M41 29h30v17h-6v6l-7-6H41Z" />
            <text x="25" y="34" fill={pine} fontSize="15">
              {n === 0 ? '?' : '…'}
            </text>
            <path d="M47 35h18m-18 5h10" stroke={cream} />
          </>
        )}
        <path fill="#ddbf81" opacity=".82" d="M32 6h26l-3 10H29Z" />
      </g>
    </svg>
  )
}
export function Transformation() {
  const [after, set] = useState(true)
  return (
    <div className="turn">
      <div className="pick">
        {['Before · Read and observe', 'After · A sequence to revisit'].map(
          (name, j) => (
            <button
              key={name}
              aria-pressed={after === !!j}
              onClick={() => set(!!j)}
            >
              {name}
            </button>
          ),
        )}
      </div>
      <div key={String(after)} aria-live="polite" className="turnPage">
        <div className="turnScene">
          <Room n={after ? 2 : 0} />
          {after ? <Seminar /> : <Room n={1} />}
        </div>
        <div>
          <h3>
            {after
              ? 'A model to replay and a lesson to rehearse'
              : 'Two useful starting points'}
          </h3>
          <p>
            {after
              ? 'I added recorded demonstrations and shared teaching templates. Instructors could practice the code, simulate a lesson, discuss readiness and revisit a specific step after individual feedback.'
              : 'Reading a plan showed what to cover. Shadowing a colleague showed how to teach it. Instructors had to connect the two on their own, with few examples to revisit.'}
          </p>
          <div className="steps">
            {(after ? [2, 4, 5, 7] : [1, 0]).map((n, i) => (
              <div key={n} style={{ animationDelay: i * 90 + 'ms' }}>
                <Sample n={n} />
                {
                  (after
                    ? ['Replay', 'Practice', 'Rehearse', 'Revisit']
                    : ['Read', 'Observe'])[i]
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
const changes = [
  [
    'Listen',
    'Collect questions from lessons and instructor feedback.',
    'I used conversations and periodic feedback to identify what kept coming up.',
  ],
  [
    'Investigate',
    'Compare recurring difficulties with changes in the tools.',
    'I looked for the step where the existing guidance stopped matching the task.',
  ],
  [
    'Revise',
    'Update a lesson plan, add an example or record a walkthrough.',
    'I gave instructors an explanation they could return to when preparing.',
  ],
  [
    'Teach again',
    'Bring the revised explanation back into class.',
    'The next lesson gave instructors another opportunity to raise questions.',
  ],
]
export function Revision() {
  const [n, set] = useState(0)
  return (
    <Motion>
      <div className="revise">
        <div className="wheel">
          <svg viewBox="0 0 500 450" aria-hidden="true">
            <path
              d="M250 45Q450 45 450 225T250 405T50 225T250 45"
              fill="none"
              stroke="#a6613b"
              strokeWidth="3"
              strokeDasharray="7 5"
              key={n}
            />
            <path
              d="M386 76l19 27-33-9M422 316l-10 33-16-27M116 378l-22-26 34 5M76 138l10-33 15 28"
              fill="#a6613b"
            />
          </svg>
          {changes.map(([name], j) => (
            <button key={name} onClick={() => set(j)} aria-pressed={j === n}>
              {j === 0 ? (
                <Research n={3} />
              ) : j === 3 ? (
                <Room n={1} />
              ) : (
                <Sample n={j === 1 ? 6 : 1} />
              )}
              {name}
            </button>
          ))}
        </div>
        <div className="revisionDetail" key={n} aria-live="polite">
          <small>
            0{n + 1} / 04　{changes[n][0]}
          </small>
          <h3>{changes[n][1]}</h3>
          <p>{changes[n][2]}</p>
          <button className="inklink" onClick={() => set((n + 1) % 4)}>
            Next · {changes[(n + 1) % 4][0]} →
          </button>
        </div>
      </div>
    </Motion>
  )
}
export function Network() {
  return (
    <div className="panorama paper">
      <div>
        <svg
          viewBox="0 0 250 175"
          role="img"
          aria-label="A programming workspace"
        >
          <g transform="translate(21 12)">
            <Monitor teach />
          </g>
        </svg>
      </div>
      <div>
        <Sample n={1} />
      </div>
      <div>
        <Outcome />
      </div>
    </div>
  )
}
export function Seminar({ review = false }: { review?: boolean }) {
  return (
    <svg
      viewBox="0 0 420 290"
      role="img"
      aria-label={
        review
          ? 'An experienced instructor observes a practice explanation and records the next step'
          : 'A facilitator and two instructors rehearse an explanation on a video call'
      }
    >
      <ellipse cx="210" cy="266" rx="200" ry="13" fill="#c3bda5" />
      <rect x="40" y="15" width="340" height="232" rx="14" fill="#536353" />
      <rect x="44" y="19" width="332" height="226" rx="12" fill="#243228" />
      <svg x="56" y="33" width="195" height="171" viewBox="0 0 195 171">
        <rect width="195" height="171" fill="#e6d6b9" rx="5" />
        <path fill={cream} d="M72 15h113v113H72Z" />
        <text x="90" y="40" fill={pine} fontSize="16" fontFamily="Georgia">
          Repeat × 3
        </text>
        {[0, 1, 2].map((j) => (
          <svg key={j} width="35" height="38" x={79 + j * 34} y="70">
            <Biscuit />
          </svg>
        ))}
        <g transform="translate(46 62) scale(.67)">
          <InstructorFigure pose="teach" />
        </g>
      </svg>
      {[0, 1].map((j) => (
        <svg key={j} x="259" y={33 + j * 88} width="104" height="82">
          <rect
            width="104"
            height="82"
            fill={j ? '#c3cdb9' : '#dfb998'}
            rx="5"
          />
          <g transform="translate(54 36) scale(-.48 .48)">
            <InstructorFigure pose={j ? 'listen' : 'mentor'} />
          </g>
        </svg>
      ))}
      <path fill="#9ba395" d="M40 245H380L412 261H8Z" />
      <path fill="#636f60" d="M8 261H412Q411 270 397 270H23Q8 270 8 261" />
      <path stroke="#d9dace" strokeWidth="3" d="M168 256h82" />
      <path fill="#b75e44" d="M189 214h42q12 8 0 16h-42q-12-8 0-16" />
      <path
        stroke="#eae6d7"
        strokeWidth="2"
        fill="none"
        d="M199 224q10-8 21 0"
      />
      {review && (
        <g transform="rotate(6 300 200)">
          <path fill="#ae8963" d="M232 87h169v186H232Z" />
          <path fill={cream} d="M240 96h153v168H240Z" />
          <path fill="#657964" d="M286 81h60v25h-60Z" />
          <text x="252" y="135" fontFamily="Georgia" fill={pine} fontSize="19">
            Observation
          </text>
          {['Clarity', 'Pacing', 'Example', 'Next step'].map((t, i) => (
            <g key={t}>
              <text x="253" y={163 + 26 * i} fontSize="14" fill={pine}>
                {t}
              </text>
              <path d={'M253 ' + (169 + 26 * i) + 'h120'} stroke="#cdc6b4" />
            </g>
          ))}
          <path d="M373 170l-35 70" stroke={rust} strokeWidth="7" />
          <path fill={pine} d="M334 240l7 3-9 7Z" />
        </g>
      )}
    </svg>
  )
}
export function Outcome() {
  return (
    <svg
      viewBox="0 0 420 330"
      role="img"
      aria-label="An instructor independently leading a lesson while a mentor observes from the side"
    >
      <path d="M32 305V120Q28 22 180 18T392 134V305Z" fill="#b9c7a9" />
      <rect x="142" y="59" width="220" height="162" rx="6" fill="#f6f2e6" />
      <path d="M152 213H351" stroke="#a57f5e" strokeWidth="8" />
      <text fontFamily="Georgia" x="171" y="96" fontSize="22" fill={pine}>
        What repeats?
      </text>
      {[0, 1, 2].map((j) => (
        <svg key={j} x={165 + 60 * j} y="114" width="57" height="56">
          <Biscuit />
        </svg>
      ))}
      <g transform="translate(100 107) scale(.91)">
        <InstructorFigure pose="teach" />
      </g>
      <path d="M49 301h330l28 29H13Z" fill="#d1a980" />
      <g transform="translate(342 238) scale(-1.25 1.25)">
        <InstructorFigure pose="mentor" />
      </g>
      <path fill={pine} d="M296 330v-23q0-32 36-32h50q29 0 29 32v23" />
      <path fill={cream} d="M190 306l53-2 12 19-53 1Z" />
      <path stroke={rust} strokeWidth="3" d="M225 319l40-19" />
    </svg>
  )
}
export function Principle() {
  return (
    <div className="principle">
      <div>
        <small>What the instructor traces</small>
        <h3>Understand the program</h3>
        <pre>{'for i in range(3):\n    print(i)'}</pre>
        <p>
          Follow the variable as it takes the values 0, 1 and 2. Check where the
          loop stops.
        </p>
      </div>
      <div>
        <small>What the learner can see</small>
        <h3>Make the program understandable</h3>
        <div className="counting">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <Biscuit />
              <b>i = {i}</b>
            </div>
          ))}
        </div>
        <p>
          Set out three plates. Put one cookie on each. Ask which action repeats
          and why there are three turns even though the last number is 2.
        </p>
      </div>
    </div>
  )
}

import './faculty.css'
import { useState, useEffect, useRef, type ReactNode } from 'react'
const pine = '#304436',
  ink = '#23322d',
  skin = '#e4a17b',
  pale = '#fffaf0',
  gold = '#d6a345',
  wood = '#b68b62'
export function Motion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    const observer = new IntersectionObserver(([entry]) =>
      el.classList.toggle('inView', entry.isIntersecting),
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className="sceneMotion">
      {children}
    </div>
  )
}
function Head({ mentor = false }: { mentor?: boolean }) {
  const hair = mentor ? '#858777' : ink
  return (
    <g className="tilt">
      {!mentor && (
        <>
          <path
            fill={hair}
            d="M-16-34C-38-51-57-30-49-16Q-54 1-31 3Q-19 1-13-11Z"
          />
          <path
            fill="none"
            stroke="#667060"
            d="M-45-27q16-13 22 6M-45-21Q-36-8-28-11"
          />
          <path fill="#b97551" d="M-32-31l10 29 5-3-11-28Z" />
        </>
      )}
      <path fill={hair} d="M-17 18Q-39-5-24-29C-11-52 24-40 25-21L5 8Z" />
      <path
        fill={skin}
        d="M-16 3Q-17-30 8-31Q24-29 23-12L29-2Q30 0 24 1L23 11Q22 20 12 18L-5 13Z"
      />
      <path fill="#cf845d" d="M-9 4q11 12 26 14L1 15Z" />
      <path
        fill={hair}
        d="M14-29C5-9-11-22-9 3L-18 10Q-38-13-14-32Q9-48 25-29Q31-17 14-29Z"
      />
      <path
        stroke="#ffffff"
        opacity=".2"
        fill="none"
        d="M-21-15Q-12-35 8-34M-18-9q2-10 21-15"
      />
      <path fill={skin} d="M-7-4C-14-15-20 1-9 4L-6 3Z" />
      <path
        fill="none"
        stroke="#a35539"
        strokeLinecap="round"
        d="M-13-4q3-2 4 3M23 7q-4 2-7-1"
      />
      <path
        d="M11-14q4-3 9-1"
        fill="none"
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse
        className="blink"
        cx="17"
        cy="-9"
        rx="1.65"
        ry="2.45"
        fill={ink}
      />
      <ellipse cx="9" cy="0" rx="5.5" ry="3" fill="#da785b" opacity=".57" />
      {mentor ? (
        <path
          stroke={ink}
          strokeWidth="1.6"
          fill="none"
          d="M-6-9L9-8Q11 3 22-4L24-11H9ZM24-10h4"
        />
      ) : (
        <ellipse
          cx="-10"
          cy="7"
          rx="4"
          ry="6"
          stroke="#f1c769"
          strokeWidth="2.5"
          fill="none"
        />
      )}
    </g>
  )
}
export function InstructorFigure({
  pose = 'write',
}: {
  pose?: 'write' | 'teach' | 'listen' | 'mentor'
}) {
  const mentor = pose === 'mentor',
    stand = pose === 'teach',
    coat = mentor ? '#809780' : gold
  return (
    <g>
      {stand ? (
        <path
          fill={pine}
          d="M-36 122L29 119Q40 141 41 171L57 256H36L0 163L-11 255H-33L-40 167Z"
        />
      ) : (
        <path
          fill={pine}
          d="M-36 120H28L95 148Q111 150 110 172L105 229H83L76 183H-12Q-51 179-36 120"
        />
      )}
      <path d="M-16 35L-13-2L6 5L5 32L22 44L-22 56Z" fill={skin} />
      <path d="M-12 1L7 11L5 25Q-9 22-12 1" fill="#bc7150" />
      <g className="breath">
        {stand && (
          <g className="caseDetail" display="none">
            <path fill={coat} d="M22 43Q44 39 42 83L49 123L30 126L17 73Z" />
            <path d="M33 125L47 122L51 144L44 155L38 150L36 140Z" fill={skin} />
            <path d="M30 125L50 122" stroke={pale} strokeWidth="7" />
          </g>
        )}
        <path
          fill={coat}
          d="M-15 25Q-3 34 7 26L28 40Q38 48 35 64Q46 83 33 98L39 138Q10 149-43 137L-38 93Q-61 51-33 36Z"
        />
        <path
          d="M-34 64Q-27 110 29 121L10 127L38 136Q-8 147-43 137Z"
          fill={ink}
          opacity=".14"
        />
        <path d="M-18 26Q-7 42 8 27L13 32Q-3 54-24 29Z" fill={pale} />
        <path
          d="M-14 91l30 14m-22 2 13 2m6-62 8 28"
          stroke={ink}
          opacity=".25"
          fill="none"
        />
      </g>
      <Head mentor={mentor} />
      {stand || mentor ? (
        <g
          transform={
            mentor
              ? 'translate(-10 48) rotate(38) scale(.76)'
              : 'translate(-23 56)'
          }
        >
          <g className={mentor ? 'consult' : 'gesture'}>
            <path d="M42-8L81-11L127-37L134-28L88 5Q77 12 39 13Z" fill={skin} />
            <path
              d="M124-35q2-9 7-11l-1 8 18-10q6-1 1 4l-11 9q10-2 0 5l-9 3Z"
              fill={skin}
            />
            <path
              d="M-15-3Q-10-28 12-18L63-15L60 16Q-16 28-15-3Z"
              fill={coat}
            />
            <path
              className="caseDetail"
              display="none"
              d="M94-12L122-29M137-33l-7 4"
              stroke="#a95e3e"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M48-16l-3 31m6-14-2 14" stroke={pine} opacity=".3" />
            <path d="M56-16h10l-3 32h-10Z" fill={pale} />
          </g>
        </g>
      ) : (
        <g transform="translate(-24 51)">
          <path d="M-14 0Q2-28 17 3L35 53L9 63Q-17 19-14 0" fill={coat} />
          <path
            d="M-14 3Q-17 22 9 63L37 52"
            fill="none"
            stroke="#aa742e"
            strokeWidth="2"
          />
          <g className="writing">
            <path
              fill={skin}
              d="M7 59L29 49L80 60Q95 54 101 62L109 70Q104 76 82 70L20 75Q8 76 7 59"
            />
            <path fill={pale} d="M4 56L33 45L38 55L9 66Z" />
            {pose === 'write' && (
              <path stroke={ink} strokeWidth="3" d="M87 40L107 76" />
            )}
            <path fill={skin} d="M88 64q11-12 15-3l3 5-4 1-4-4-8 5" />
          </g>
        </g>
      )}
    </g>
  )
}
function Shelf() {
  return (
    <g>
      <path fill="#e1e6d6" d="M22 16H160V172H22Z" />
      <path
        fill="#fdf9ef"
        d="M32 26H86V91H32ZM95 26H151V91H95ZM32 99H86V161H32ZM95 99H151V161H95Z"
      />
      <path
        fill="#c8d5bc"
        d="M33 145Q51 69 85 128V161H33ZM97 138Q126 64 150 117V161H97Z"
      />
      <path fill={wood} d="M17 168h150v6H17Z" />
    </g>
  )
}
function DeskTop() {
  return (
    <g>
      <path fill="#916549" d="M54 232H85L68 301H54ZM324 232H345L356 301H342Z" />
      <path fill="#d9b48a" d="M48 201H344L379 231H25Z" />
      <path fill={wood} d="M25 231H379V242H25Z" />
      <path d="M49 235h110m121 3h78M57 243h24m245 0h17" stroke="#916549" />
      <path
        d="M46 205h167q20 0 32 4h87M38 219h45q28 0 43 5h220M30 230h343"
        stroke="#f4d0a4"
        fill="none"
        opacity=".75"
      />
      <path d="M25 241H379" stroke="#795638" strokeWidth="2" />
    </g>
  )
}
function Chair() {
  return (
    <path
      fill="#758a72"
      d="M19 168Q14 138 45 141L82 147L99 249L154 251V263H90L82 299H68L70 261H46L31 300H21L30 246Z"
    />
  )
}
function Child({ x, dark = false }: { x: number; dark?: boolean }) {
  return (
    <g transform={'translate(' + x + ' 216)'}>
      <path
        d="M-45 89Q-44 42-27 36L-12 29L-12 6H14L13 29Q44 34 46 89Z"
        fill={dark ? '#ac6851' : '#8ca7a0'}
      />
      <path
        fill={dark ? '#a5684e' : skin}
        d="M-18-8Q-33-7-22 6L-11 15V29Q-3 39 13 28L14 12Q25 4 22-6L18-22Z"
      />
      <path
        fill={dark ? '#40332e' : '#694435'}
        d="M-20 3C-33-8-29-29-14-28C-1-45 29-31 26-13Q26 1 17 12L-9 18Z"
      />
      {dark && (
        <path
          fill="#40332e"
          d="M-13-23C-22-60 21-52 12-27Q46-39 35-12Q22 1 16-12L-18 4Q-41 6-33-18Z"
        />
      )}
      <path
        fill="none"
        stroke={pine}
        opacity=".44"
        strokeWidth="2"
        d="M-29 43l12 40M26 50l-8 34"
      />
    </g>
  )
}
export function Monitor({ teach = false }: { teach?: boolean }) {
  return (
    <g fontSize="13" fontFamily="monospace">
      <path d="M89 118H120L125 149H150V155H54V149H83Z" fill="#687466" />
      <rect width="203" height="132" rx="8" y="4" fill="#879286" />
      <rect width="203" height="132" rx="8" fill={ink} />
      <path
        d="M6 119V10Q6 5 12 5H192M80 150H134"
        stroke="#d6e3cf"
        opacity=".3"
        fill="none"
      />
      <circle cx="190" cy="126" r="2" fill="#b4cd86" />
      <path d="M41 11H93M99 11H130" stroke="#6a8277" strokeWidth="2" />
      <path
        stroke="#74897b"
        strokeDasharray="4 3"
        strokeWidth="4"
        d="M11 12h19"
      />
      {teach ? (
        <>
          <rect
            className="lit"
            x="9"
            y="41"
            width="184"
            height="18"
            rx="2"
            fill="#617956"
          />
          <text x="14" y="35" fill="#ffdb98">
            def jump():
            <tspan x="21" y="55" fill="white">
              if grounded:
            </tspan>
            <tspan x="32" y="73" fill="#aedac3">
              start_jump()
            </tspan>
          </text>
          <rect x="10" y="83" width="183" height="40" fill="#e2e5c9" rx="3" />
          <rect
            className="keyPress"
            x="19"
            y="92"
            width="60"
            height="21"
            rx="4"
            fill="#fefbef"
            stroke="#607359"
          />
          <text x="28" y="107" fill={pine}>
            SPACE
          </text>
          <path stroke={pine} d="M95 117h86" />
          <g className="leap">
            <g transform="translate(128 93)">
              <path
                fill={pine}
                d="M-12 7Q-4 17 4 9L7 0Q20-5 24 3L23 9H12L14 14H9L8 23H4L3 17L-1 23H-5L-4 16Q-13 14-12 7"
              />
              <circle cx="17" cy="3" r="1.5" fill="white" />
            </g>
          </g>
        </>
      ) : (
        <>
          <path fill="#556c5c" d="M11 23h133v70H11Z" />
          <text x="16" y="56" fontSize="11" fill="#ffdc91">
            for i in range(3):
            <tspan className="appear" x="39" y="77" fill="white">
              print(i)
            </tspan>
          </text>
          <g transform="translate(173 43) scale(-.3 .3)">
            <InstructorFigure pose="mentor" />
          </g>
          <path fill={pale} d="M12 105v14l12-7Z" />
          <path stroke="#938b75" strokeWidth="3" d="M34 112H190" />
          <path
            className="progress"
            d="M34 112H190"
            stroke="#ffd079"
            strokeWidth="4"
          />
        </>
      )}
    </g>
  )
}
function Books() {
  return (
    <g>
      <path fill="#96523d" d="M0 0h69v10H0Z" />
      <path fill={pine} d="M8-12h70V0H8Z" />
      <path stroke={pale} strokeWidth="6" d="M5 5h64M12-6h66" />
    </g>
  )
}
export function Room({ n }: { n: number }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={
        [
          'Instructor takes notes beside a recorded code walkthrough',
          'Instructor points to a jump guard while two children watch the result',
          'Instructor and mentor discuss a highlighted observation together',
        ][n]
      }
    >
      <path
        fill={['#e9e7d6', '#d7dfca', '#ece1cb'][n]}
        d="M5 274Q-4 154 26 82C52 21 109 43 161 23Q367-36 389 124L396 274Z"
      />
      <ellipse cx="201" cy="282" rx="199" ry="14" fill="#553d28" opacity=".1" />
      {n === 0 ? (
        <>
          <Shelf />
          <path fill="#fff4c4" d="M110 55a16 16 0 1 0 32 0a16 16 0 1 0-32 0" />
          <path
            fill="#658570"
            d="M46 155Q16 140 13 109Q41 114 49 148Q39 110 61 98Q69 118 53 145Q68 121 80 127Q77 144 52 155"
          />
          <path fill="#b56849" d="M33 145H65L61 168H38Z" />
          <path d="M31 146H67" stroke="#93492e" strokeWidth="5" />
          <Chair />
          <g transform="translate(208 72) scale(.84)">
            <Monitor />
          </g>
          <path fill={pine} d="M62 202l79-9 58 39-3 68h-24l-11-52-92-6Z" />
          <DeskTop />
          <path
            fill={pale}
            d="M122 209L168 204L184 207L211 201L232 222L193 228L154 223Z"
          />
          <path stroke="#c6b594" d="M184 207l9 21m-9-17 22-3m-18 8 24-4" />
          <path d="M225 204h78l16 14h-83Z" fill={ink} />
          <path
            d="M236 208h64m-60 5h66"
            stroke="#babcac"
            strokeDasharray="5 2"
            strokeWidth="3"
          />
          <g transform="translate(107 94)">
            <InstructorFigure />
          </g>
          <g transform="translate(285 216) scale(.95)">
            <Books />
          </g>
        </>
      ) : n === 1 ? (
        <>
          <g transform="translate(150 35) scale(1.12)">
            <Monitor teach />
          </g>
          <g transform="translate(63 67) scale(.85)">
            <path
              fill="#2b332f"
              d="M-33 250H-11L4 259Q7 266-5 266H-35ZM36 250H56L72 259Q75 266 65 266H38Z"
            />
            <path d="M-34 264H3M38 264H71" stroke="#b17143" strokeWidth="4" />
            <InstructorFigure pose="teach" />
          </g>
          <g transform="translate(89 17) scale(.85 1)">
            <DeskTop />
          </g>
          <path fill="#64766b" d="M201 202h88l-6 37h-87Z" />
          <path fill={pale} d="M208 207h73l-5 24h-72Z" />
          <path stroke={pine} d="M213 214h34m-29 7h29" />
          <Child x={172} />
          <Child x={325} dark />
        </>
      ) : (
        <>
          <path fill={wood} d="M90 64h228v6H90Z" />
          <path fill="#624524" opacity=".2" d="M90 70H318L309 76H96Z" />
          <path
            fill="#fff8ee"
            d="M163 14H211V64H163Z"
            stroke="#926444"
            strokeWidth="4"
          />
          <path fill="#9eb295" d="M168 58L184 32L199 50L206 44V58Z" />
          <circle cx="197" cy="28" r="6" fill={gold} />
          <g transform="translate(115 55)">
            <Books />
          </g>
          <path
            fill="#758c6a"
            d="M245 56Q207 42 221 21Q243 20 245 56Q249 6 268 14Q281 32 245 56"
          />
          <path fill="#b86c4a" d="M231 43h31l-4 21h-23Z" />
          <Chair />
          <g transform="translate(400 0) scale(-1 1)">
            <Chair />
          </g>
          <g transform="translate(83 113) scale(.88)">
            <InstructorFigure pose="listen" />
          </g>
          <g transform="translate(322 107) scale(-.94 .94)">
            <InstructorFigure pose="mentor" />
          </g>
          <DeskTop />
          <path fill="#e4a17b" d="M105 209q34-9 58-3l7 6-9 4-53 4Z" />
          <g transform="translate(139 137) rotate(-6 55 44)">
            <rect width="111" height="89" rx="4" fill="#98734d" />
            <rect x="5" y="5" width="101" height="78" fill={pale} />
            <text x="15" y="24" fill={pine} fontSize="13" fontWeight="bold">
              Feedback
            </text>
            {['Explain', 'Rehearse', 'Revisit'].map((t, i) => (
              <g key={t} className={'reviewNote r' + i}>
                <rect
                  x="13"
                  y={30 + 16 * i}
                  width="84"
                  height="14"
                  fill={i === 1 ? '#f3d897' : '#e3e7db'}
                />
                <text x="19" y={41 + 16 * i} fontSize="12" fill={pine}>
                  {t}
                </text>
              </g>
            ))}
          </g>
          <path fill={pine} d="M265 204h60l22 18h-67Z" />
          <path fill="#bbc7b1" d="M274 207h48l14 12h-55Z" />
        </>
      )}
    </svg>
  )
}
const stages = [
  [
    'Observe',
    'Review recorded demonstrations, explore code examples and prepare for teaching.',
    'Replay a difficult step, then write down what a beginner might miss.',
  ],
  [
    'Teach',
    'Connect programming concepts to visible behavior through practical demonstrations.',
    'Space calls jump(). The ground check prevents a second jump in the air. This simplified example makes the decision visible.',
  ],
  [
    'Assess',
    'Evaluate teaching readiness, receive targeted feedback and identify opportunities for improvement.',
    'A mentor can isolate one moment to rehearse before the next lesson.',
  ],
]
export function Studio() {
  const [active, select] = useState(1),
    [paused, pause] = useState(false),
    [key, replay] = useState(0)
  return (
    <Motion>
      <div className={'faculty ' + (paused ? 'paused' : '')}>
        <div className="frieze">
          <svg
            className="longroom"
            viewBox="0 0 1200 355"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <path
              fill="#e1e6d5"
              d="M0 355V136Q0 68 90 68H356Q406 68 427 37Q449 0 513 0H690Q751 0 773 37Q794 68 844 68H1110Q1200 68 1200 136V355Z"
            />
            <path d="M0 309H1200V355H0Z" fill="#ead3b6" />
            <path d="M0 309H1200M0 316H1200" stroke="#bf9c76" strokeWidth="3" />
            {Array.from({ length: 15 }, (_, j) => (
              <path
                key={j}
                stroke="#c69f73"
                opacity=".5"
                d={'M' + (20 + j * 80) + ' 317l' + (j - 7) * 5 + ' 38'}
              />
            ))}
            {[347, 853].map((x) => (
              <g key={x} transform={'translate(' + x + ' 0)'}>
                <path d="M0 68V118" stroke={pine} strokeWidth="2" />
                <circle cy="123" r="12" fill="#fff9db" />
                <path fill="#b76845" d="M-30 122Q-27 100 0 99Q26 100 30 122Z" />
                <path d="M-29 122H29" stroke={pine} strokeWidth="3" />
              </g>
            ))}
          </svg>
          {stages.map(([s, t, r], i) => (
            <div key={s} className={active === i ? 'current' : ''}>
              <button
                aria-pressed={active === i}
                onFocus={() => select(i)}
                onClick={() => {
                  select(i)
                  replay(key + 1)
                  pause(false)
                }}
              >
                <span aria-hidden="true" key={active === i ? key : -1}>
                  <Room n={i} />
                </span>
                <b>
                  <i aria-hidden="true">0{i + 1}　</i>
                  {s}
                </b>
              </button>
              <p>{t}</p>
              <p className="mobileWhy">{r}</p>
            </div>
          ))}
        </div>
        <div className="return">
          <svg
            viewBox="0 0 1000 52"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M960 2Q960 44 870 38T500 36T130 38Q40 44 40 4M33 14L40 4L47 14"
              fill="none"
              stroke="#6a795c"
              strokeDasharray="6 4"
              strokeWidth="1.6"
            />
          </svg>
          <span>Feedback &amp; continued professional development</span>
        </div>
        <div className="why">
          <p aria-live="polite">
            <b>{stages[active][0]}　</b>
            {stages[active][2]}
          </p>
          <button onClick={() => pause(!paused)}>
            {paused ? 'Resume' : 'Pause'} motion
          </button>
        </div>
      </div>
    </Motion>
  )
}

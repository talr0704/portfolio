import { useState } from 'react'

export function Student({
  active,
  variant = 0,
}: {
  active: boolean
  variant?: number
}) {
  const skin = ['#e6a477', '#ad6245', '#f1b28a'][variant],
    hair = ['#302734', '#24232c', '#9e4936'][variant],
    jersey = ['#e7b647', '#9b8cc2', '#509582'][variant]
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path fill="#45685d" d="M-3 163L-13 68Q-14 49 9 50L51 53L77 165Z" />
      <path fill="#294c44" d="M-2 60L9 153H22L15 73Q13 56-2 60" />
      <path
        fill={jersey}
        d="M13 165Q8 83 36 76L61 69Q99 78 100 111L132 125L118 145L93 141L95 165Z"
      />
      <path
        fill="#232434"
        opacity=".16"
        d="M26 105Q47 90 65 123L89 151L94 162H35Z"
      />
      <path fill={skin} d="M43 48L40 79Q56 99 72 80L62 55Z" />
      <path fill="#622e26" opacity=".42" d="M43 53L42 70L66 76L61 52Z" />
      <g
        style={{
          transformOrigin: '54px 63px',
          transform: active ? 'rotate(-7deg)' : 'rotate(6deg)',
          transition: 'transform .4s',
        }}
      >
        {variant === 1 && (
          <path
            fill={hair}
            d="M16 49C-13 44-7 20 3 18C-6-2 20-16 34 0C46 17 39 44 16 49"
          />
        )}
        <path
          fill={skin}
          d="M28 25Q61-13 85 18L88 38L94 47L87 50Q88 79 55 68L32 56Z"
        />
        <path
          fill={hair}
          d="M37 62Q7 53 15 28Q7 20 22 11Q24-4 45 1Q59-10 75 1Q101-3 92 14Q89 24 63 21L52 20Q56 34 44 42L41 51Z"
        />
        <path
          d="M24 24Q30 9 53 10M56 13Q76 16 83 9"
          fill="none"
          stroke="#fff"
          opacity=".19"
          strokeWidth="3"
        />
        <path fill={skin} d="M46 48C36 25 19 47 36 55L44 56" />
        <path
          d="M34 47Q36 42 41 50"
          stroke="#793e35"
          strokeWidth="2"
          fill="none"
        />

        <path
          d={active ? 'M71 55q6 9 12 0' : 'M74 59q3-4 8-2'}
          fill="none"
          stroke="#492331"
          strokeWidth="2.4"
        />
        <ellipse cx="74" cy="39" rx="2.7" ry="3.8" fill="#231e28" />
        <path
          d={active ? 'M66 31q6-5 12 0' : 'M66 27l11 5'}
          fill="none"
          stroke={hair}
          strokeWidth="3"
        />
        <ellipse cx="65" cy="49" rx="7" ry="3" fill="#c14437" opacity=".37" />
        {variant !== 2 && (
          <g stroke="#253a3b" fill="none" strokeWidth="2">
            <circle cx="73" cy="40" r="12" />
            <path d="M61 39L42 38M85 38L91 37" />
          </g>
        )}
      </g>
      <path
        fill="none"
        stroke="#fff7da"
        strokeWidth="4"
        d="M35 80Q59 103 77 81"
      />
      <g
        transform={
          variant === 1
            ? 'rotate(-54 39 106)'
            : active
              ? 'rotate(-7 39 106)'
              : ''
        }
      >
        <path
          fill={skin}
          d="M76 131L112 127Q120 119 126 123L142 130Q153 141 129 140H83Z"
        />
        <path
          fill={jersey}
          d="M23 105C22 80 53 86 58 103L67 123L98 124L96 146L49 147Q32 146 23 105"
        />
        <path
          fill="none"
          stroke="#fff6e0"
          strokeWidth="4"
          d="M86 125L84 145M92 125L90 145"
        />
        <path
          fill="none"
          stroke="#302734"
          opacity=".4"
          strokeWidth="2"
          d="M49 102L62 124H82M35 132Q38 141 52 146H90"
        />
      </g>
    </g>
  )
}
export function Scene({
  active,
  variant = 0,
}: {
  active: boolean
  variant?: number
}) {
  return (
    <svg
      viewBox="-12 -53 370 239"
      role="img"
      aria-label={
        active
          ? 'Student predicts the output and checks the result'
          : 'Student asks for help after copying a loop'
      }
    >
      <path
        fill="#fffaf0"
        opacity=".68"
        d="M6 145V62A83 83 0 0 1 89-21H247Q337-21 337 71V145Z"
      />
      <path
        d="M102-19V145M198-19V145M9 65H337"
        stroke="#d2dfcb"
        strokeWidth="3"
      />
      <path
        fill="#568471"
        d="M310 122Q266 100 278 70Q305 76 310 115Q304 56 333 44Q341 73 317 110Q335 79 352 86Q350 109 310 122"
      />
      <path fill="#cc7557" d="M298 109H338L331 146H305Z" />
      <ellipse
        cx="160"
        cy="166"
        rx="168"
        ry="12"
        fill="#15382b"
        opacity=".12"
      />
      <path
        fill="#c58b5c"
        d="M-4 144H344V156H-4ZM22 155H40V179H22ZM304 155H322V179H304Z"
      />
      <path d="M6 147H334" stroke="#f4ca8e" strokeWidth="4" />
      <path fill="#253c35" d="M116 137H169L178 144H104Z" />
      <path
        stroke="#abc7a9"
        strokeDasharray="4 2"
        d="M116 139H168M110 142H172"
      />
      <Student active={active} variant={variant} />
      <path fill="#405c54" d="M194 102H221L228 136H247V144H171V136H189Z" />
      <rect x="117" y="4" width="182" height="117" rx="8" fill="#102e2a" />
      <path stroke="#85ae95" strokeWidth="1" d="M117 23H299" />
      {[0, 1, 2].map((j) => (
        <circle
          key={j}
          cx={127 + 7 * j}
          cy="14"
          r="2.2"
          fill={['#e7c76c', '#e7c4ae', '#d9d1e8'][j]}
        />
      ))}
      <g
        key={String(active)}
        className="appear"
        fontFamily="monospace"
        fontSize="11"
        fill="#fff"
      >
        <text x="151" y="17" fontSize="9">
          counter.py
        </text>
        <text x="128" y="38">
          points = 0
        </text>
        <rect
          x="124"
          y="43"
          width="163"
          height="16"
          fill={active ? '#44745d' : '#534961'}
        />
        <text x="128" y="55" fill="#ffdc76">
          while points &lt; {active ? 4 : 5}:
        </text>
        <text x="145" y="72">
          points += 1
        </text>
        <text x={variant === 1 && !active ? 128 : 145} y="87">
          print(points)
        </text>
        <text x="128" y="109" fill={active ? '#a1efb8' : '#ffb398'}>
          {active
            ? '✓ 1 2 3 4 · Match'
            : variant === 1
              ? 'IndentationError'
              : 'Paste → 1 2 3 4 5'}
        </text>
      </g>
      <path
        d="M129 142H171M269 139Q269 123 287 134L291 143H269"
        stroke="#31423e"
        strokeWidth="4"
      />
      <path
        fill="#faf6ea"
        d="M97-48H261Q268-48 268-41V-18Q268-11 261-11H120L99 1L104-11H97Q89-11 89-18V-41Q89-48 97-48"
        stroke="#244738"
      />
      <text
        x="179"
        y="-25"
        textAnchor="middle"
        fill="#15382b"
        fontSize="13"
        fontWeight="700"
      >
        {active
          ? 'I predict 4. Let’s run it.'
          : variant === 1
            ? 'Which line moves?'
            : 'Why 5? Can you help?'}
      </text>
    </svg>
  )
}
export function Contrast() {
  const [on, toggle] = useState(false)
  return (
    <div className="duo compare">
      <Scene active={on} />
      <div>
        <div>
          {['Before · Copy', 'After · Predict'].map((x, i) => (
            <button
              key={x}
              aria-pressed={on === !!i}
              onClick={() => toggle(!!i)}
            >
              {x}
            </button>
          ))}
        </div>
        <div key={String(on)} className="appear" aria-live="polite">
          <h3>
            {on
              ? 'One edit makes the reasoning visible.'
              : 'A finished loop can hide a guess.'}
          </h3>
          <p>
            {on
              ? 'I ask the learner to predict the last number before changing 5 to 4. The loop increments before it prints. Once points reaches 4, the test fails on the next pass.'
              : 'Pasting the sample prints all five numbers. The learner can finish and still need someone to explain why the loop stops.'}
          </p>
        </div>
        <small>
          Illustration of the design approach. These scenes show hypothetical
          learners.
        </small>
      </div>
    </div>
  )
}

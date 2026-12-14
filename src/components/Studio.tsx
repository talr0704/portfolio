import { useEffect, useRef, useState, type ReactNode } from 'react'
const names = [
  'Predict output',
  'Fix indentation',
  'Build SQL',
  'Order steps',
  'Complete code',
  'Typing',
]
const lines = ['seats = 3', 'if seats > 0:', 'print("Open")']
const sql = ['SELECT', 'title', 'FROM', 'films', 'ORDER BY', 'title ASC;']
const steps = [
  'Submit the form',
  'Server reads the genre',
  'Filter the films',
  'Return the response',
]
function Exercise({ index: i, reset }: { index: number; reset: () => void }) {
  const [answer, set] = useState(''),
    [levels, shift] = useState([0, 0, 0]),
    [order, sort] = useState<number[]>(i === 3 ? [1, 0, 3, 2] : []),
    [checked, check] = useState(false)
  const move = (j: number, d: number) => {
    const next = [...order]
    next.splice(j + d, 0, ...next.splice(j, 1))
    sort(next)
  }
  const ok = [
    answer === '6',
    levels.join() === '0,0,1',
    order.join() === '0,1,2,3,4,5',
    order.join() === '0,1,2,3',
    answer === 'print',
  ][i]
  const reason = [
    'Python multiplies before adding. Double 2, then add 2.',
    'Only the print call belongs inside the condition. Indent it by four spaces.',
    'Name the column after SELECT, the table after FROM and the sorting column and direction after ORDER BY.',
    'A server needs the submitted genre before filtering. The filtered list must exist before the response.',
    'print sends a value to the screen. len counts items and input waits for text.',
  ][i]
  if (i === 5) return <Typing />
  return (
    <div onChange={() => check(false)}>
      <h3>
        {
          [
            'What will Python print?',
            'Print only when seats are available.',
            'List film titles alphabetically.',
            'Trace a single form request.',
            'Display the ticket count.',
          ][i]
        }
      </h3>
      <div onClick={() => check(false)}>
        {i === 0 && (
          <>
            <pre>{'pairs = 2\nprint(2 + pairs * 2)'}</pre>
            {['8', '6', '4'].map((a) => (
              <button
                key={a}
                aria-pressed={answer === a}
                onClick={() => set(a)}
              >
                {a}
              </button>
            ))}
          </>
        )}
        {i === 1 &&
          lines.map((l, j) => (
            <div className="line" key={l}>
              <code>{'    '.repeat(levels[j]) + l}</code>
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  disabled={levels[j] + d < 0 || levels[j] + d > 2}
                  aria-label={
                    (d < 0 ? 'Decrease' : 'Increase') +
                    ' indent line ' +
                    (j + 1)
                  }
                  onClick={() =>
                    shift(levels.map((v, k) => (j === k ? v + d : v)))
                  }
                >
                  {d < 0 ? '−' : '+'}
                </button>
              ))}
            </div>
          ))}
        {i === 2 && (
          <>
            <p>
              Choose fragments in order. Select a placed fragment to remove it.
              This checks syntax locally without executing SQL.
            </p>
            {[2, 4, 1, 5, 0, 3].map((j) => (
              <button
                key={j}
                disabled={order.includes(j)}
                onClick={() => sort([...order, j])}
              >
                {sql[j]}
              </button>
            ))}
            <div className="tray">
              {order.length === 0
                ? 'Your statement…'
                : order.map((j) => (
                    <button
                      key={j}
                      aria-label={'Remove ' + sql[j]}
                      onClick={() => sort(order.filter((k) => k !== j))}
                    >
                      {sql[j]} ×
                    </button>
                  ))}
            </div>
          </>
        )}
        {i === 3 &&
          order.map((s, j) => (
            <div className="line" key={s}>
              <span>
                {j + 1}. {steps[s]}
              </span>
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  disabled={j + d < 0 || j + d >= 4}
                  aria-label={steps[s] + (d < 0 ? ' up' : ' down')}
                  onClick={() => move(j, d)}
                >
                  {d < 0 ? '↑' : '↓'}
                </button>
              ))}
            </div>
          ))}
        {i === 4 && (
          <pre>
            tickets = 4{'\n'}
            <select
              aria-label="Missing function"
              value={answer}
              onChange={(e) => set(e.target.value)}
            >
              {['', 'len', 'input', 'print'].map((v) => (
                <option value={v} key={v}>
                  {v || 'Choose…'}
                </option>
              ))}
            </select>
            (tickets)
          </pre>
        )}
      </div>
      <button className="primary" onClick={() => check(true)}>
        Check answer
      </button>
      <button onClick={reset}>Reset</button>
      <div role="status">
        {checked && (
          <p className={ok ? 'yes' : 'no'}>
            {ok ? 'Correct! ' : 'Try again. '}
            {reason}
          </p>
        )}
      </div>
    </div>
  )
}
function Playground() {
  const [i, pick] = useState(0),
    [key, reset] = useState(0)
  return (
    <div className="playbox">
      <div>
        {names.map((n, j) => (
          <button key={n} aria-pressed={j === i} onClick={() => pick(j)}>
            {'ABCDEF'[j]}　{n}
          </button>
        ))}
      </div>
      <div>
        <Exercise index={i} key={i + '-' + key} reset={() => reset(key + 1)} />
      </div>
    </div>
  )
}
function Typing({ keyboard = false }) {
  const [v, type] = useState(''),
    [shift, toggle] = useState(false)
  const target = keyboard ? '()' : 'print(7)'
  const count = [...v].filter((c, i) => target[i] === c).length
  const next = target[v.length]
  return (
    <div>
      <h3>{keyboard ? 'Type the parentheses' : 'Type the Python command'}</h3>
      <pre>
        {[...target].map((c, i) => (
          <span
            key={i}
            className={
              i === v.length
                ? 'cursor'
                : i < v.length
                  ? c === v[i]
                    ? 'yes'
                    : 'no'
                  : ''
            }
          >
            {c}
          </span>
        ))}
      </pre>
      <input
        autoCapitalize="off"
        autoComplete="off"
        spellCheck={false}
        aria-label={'Type ' + target}
        value={v}
        onChange={(e) => type(e.target.value)}
      />
      <p role="status">
        {v === target
          ? 'Complete!'
          : count < v.length
            ? 'Mismatch. Edit the highlighted character.'
            : 'Keep typing.'}
        　{v.length ? Math.round((count / v.length) * 100) + '% accurate' : '—'}{' '}
        · {count}/{target.length} matched
      </p>
      {keyboard && (
        <>
          <p>
            US English layout · Use Shift with 9 for ( and 0 for ). Tap Shift
            once per symbol on this keyboard.
          </p>
          <div className="keys">
            {[...'1234567890'].map((c, i) => (
              <button
                key={c}
                className={next && '!@#$%^&*()'[i] === next ? 'cursor' : ''}
                onClick={() => {
                  type(v + (shift ? '!@#$%^&*()'[i] : c))
                  toggle(false)
                }}
              >
                {'!@#$%^&*()'[i]}
                <br />
                {c}
              </button>
            ))}
          </div>
          {['Left', 'Right'].map((s) => (
            <button key={s} aria-pressed={shift} onClick={() => toggle(!shift)}>
              {s} Shift
            </button>
          ))}
          <button onClick={() => type(v.slice(0, -1))}>Delete</button>
        </>
      )}
      <button
        onClick={() => {
          type('')
          toggle(false)
        }}
      >
        Reset
      </button>
    </div>
  )
}
function Python() {
  const initial = 'print(3 + 4)'
  const [src, edit] = useState(initial),
    [result, output] = useState('Ready'),
    [busy, set] = useState(false)
  const worker = useRef<Worker | null>(null),
    timer = useRef(0)
  function stop() {
    worker.current?.terminate()
    worker.current = null
    clearTimeout(timer.current)
  }
  useEffect(() => stop, [])
  function run() {
    stop()
    set(true)
    output('Loading Python…')
    function end(s: string) {
      stop()
      output(s)
      set(false)
    }
    const w = new Worker(import.meta.env.BASE_URL + 'print-worker.js')
    worker.current = w
    timer.current = window.setTimeout(
      () => end('Loading timed out. Try again.'),
      30000,
    )
    w.onerror = () => end('Python could not load. Try again.')
    w.onmessage = ({ data }) => {
      if (data.ready) {
        clearTimeout(timer.current)
        output('Running…')
        timer.current = window.setTimeout(
          () => end('Execution timed out.'),
          2500,
        )
        return
      }
      end(
        data.error
          ? 'Error · ' + data.error
          : data.output +
              (data.output === '12'
                ? '  ✓ Correct!'
                : '  · Try again. Change the arithmetic to make 12.'),
      )
    }
    w.postMessage(src)
  }
  return (
    <div className="duo">
      <div>
        <label>
          Print 12 using whole numbers and arithmetic.
          <textarea
            dir="ltr"
            spellCheck={false}
            maxLength={120}
            disabled={busy}
            value={src}
            onChange={(e) => {
              edit(e.target.value)
              output('Ready')
            }}
          />
        </label>
        <button disabled={busy} onClick={run}>
          ▶ Run Python
        </button>
        <button
          onClick={() => {
            stop()
            set(false)
            edit(initial)
            output('Ready')
          }}
        >
          Reset
        </button>
      </div>
      <div>
        Expected output　12<pre role="status">{result}</pre>
        <small>
          Real Python · One print expression · Runtime loads on first run
        </small>
      </div>
    </div>
  )
}
const stations = [
  [
    'Architecture',
    'Choose which responsibilities belong to the browser and which to the server.',
  ],
  [
    'HTML forms',
    'Complete a field name to connect the selection to a submitted value.',
  ],
  ['POST requests', 'Order the events that carry the form to a route.'],
  ['request.form', 'Complete a lookup using the matching field name.'],
  [
    'JSON and dictionaries',
    'Inspect a record and identify the key holding the genre.',
  ],
  [
    'Python filtering',
    'Select all records satisfying the conditions to build a result set.',
  ],
  [
    'Response and debugging',
    'Choose the fault that explains a missing result in the browser.',
  ],
]
const films = [
  { title: 'The Spare Moon', genre: 'Sci-fi' },
  { title: 'Soup for Two', genre: 'Comedy' },
  { title: 'Orbital Mail', genre: 'Sci-fi' },
]
function Movie() {
  const [g, genre] = useState('Sci-fi'),
    [i, step] = useState(0),
    [auto, play] = useState(false)
  useEffect(() => {
    if (auto) {
      const t = setTimeout(() => {
        if (i < 6) step(i + 1)
        if (i >= 5) play(false)
      }, 1700)
      return () => clearTimeout(t)
    }
  }, [i, auto])
  const titles = films.filter((f) => f.genre === g).map((f) => f.title)
  const snippets = [
    `<select name="genre">\n  <option>${g}</option>\n</select>`,
    `<form method="post" action="/films">…</form>\n\nPOST /films\ngenre=${g}`,
    '@app.post("/films")\ndef recommend():',
    `    choice = request.form["genre"]\n    # ${g}`,
    JSON.stringify(films).replaceAll('},{', '},\n{') +
      '\n\n    matches = [f["title"] for f in films\n               if f["genre"] == choice]',
    '    return render_template("list.html", titles=matches)',
    titles.join('  •  '),
  ]
  return (
    <>
      <div className="cinema">
        <label>
          Genre{' '}
          <select
            value={g}
            onChange={(e) => {
              genre(e.target.value)
              step(0)
              play(false)
            }}
          >
            <option>Sci-fi</option>
            <option>Comedy</option>
          </select>
        </label>
        <button
          onClick={() => {
            if (i === 6) step(0)
            play(!auto)
          }}
        >
          {auto ? 'Pause' : i === 6 ? 'Replay' : 'Play request'}
        </button>
        <svg
          viewBox="0 0 700 145"
          fill="#f8f7f2"
          stroke="#252b24"
          strokeWidth="3"
          aria-label="A form travels from the browser to Flask and the movie records. The filtered response returns to the browser."
          role="img"
        >
          <path d="M85 46H600V110H85V46" strokeDasharray="7 6" fill="none" />
          <path d="m213 36 12 10-12 10m276 44-12 10 12 10" fill="none" />
          <rect x="22" y="16" width="120" height="86" rx="6" />
          <path d="M22 36h120M38 54h72m-72 16h47" />
          <rect x="285" y="16" width="130" height="86" rx="10" fill="#b9d0b4" />
          <path d="M300 36h100m-100 21h100m-100 21h100" />
          <path d="M553 31v55c0 23 108 23 108 0V31" fill="#f6de82" />
          <ellipse cx="607" cy="30" rx="54" ry="16" />
          <path d="M553 56c0 23 108 23 108 0" fill="none" />
          <g stroke="none" fill="#22251f" fontSize="22" textAnchor="middle">
            <text x="82" y="138">
              Browser
            </text>
            <text x="350" y="138">
              Flask
            </text>
            <text x="606" y="138">
              JSON
            </text>
          </g>
          <circle
            style={{
              transform:
                'translate(' +
                [86, 185, 310, 390, 607, 350, 86][i] +
                'px,' +
                (i > 4 ? 110 : 46) +
                'px)',
            }}
            r="12"
            fill="#ff8353"
          />
        </svg>
        <div aria-live="polite">
          <h3>
            {i + 1} / 7{' · '}
            {
              [
                'Select a genre',
                'Submit the form',
                'Route the request',
                'Read the field',
                'Filter the records',
                'Prepare the HTML',
                'Display the matches',
              ][i]
            }
          </h3>
          <pre>{snippets[i]}</pre>
        </div>
        <button
          disabled={!i}
          onClick={() => {
            play(false)
            step(i - 1)
          }}
        >
          Previous
        </button>
        <button
          disabled={i === 6}
          onClick={() => {
            play(false)
            step(i + 1)
          }}
        >
          Next stage
        </button>
        <button
          onClick={() => {
            genre('Sci-fi')
            play(false)
            step(0)
          }}
        >
          Reset
        </button>
      </div>
      <h3>Seven learning stations</h3>
      <p>
        The lessons separate the data structure from the filtering rule. Each
        station asks learners to do something with the connection they just
        explored.
      </p>
      <div className="codingRoutes">
        {stations.map(([s, a], j) => (
          <div key={s}>
            <b>
              0{j + 1}　{s}
            </b>
            　{a}
          </div>
        ))}
      </div>
    </>
  )
}
function Score() {
  const [attempts, record] = useState<string[]>([]),
    [reveal, show] = useState(false)
  const ok = attempts.includes('POST')
  return (
    <>
      <div className="flow">
        Attempt → Evaluate → Receive feedback → Revise → Retry ↺
      </div>
      <h3>Which method sends this form?</h3>
      <code>{'<form method="post">'}</code>
      <br />
      {['GET', 'POST'].map((a) => (
        <button disabled={ok} key={a} onClick={() => record([...attempts, a])}>
          {a}
        </button>
      ))}
      <button onClick={() => record([])}>Reset</button>
      <p role="status">
        {attempts.join(' → ')}{' '}
        {ok
          ? '✓ Correct. The method explicitly sets POST.'
          : attempts.length
            ? 'Try again. GET is the default when method is omitted. Read the attribute and revise your choice.'
            : ''}
      </p>
      <div id="assessment">
        <h2>What the score leaves out.</h2>
        <p>
          In the movie lab, a correct answer unlocked the next station. Only a
          correct first try earned a point. Compare these fictional learners on
          one question.
        </p>
        <div className="duo">
          <div>
            <h3>Learner A　1/1</h3>
            <pre>POST ✓　 Complete</pre>1 attempt · No revision
          </div>
          <div>
            <h3>Learner B　0/1</h3>
            <pre>GET ×　{reveal ? '→ POST ✓　 Complete' : 'Hint received'}</pre>
            {reveal
              ? '2 attempts · Answer revised'
              : '1 attempt · Awaiting revision'}
          </div>
        </div>
        <button onClick={() => show(!reveal)}>
          {reveal ? 'Replay comparison' : 'Show B’s revision'}
        </button>
        <p>
          Both can finish with the right answer. The history shows where a
          learner reconsidered a choice. Eventual correctness alone cannot
          establish retention or mastery.
        </p>
      </div>
    </>
  )
}
export default function Studio({ name }: { name: string }): ReactNode {
  return name === 'play' ? (
    <Playground />
  ) : name === 'python' ? (
    <Python />
  ) : name === 'keys' ? (
    <Typing keyboard />
  ) : name === 'movie' ? (
    <Movie />
  ) : (
    <Score />
  )
}

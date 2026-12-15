import { Student } from './StudyArt'
import { Shot } from './Evidence'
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
    answer === 'genre',
  ][i]
  const reason = [
    'Python multiplies before adding. Double 2, then add 2.',
    'Only the print call belongs inside the condition. Indent it by four spaces.',
    'Name the column after SELECT, the table after FROM and the sorting column and direction after ORDER BY.',
    'A server needs the submitted genre before filtering. The filtered list must exist before the response.',
    'The name becomes the key. Flask looks for genre, while comedy is the value.',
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
            'Send comedy under the field Flask expects.',
          ][i]
        }
      </h3>
      <div onClick={() => check(false)}>
        {i === 0 && (
          <>
            <pre>
              pairs = 2{'\n'}print(2 +{' '}
              <span className={checked ? 'lit' : ''}>pairs * 2</span>)
            </pre>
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
            <div
              className={
                'line ' + (checked && levels[j] !== Number(j === 2) ? 'no' : '')
              }
              key={l}
            >
              <code style={{ paddingLeft: levels[j] * 4 + 'ch' }}>{l}</code>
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
            {'request.form["genre"]\n<select name="'}
            <select
              aria-label="Field name"
              value={answer}
              onChange={(e) => set(e.target.value)}
            >
              {['', 'comedy', 'genre', 'title'].map((v) => (
                <option value={v} key={v}>
                  {v || 'Choose…'}
                </option>
              ))}
            </select>
            {'">\n  <option value="comedy">Comedy</option>\n</select>'}
            {answer && '\n\nPayload → ' + answer + '=comedy'}
          </pre>
        )}
        {i === 4 && answer && (
          <p role="note">
            Form preview　
            <select aria-label="Chosen genre" disabled>
              <option>Comedy</option>
            </select>{' '}
            →{' '}
            {answer === 'genre'
              ? 'Flask receives comedy'
              : 'Missing key “genre”'}
          </p>
        )}
      </div>
      <button className="primary" onClick={() => check(true)}>
        Check answer
      </button>
      <button onClick={reset}>Reset</button>
      <div role="status">
        {checked && (
          <div className={ok ? 'yes' : 'no'}>
            {ok ? 'Correct! ' : 'Try again. '}
            {reason}
            {ok && i === 3 && (
              <div className="trace">
                {steps.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
const notes = [
  [
    'A runnable example can conceal a guess.',
    'Choose an output before running anything. Comparing 8 with 6 exposes how multiplication changes the result.',
    'The explanation walks through the operations in order.',
  ],
  [
    'Spaces are easy to overlook when copying Python.',
    'Move the print statement with the line controls. Keeping the words fixed isolates the scope of the condition.',
    'The check compares every level and identifies the line that belongs inside the block.',
  ],
  [
    'Remembering punctuation can get in the way of learning SQL grammar.',
    'Assemble a sorted list of titles from fragments. The original uses CREATE TABLE. This adaptation uses SELECT.',
    'Local validation explains the role of each clause without executing a query.',
  ],
  [
    'The browser hides the sequence behind a click.',
    'Move four events into order. Each step needs the result of the preceding one.',
    'The check explains why the server needs a genre before it can filter.',
  ],
  [
    'A field name and its selected value look interchangeable.',
    'Choose the HTML name that matches the Python lookup. The live payload makes the connection across files visible.',
    'A missing key is flagged as soon as the choice changes.',
  ],
  [
    'Typing English commands can interrupt a programming thought.',
    'Reproduce a short keyword, then try punctuation with the Shift guide. Isolating keystrokes leaves room for repetition.',
    'Each character gets a cue. Corrections count toward accuracy and typing speed.',
  ],
]
const mini = [
  ['pairs = 2', '2 + pairs * 2', '○ 8    ● 6    ○ 4'],
  ['seats = 3', 'if seats > 0:', 'print("Open")'],
  ['films  │ title ↑', '01     │ Moon', 'SELECT  …  FROM'],
  ['02  Read genre', '01  Submit form', '03  Filter films'],
  ['request.form["genre"]', '<select name="…">', 'genre → comedy'],
  ['p r i n t', 'Q W E R T Y U I O P', 'A S D F G H J K L'],
]
export function Playground({ launch }: { launch: { index: number } }) {
  const [i, pick] = useState(0),
    [key, reset] = useState(0)
  const [mode, setMode] = useState(0)
  function select(j: number) {
    pick(j)
    setMode(0)
  }
  const target = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (launch.index >= 0) {
      pick(launch.index)
      setMode(1)
      target.current?.focus({ preventScroll: true })
      target.current?.scrollIntoView()
    }
  }, [launch])
  return (
    <>
      <div className="gallery">
        {names.map((name, j) => (
          <button
            key={name}
            onClick={() => {
              select(j)
              target.current?.focus({ preventScroll: true })
              target.current?.scrollIntoView()
            }}
          >
            <span className="mini" aria-hidden="true">
              {mini[j].map((x, k) => (
                <code key={k}>
                  {j === 5 && k
                    ? x.split(' ').map((c) => <kbd key={c}>{c}</kbd>)
                    : x}
                </code>
              ))}
            </span>
            <b>
              0{j + 1}　{name} ↘
            </b>
            {
              [
                'Trace an expression',
                'Recognize scope',
                'Read query structure',
                'Connect cause and effect',
                'Map a field to its value',
                'Build keyboard fluency',
              ][j]
            }
          </button>
        ))}
      </div>
      <div id="play" ref={target} tabIndex={-1} className="inset">
        <h2>Inside one decision.</h2>
        <p>
          Try an English adaptation alongside the original Hebrew interface.
          Select any screenshot to inspect it.
        </p>
        <div className="selectors">
          {names.map((n, j) => (
            <button key={n} aria-pressed={i === j} onClick={() => select(j)}>
              {n}
            </button>
          ))}
        </div>
        <div className="bench">
          <div className="paper appear" key={i}>
            <div className="meter">
              <b>
                0{i + 1} / 06　{names[i]}
              </b>
              <progress max="6" value={i + 1} aria-label="Exercise position" />
            </div>
            {(i === 0 || i === 5) && (
              <div>
                {(i
                  ? ['Command', 'Symbol keyboard']
                  : ['Prediction', 'Run Python']
                ).map((x, k) => (
                  <button
                    key={x}
                    aria-pressed={mode === k}
                    onClick={() => setMode(k)}
                  >
                    {x}
                  </button>
                ))}
              </div>
            )}
            {mode ? (
              i ? (
                <Typing keyboard />
              ) : (
                <Python />
              )
            ) : (
              <Exercise index={i} key={key} reset={() => reset(key + 1)} />
            )}
            <div className="pager">
              <button
                disabled={!i}
                onClick={() => {
                  select(i - 1)
                  target.current?.scrollIntoView()
                }}
              >
                ← Previous
              </button>
              <button
                disabled={i === 5}
                onClick={() => {
                  select(i + 1)
                  target.current?.scrollIntoView()
                }}
              >
                Next →
              </button>
            </div>
          </div>
          <aside>
            <b>Learning challenge</b>
            <p>{notes[i][0]}</p>
            <b>Design decision</b>
            <p>
              {mode && !i
                ? 'Edit one expression to print 12. Running real Python lets learners compare different solutions to the same target.'
                : notes[i][1]}
            </p>
            <b>Feedback</b>
            <p>
              {mode && !i
                ? 'The editor shows the printed value or error and compares the output with 12.'
                : notes[i][2]}
            </p>
            <Shot
              id={['loop', 'blocks', 'sql', 'post', 'form', 'commands'][i]}
              label={names[i] + ' · original exercise'}
            />
          </aside>
        </div>
      </div>
    </>
  )
}
function Typing({ keyboard = false }: { keyboard?: boolean }) {
  const [target, choose] = useState(keyboard ? '()' : 'print'),
    [v, set] = useState(''),
    [shift, toggle] = useState(false)
  const [stats, update] = useState({ total: 0, right: 0, start: 0, end: 0 })
  function type(value: string) {
    const now = performance.now()
    let prefix = 0
    while (
      prefix < v.length &&
      prefix < value.length &&
      v[prefix] === value[prefix]
    )
      prefix++
    const chars = [...value.slice(prefix)]
    if (chars.length)
      update({
        total: stats.total + chars.length,
        right:
          stats.right + chars.filter((c, i) => target[prefix + i] === c).length,
        start: stats.start || now,
        end: now,
      })
    set(value)
    toggle(false)
  }
  function reset(t: string) {
    choose(t)
    set('')
    toggle(false)
    update({ total: 0, right: 0, start: 0, end: 0 })
  }
  const base = "90[]';,",
    upper = '(){}":<'
  const next = target[v.length],
    needed = upper.includes(next),
    pos = (needed ? upper : base).indexOf(next)
  return (
    <div>
      <h3>{keyboard ? 'Find the next key' : 'Type the Python command'}</h3>
      {keyboard &&
        ['()', '[]', '{}', '""', "''", ';:', ',<'].map((t) => (
          <button key={t} aria-pressed={target === t} onClick={() => reset(t)}>
            {t}
          </button>
        ))}
      <pre>
        {[...target].map((c, i) => (
          <span
            key={i}
            className={
              i === v.length
                ? 'cursor'
                : i < v.length
                  ? v[i] === c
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
        dir="ltr"
        aria-label={'Type ' + target}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={v}
        maxLength={target.length}
        onChange={(e) => type(e.target.value)}
      />
      <p role="status">
        {v === target
          ? 'Complete!'
          : target.startsWith(v)
            ? 'Keep typing.'
            : 'Mismatch. Delete and correct the marked character.'}{' '}
        {stats.total
          ? Math.round((100 * stats.right) / stats.total) + '% accurate'
          : '—'}{' '}
        · {v.length}/{target.length} entered{' '}
        {stats.end > stats.start && stats.total > 1
          ? ' · ' +
            Math.round((stats.right * 60000) / (stats.end - stats.start)) +
            ' correct/min'
          : ''}
      </p>
      {keyboard && (
        <>
          <p>
            US English ·{' '}
            {next
              ? (needed ? 'Shift + ' : '') + base[pos] + ' → ' + next
              : 'Check your result'}
          </p>
          <div className="keys">
            {[...base].map((c, i) => (
              <button
                key={c}
                className={pos === i ? 'cursor' : ''}
                disabled={!next}
                onClick={() => type(v + (shift ? upper[i] : c))}
              >
                {upper[i]}
                <br />
                {c}
              </button>
            ))}
          </div>
          <button
            className={needed ? 'cursor' : ''}
            aria-pressed={shift}
            onClick={() => toggle(!shift)}
          >
            Shift {shift ? '✓' : ''}
          </button>
          <button onClick={() => type(v.slice(0, -1))}>Delete</button>
        </>
      )}
      <button onClick={() => reset(target)}>Reset</button>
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
    let w: Worker
    try {
      w = new Worker(import.meta.env.BASE_URL + 'print-worker.js')
    } catch {
      return end('Python could not load. Try again.')
    }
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
        <div className="trace" key={result}>
          {[
            src,
            busy ? result : 'Pyodide',
            result === 'Ready' ? 'Output pending' : result.split('  ')[0],
            'Target 12',
            result.includes('✓')
              ? 'Match'
              : result.includes('Try again')
                ? 'Revise'
                : result === 'Ready'
                  ? 'Run to check'
                  : busy
                    ? 'Waiting'
                    : 'Check code',
          ].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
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
  const [station, visit] = useState(0)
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
      <div className="cinema inset">
        <h3>Request simulator</h3>
        <p>
          Change the genre and step through a local example. The browser
          simulates Flask and filters sample data.
        </p>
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
        <div className="stages">
          {[
            'Field',
            'POST',
            'Route',
            'Lookup',
            'Filter',
            'Template',
            'Result',
          ].map((x, j) => (
            <button
              key={x}
              aria-pressed={i === j}
              onClick={() => {
                play(false)
                step(j)
              }}
            >
              {j + 1} {x}
            </button>
          ))}
        </div>
        <svg
          viewBox="0 0 700 145"
          fill="#f8f7f2"
          stroke="#252b24"
          strokeWidth="3"
          aria-label="A form travels from the browser to Flask and the movie records. The filtered response returns to the browser."
          role="img"
        >
          <path d="M85 46H600V110H85V46" strokeDasharray="7 6" fill="none" />
          <path
            key={i}
            className="transfer"
            d={i < 4 ? 'M143 46H285' : i === 4 ? 'M416 46H550' : 'M599 110H85'}
            stroke="#ae4e30"
            strokeWidth="5"
            strokeDasharray="8 6"
          />
          <path d="m213 36 12 10-12 10m276 44-12 10 12 10" fill="none" />
          <rect
            fill={i === 0 || i === 6 ? '#ffa978' : '#faf8f1'}
            x="22"
            y="16"
            width="120"
            height="86"
            rx="6"
          />
          <path d="M22 36h120M38 54h72m-72 16h47" />
          <rect
            x="285"
            y="16"
            width="130"
            height="86"
            rx="10"
            fill={[2, 3, 5].includes(i) ? '#ffa978' : '#b9d0b4'}
          />
          <path d="M300 36h100m-100 21h100m-100 21h100" />
          <path
            d="M553 31v55c0 23 108 23 108 0V31"
            fill={i === 4 ? '#ffa978' : '#f6de82'}
          />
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
          <g fill="#15382b" stroke="none" fontFamily="monospace" fontSize="14">
            <text x="34" y="93">
              {i === 6 ? 'Results' : g}
            </text>
            <text x="308" y="95">
              /films
            </text>
            <text x="578" y="82">
              3 films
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
            r="8"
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
          <div className="trace" key={i}>
            {[
              g,
              [
                'HTML field',
                'POST body',
                'Flask route',
                'Python value',
                'JSON records',
                'HTML response',
                'Browser',
              ][i],
              i >= 4 ? titles.join(' · ') : 'genre=' + g,
            ].map((x, k) => (
              <span key={k}>{x}</span>
            ))}
          </div>
          <pre className="active-code">{snippets[i]}</pre>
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
      <h3>Explore the seven original stations</h3>
      {stations.map(([name], j) => (
        <button
          key={name}
          aria-pressed={station === j}
          onClick={() => visit(j)}
        >
          {j + 1}　{name}
        </button>
      ))}
      <div className="duo inset">
        <Shot
          id={'lab' + (station + 1)}
          label={stations[station][0] + ' · original station'}
        />
        <div>
          <span className="eyebrow">Station 0{station + 1} / 07</span>
          <h3>{stations[station][0]}</h3>
          <p>{stations[station][1]}</p>
          <pre>
            {
              [
                'Browser → Flask → data',
                'name="genre" → comedy',
                'POST /choice',
                'request.form["genre"]',
                '{"genre": "comedy"}',
                'film["genre"] == choice',
                'Python → template → browser',
              ][station]
            }
          </pre>
          {station < 3 && (
            <Shot
              id={['architecture', 'form', 'post'][station]}
              label="Creator capture · compare the task layout"
            />
          )}
        </div>
      </div>
    </>
  )
}
function Score() {
  const [attempts, record] = useState<string[]>([]),
    [reveal, show] = useState(false),
    [same, compare] = useState(true)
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
      <div id="comparison">
        <p>
          Two fictional learners, one form. Only the first attempt earns a
          point. A correct retry still opens the next station.
        </p>
        <button aria-pressed={same} onClick={() => compare(true)}>
          Same score
        </button>
        <button aria-pressed={!same} onClick={() => compare(false)}>
          Different attempts
        </button>
        <div className="duo profiles">
          {[0, 1].map((j) => (
            <div key={j}>
              <svg viewBox="-20 -15 175 175" aria-hidden="true">
                <Student variant={j + 1} active={!!j && (same || reveal)} />
              </svg>
              <h3>
                Learner {'AB'[j]}　{j && !same ? 0 : 1}/1
              </h3>
              <pre>
                {!j || same
                  ? 'POST ✓   Complete'
                  : reveal
                    ? 'GET × → POST ✓'
                    : 'GET ×   Hint received'}
              </pre>
              {!j
                ? 'Guessed POST on the first try.'
                : same
                  ? 'Read method="post" and explained why the browser uses POST.'
                  : reveal
                    ? 'Rechecked the attribute and corrected the answer.'
                    : 'Assumed the default method, GET.'}
            </div>
          ))}
        </div>
        {!same && (
          <button onClick={() => show(!reveal)}>
            {reveal ? 'Replay comparison' : 'Show B’s revision'}
          </button>
        )}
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
  return name === 'movie' ? <Movie /> : <Score />
}

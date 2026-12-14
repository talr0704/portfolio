import PracticeExamples from './PracticeExamples'
import { lazy, Suspense, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '../styles/coding.css'
const Studio = lazy(() => import('./Studio'))
const needs = [
  [
    'Programming literacy',
    'English commands and punctuation slow down typing',
    'Type commands with visual key cues',
    'Typing',
    'Check each character',
  ],
  [
    'Programming literacy',
    'Syntax and indentation are hard to see',
    'Move lines into a conditional',
    'Indentation',
    'Compare block levels',
  ],
  [
    'Conceptual understanding',
    'Copying can hide gaps in understanding',
    'Trace a variable before running',
    'Prediction',
    'Explain the output',
  ],
  [
    'Conceptual understanding',
    'Connections between files feel invisible',
    'Follow a field across files',
    'Architecture lab',
    'Locate a missing key',
  ],
  [
    'Independent problem-solving',
    'Starting a program alone is difficult',
    'Build a statement from parts',
    'Syntax builder',
    'Check each slot',
  ],
  [
    'Independent problem-solving',
    'Each error prompts a call for help',
    'Edit a faulty line',
    'Debugging',
    'Compare with a solution',
  ],
  [
    'Learning flexibility',
    'Learners progress at different speeds',
    'Order a request at your own pace',
    'Sequencing',
    'Check dependencies',
  ],
  [
    'Learning flexibility',
    'Practice stops when class ends',
    'Revisit a command at home',
    'Code completion',
    'Check missing terms',
  ],
  [
    'Learning flexibility',
    'Early finishers need a next step',
    'Write and run a new solution',
    'Python editor',
    'Compare output',
  ],
]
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
function Map() {
  const [i, pick] = useState(1)
  return (
    <div className="duo">
      <div>
        {needs.map(([area, n], j) => (
          <div key={n}>
            {area !== needs[j - 1]?.[0] && <h3>{area}</h3>}
            <button aria-pressed={i === j} onClick={() => pick(j)}>
              {n} <span>↗</span>
            </button>
          </div>
        ))}
      </div>
      <div className="codingTree" aria-live="polite">
        <small>Design response / 0{i + 1}</small>
        {needs[i].slice(2).map((n, j) => (
          <div key={n}>
            {['Learner action', 'Interaction', 'Feedback'][j]}
            <strong>{n}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
function Portrait({ n }: { n: number }) {
  return (
    <svg
      viewBox="0 0 300 160"
      aria-hidden="true"
      fill={['#c3d3b7', '#ffe4bd', '#f6de82'][n]}
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <path d="M12 148h276" />
      <rect x="145" y="12" width="128" height="82" rx="4" />
      {n === 0 ? (
        <path d="M160 30h68m-55 14h70m-70 14h50m-63 14h50" />
      ) : n === 1 ? (
        <path
          fill="ivory"
          d="M207 12v82m-62-40h128m-128 0 25-20 37 20 34-15 32 15"
        />
      ) : (
        <path d="m160 76 35-36 24 16 36-32m-15 0h15v15" fill="none" />
      )}
      <path d="M36 148q0-66 53-66t51 66" />
      <path
        fill="#fff7e7"
        d="M72 91V66Q47 22 91 21Q119 20 117 53l7 10-8 1q0 19-20 16v11q-9 10-24 0Z"
      />
      <path
        fill="currentColor"
        d={
          n === 1
            ? 'M113 33q-10 10-32 8l-12 50H42Q36 3 89 12q29 2 24 21'
            : 'M115 33q-19 9-29 4l-6 17q-16-8-8 17-26-11-14-34-2-23 26-21 20-11 31 17'
        }
      />
      <circle cx="108" cy="52" r="1.6" />
      <path d="M116 70q-5 3-9-2M60 122l24 15h40" fill="none" />
      <path d="M97 147h127l15-58h-96l-14 51H97Z" fill="#faf8ee" />
      <text
        x="165"
        y="121"
        fill="currentColor"
        stroke="none"
        fontFamily="monospace"
      >
        {['&lt;/&gt;', '( )', '+1'][n]}
      </text>
    </svg>
  )
}
function Demo({ name }: { name: string }) {
  return (
    <Suspense fallback={<p role="status">Loading exercise…</p>}>
      <Studio name={name} />
    </Suspense>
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
          </a> <a href="#original-examples">Original screens ↓</a>
        </div>
        <figure>
          <img
            width="650"
            height="580"
            src={import.meta.env.BASE_URL + 'coding-studio.svg'}
            alt="An illustrated Python editor prints Open when seats are available, surrounded by SQL fragments, a keyboard and lab stations."
          />
          <figcaption>
            Concept illustration created for this portfolio
          </figcaption>
        </figure>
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
      <PracticeExamples/>
      <Chapter
        id="challenge"
        label="01   /   The learning challenge"
        title="Knowing the code is not the same as understanding it."
        theme="sage"
      >
        <div className="duo">
          <div>
            <pre>seats = 3{'\n'}print(seats) → 3</pre>
            <h3>Follow an example</h3>
            <p>
              Copying a working line gives a beginner a starting point. Seeing 3
              on screen tells me little about whether they could explain or
              change the program.
            </p>
          </div>
          <div>
            <pre>seats = 3{'\n'}print(seats - 1) → ?</pre>
            <h3>Change one detail</h3>
            <p>
              One ticket sells. Predict the new count, write the expression and
              explain it. Run the program, observe the result, then correct and
              retry.
            </p>
          </div>
        </div>
      </Chapter>
      <Chapter
        id="needs"
        label="02   /   Nine observed needs"
        title="Where did learners get stuck?"
      >
        <p>
          I grouped the difficulties I observed into four themes for this case
          study. Choose a need to trace one possible design response.
        </p>
        <Map />
      </Chapter>
      <Chapter
        id="strategy"
        label="03   /   Instructional decisions"
        title="Different skills require different interactions."
        theme="yellow"
      >
        <p>
          I started with the objective, identified the skill and adjusted the
          difficulty. Removing typing lets a learner concentrate on logic.
          Bringing the editor back tests whether they can express that logic
          independently.
        </p>
        <div className="matrix">
          {[
            ['Objective', 'Learner action', 'Format', 'Feedback'],
            ['Structure', 'Shift a line', 'Indentation', 'Block depth'],
            ['Fluency', 'Type a command', 'Typing', 'Character cues'],
            ['Syntax', 'Assemble parts', 'Code assembly', 'Slot checks'],
            ['Control flow', 'Sort steps', 'Ordering', 'Sequence check'],
            ['Application', 'Write and run', 'Python editor', 'Output check'],
            ['Architecture', 'Trace data', 'Movie lab', 'Attempt review'],
          ].map((row) => (
            <div key={row[0]}>
              {row.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="ecosystem"
        label="04   /   Content architecture"
        title="Six ways into practice."
      >
        <div className="duo">
          <div>
            <h3>56 coding challenges</h3>
            <p>
              Fundamentals gave learners a place to revisit gaps. Three years of
              project practice tied skills to classwork. Mini projects invited
              independent experimentation.
            </p>
            <p>
              <b>06 · Programming English and typing</b> runs alongside the five
              coding categories. Both typing and the separate architecture lab
              sit outside the count.
            </p>
          </div>
          <div id="distribution">
            {[31, 10, 2, 11, 2].map((n, i) => (
              <div key={i}>
                0{i + 1}　
                {
                  [
                    'Programming fundamentals',
                    'Year 1 project practice',
                    'Year 2 project practice',
                    'Year 3 project practice',
                    'Independent mini projects',
                  ][i]
                }
                <b>{n}</b>
                <div style={{ width: (n / 31) * 100 + '%' }} />
              </div>
            ))}
            <small>Available challenges by category</small>
          </div>
        </div>
        <h3>One platform, different learning moments.</h3>
        <p>
          Illustrative scenarios across required assignments and optional
          practice
        </p>
        <div className="three">
          {[
            'In class, a learner tries a condition just introduced by the instructor.',
            'At home, a learner revisits punctuation and checks each attempt independently.',
            'Finished early, a learner tackles a mini project while classmates complete the assignment.',
          ].map((t, i) => (
            <div key={t}>
              <Portrait n={i} />
              {t}
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="library"
        label="05   /   Interaction design library"
        title="Ten ways to ask a question."
        theme="sage"
      >
        <p>
          These original examples illustrate the question renderer. Open a
          format to see the learning decision and how the answer is checked.
          Python execution, typing and the lab have their own logic.
        </p>
        {formats.map(([name, example, action, check], i) => (
          <details key={name} open={i === 0}>
            <summary>
              <span>
                {String(i + 1).padStart(2, '0')}　{name}
              </span>
              <code>{example}</code>
            </summary>
            <p>
              {action} <b>{check}</b> The result determines which feedback
              appears.
            </p>
          </details>
        ))}
      </Chapter>
      <Chapter
        id="play"
        label="06   /   Interactive playground"
        title="Experience the learning design."
      >
        <p>
          Original interactive demonstrations created for this portfolio,
          illustrating the interaction patterns used in the project.
        </p>
        <Demo name="play" />
      </Chapter>
      <Chapter
        id="python"
        label="07   /   Browser-based Python"
        title="What happens when I press Run?"
        theme="forest"
      >
        <p>
          Pyodide runs Python in the browser. The editor captures the learner’s
          code, the interpreter produces output and a separate check compares it
          with the target. Different solutions can print the same result.
        </p>
        <div className="flow">
          Input → Python code → Pyodide → Printed output → Expected value →
          Feedback
        </div>
        <Demo name="python" />
      </Chapter>
      <Chapter
        id="keyboard"
        label="08   /   Programming literacy"
        title="Learning the language of programming."
      >
        <div className="duo">
          <div>
            <h3>01　Python commands</h3>
            <p>Recognize and type the words behind common operations.</p>
            <h3>02　Code lines and indentation</h3>
            <p>
              Combine quotes, brackets and parentheses with line breaks and
              indentation.
            </p>
            <h3>03　Shortcuts and symbols</h3>
            <p>
              Locate symbols and practice shortcuts. The original tracked
              accuracy, correct characters per minute, path progress and a
              completion streak.
            </p>
          </div>
          <Demo name="keys" />
        </div>
      </Chapter>
      <Chapter
        id="movie"
        label="09   /   Featured experience     •     Movie recommendation lab"
        title="Teaching students how software works as a system."
        theme="peach"
      >
        <p>
          A genre starts as a choice on a page and ends as a condition in
          Python. I used seven stations to make each handoff visible. Both the
          original lab and this new browser simulation model Flask locally.
        </p>
        <Demo name="movie" />
      </Chapter>
      <Chapter
        id="feedback"
        label="10   /   Formative assessment"
        title="Every attempt is an opportunity to learn."
      >
        <p>
          Immediate feedback gave learners a way to find a mistake, make a
          change and experience success without waiting for an instructor. Try a
          wrong answer to see a new example of a revision hint.
        </p>
        <Demo name="score" />
      </Chapter>
      <Chapter
        id="report"
        label="11   /   Progress and reporting"
        title="The learner decides when to share."
        theme="sage"
      >
        <div className="duo">
          <div>
            <p>
              The editor saved code in local browser storage. The lab separately
              saved progress and attempt history. Its review paired responses
              with expected answers so learners could revisit the reasoning
              behind a score.
            </p>
            <p>
              Reporting opened a prefilled Google Form for the learner to review
              and submit manually.
            </p>
          </div>
          <div className="receipt">
            <b>Fictional review　/　01</b>
            <pre>
              Choice → Local save → Review{'\n\n'}Expected POST{'\n'}Attempt 1
              GET ×{'\n'}Attempt 2 POST ✓{'\n'}First try 0 / 1
            </pre>
            Prefill → Learner review → Manual submission
            <br />
            <small>Illustration only. No data leaves this demo.</small>
          </div>
        </div>
      </Chapter>
      <Chapter
        id="technology"
        label="12   /   Technical development"
        title="Building the technology behind the learning experience."
      >
        <p>
          I built the interface with HTML, CSS and JavaScript. A challenge
          definition could point to a practice question. A dispatcher read its
          type and passed the data to the corresponding renderer. Multi-step
          practice could present several questions in sequence.
        </p>
        <div className="duo">
          <pre>
            {
              '// Illustrative definition\n{\n  type: "predictOutput",\n  expression: "2 ** 3",\n  options: [6, 8],\n  correctIndex: 1\n}'
            }
          </pre>
          <div className="codingRoutes">
            {[
              'Question data → Renderer → Response → Rule → Feedback',
              'Editor ↔ Local draft → Pyodide → Output check',
              'Typing set → Input comparison → Live metrics',
              'Lab ↔ Saved attempts → Review → Google Form',
            ].map((t) => (
              <div key={t}>{t}</div>
            ))}
          </div>
        </div>
        <p>
          AI assisted development. In the practice questions, predefined checks
          select the feedback. A language model has no role in evaluating the
          response.
        </p>
        <h3>Two reading directions, one task</h3>
        <div className="duo">
          <p>
            The original paired Hebrew instructions with left-to-right code. In
            this example, the prompt and expression have separate directions so
            punctuation stays in place. The portfolio demos also offer visible
            focus, button-based ordering and text feedback.
          </p>
          <div className="receipt">
            <p lang="he" dir="rtl">
              מה יודפס על המסך?
            </p>
            <code dir="ltr">print("Ticket", 2 + 3)</code>
          </div>
        </div>
      </Chapter>
      <Chapter
        id="improve"
        label="13   /   Continuous improvement"
        title="Practice shaped the next revision."
        theme="yellow"
      >
        <div className="three">
          {[
            'Learn from student and instructor feedback during use.',
            'Identify friction, refine the interface and clarify feedback.',
            'Fix technical issues, add formats and exercises, then return to practice.',
          ].map((t, i) => (
            <div key={t}>
              <svg
                viewBox="0 0 320 164"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="var(--paper)"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {i === 0 ? (
                  <g transform="rotate(-6 150 80)">
                    <path d="M50 26h130v80H96l-25 18v-18H50Z" fill="#b9d0b4" />
                    <path d="M70 49h80M70 66h60" />
                    <path d="M132 59h130v68h-19v17l-24-17h-87Z" />
                    <path d="M152 83h85M152 102h45" />
                  </g>
                ) : i === 1 ? (
                  <g>
                    <rect x="40" y="25" width="214" height="115" rx="7" />
                    <path d="M40 48h214M62 69h120M62 84h70" />
                    <rect
                      x="62"
                      y="101"
                      width="72"
                      height="21"
                      fill="#b9d0b4"
                    />
                    <path d="M195 74h81v36h-58l-15 15v-15h-8Z" fill="#ffbc90" />
                    <text
                      x="210"
                      y="99"
                      fill="currentColor"
                      stroke="none"
                      fontFamily="monospace"
                    >
                      Hint
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect
                      x="61"
                      y="24"
                      width="187"
                      height="112"
                      rx="8"
                      fill="#243029"
                    />
                    <path
                      d="M125 60l-24 20 24 20m58-40 24 20-24 20m-20-52-18 64"
                      stroke="white"
                      fill="none"
                    />
                    <circle cx="238" cy="110" r="33" fill="#b9d0b4" />
                    <path d="m223 110 10 9 20-22" strokeWidth="5" fill="none" />
                  </g>
                )}
                <path d="M280 48q26 0 26 26v9l-7-9m7 9 7-9" fill="none" />
              </svg>
              {t}
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter
        id="impact"
        label="14   /   In use"
        title="Observed Project Impact"
        theme="forest"
      >
        <div className="codingRoutes">
          {[
            'Greater independence and less reliance on instructors',
            'Improved typing and problem-solving skills',
            'Positive feedback from students and instructors',
          ].map((t) => (
            <h3 key={t}>{t}</h3>
          ))}
        </div>
        <p>
          These observations draw on my experience and verbal and written
          feedback during use. Historical quantitative data and the original
          feedback records are no longer available. The findings are
          qualitative.
        </p>
      </Chapter>
      <Chapter
        id="related"
        label="15   /   Reflection"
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

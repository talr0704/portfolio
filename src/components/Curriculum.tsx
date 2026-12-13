import { useState } from 'react'
import { Film, Library, CloudSun, AudioLines, Network } from 'lucide-react'
import { ImageGallery, UserFlow } from './Projects'
import './curriculum.css'

const modules = [
  {
    title: 'MovieMatch', icon: Film, focus: 'Weighted decisions', color: '#f4d6c9',
    alt: 'Hebrew movie picker with type, genre and duration menus',
    goal: 'Start with a familiar choice. Students turn preferences into conditions, then use a loop to compare ten titles. Can a film longer than the requested duration still win?',
    flow: ['HTML form', 'Flask POST', 'Score JSON titles', 'Best match'],
    detail: 'I assigned 4 points to format, 5 to genre and 3 to duration. A longer film can still earn 9 points. The first title wins a tie because the loop replaces the leader only for a higher score. This is a rule-based algorithm.',
  },
  {
    title: 'Book Manager', icon: Library, focus: 'Persistent data', color: '#e2dfef',
    alt: 'Book list with sample records, entry form and author search',
    goal: 'MovieMatch reads a fixed list. Here students add their own records and check which values survive a page reload. They connect each field on screen to a column in a relational database.',
    flow: ['Book form', 'Flask route', 'SQLite query', 'Rendered collection'],
    detail: 'I created a books table with an auto-incrementing integer ID, text fields for title and author, and an integer year. The application inserts records, lists books, searches by author with a parameterized LIKE query and can clear the whole table.',
  },
  {
    title: 'Weather App', icon: CloudSun, focus: 'External APIs', color: '#cbeafa',
    alt: 'Hebrew city and forecast selector for daily or weekly weather',
    goal: 'What changes when the data belongs to another service? Students trace a city selection across the browser and server, then turn a JSON response into a daily view or a weekly list.',
    flow: ['City + period', 'JavaScript Fetch', 'Flask /api/weather', 'Visual Crossing', 'JSON → browser'],
    detail: 'I used Python Requests on the server to request metric forecasts. JavaScript reads the returned days array. The daily view includes humidity, wind and temperature extremes. The weekly view pairs each date with temperature and conditions.',
  },
  {
    title: 'Siri', icon: AudioLines, focus: 'Interactive audio', color: '#d3eddf',
    alt: 'Shirly assistant input with a typed joke request and Funny selected',
    goal: 'Students reuse the browser request pattern to deliver sound. They follow a typed question through the response rules and identify where text becomes playable audio.',
    flow: ['Typed input', 'POST /ask', 'Keyword + tone', 'gTTS → MP3', 'Browser playback'],
    detail: 'The interface calls the assistant Shirly. I wrote rules for time, jokes and a fallback answer, then applied one of four personalities. gTTS converts the English response into a uniquely named audio file. The browser receives the answer and file URL. Input is typed and responses are scripted.',
  },
  {
    title: 'AI Scam Detector', icon: Network, focus: 'Supervised learning', color: '#e1def7',
    alt: 'Hebrew message classification and labeled training forms',
    goal: 'Return to the first project’s question of how software makes a decision. This time students label examples, train a model and examine how its predictions depend on the training set.',
    flow: ['28 labeled messages', 'CountVectorizer', 'Train decision tree', 'New word counts', 'Prediction'],
    detail: 'I used 15 scam and 13 normal examples. Scikit-learn converts each message into word counts. A decision tree learns splits on those counts and follows them to a predicted label. I set max_depth to 5 and random_state to 42. Adding a labeled example rebuilds the vocabulary and retrains the tree. This small classroom model has no validated security performance.',
  },
]

function Score() {
  const [active, set] = useState([true, true, false])
  return <fieldset><legend>Scoring simulation · adjust one candidate</legend>
    {['Format +4', 'Genre +5', 'Within duration +3'].map((label,i) =>
      <label key={label}><input type="checkbox" checked={active[i]} onChange={() => set(active.map((v,j) => j === i ? !v : v))} /> {label}</label>)}
    <output>{active.reduce((sum,on,i) => sum + (on ? [4,5,3][i] : 0),0)} / 12 points</output>
  </fieldset>
}

function Counts() {
  const [input,set] = useState('Meeting today, meeting tomorrow')
  const tokens = input.toLowerCase().match(/[a-z0-9_]{2,}/g) ?? []
  return <fieldset><legend>Bag of Words · illustrative English vocabulary</legend>
    <label>Try repeating a word <input type="text" maxLength={100} value={input} onChange={e=>set(e.target.value)} /></label>
    <output>{[...new Set(tokens)].sort().map(t=>t+' × '+tokens.filter(w=>w===t).length).join(' · ') || 'Enter a word with two or more letters'}</output>
    <small>Local word counts only. The original classifier uses a fixed training vocabulary.</small>
  </fieldset>
}

const materials = [
  ['Lesson plans','I paired objectives with demonstrations and practice so instructors could plan each session.'],
  ['Presentations','I put concepts beside code demonstrations so students could follow each step.'],
  ['Technical explanations','I broke application logic into steps that young learners could trace.'],
  ['Infographics','I illustrated algorithms so students could follow the decisions inside a loop.'],
  ['Visual learning materials','I diagrammed the relationships between interfaces, servers and data.'],
  ['Coding activities','I designed hands-on exercises that let students build one working feature at a time.'],
  ['Recorded demonstrations','I recorded development walkthroughs so instructors could replay difficult steps before class.'],
  ['Instructor training','I wrote implementation guidance to help instructors prepare and demonstrate the projects.'],
]

export default function Curriculum() {
  return <div className="curriculum">
    <p className="eyebrow">Year 3 · Project-based learning</p>
    <h2>Five projects, one learning journey</h2>
    <nav aria-label="Annual curriculum roadmap">{modules.map(({title,icon:Icon,focus,color},i)=>
      <a href={'#module-'+i} key={title} style={{background:color}}><Icon aria-hidden /> 0{i+1}<strong>{title}</strong>{focus}</a>)}</nav>
    {modules.map(({title,focus,goal,detail,flow,alt,color},i)=>
      <section key={title} id={'module-'+i} className="module">
        <div>
          <p className="eyebrow">0{i+1} / {focus}</p><h2>{title}</h2><p>{goal}</p>
          <details><summary>How I built it</summary><p>{detail}</p></details>
          {i===0 && <Score />}{i===4 && <Counts />}
        </div>
        <div className="capture" style={{background:color}}><ImageGallery images={[{src:'curriculum/'+(i+1)+'.png',alt,width:i===3?640:1280,height:[850,1004,850,410,1030][i]}]} /></div>
        <UserFlow steps={flow} />
        <a className="text-link" href={i<4?'#module-'+(i+1):'#teaching'}>Next · {modules[i+1]?.title ?? 'Learning design'} ↓</a>
      </section>)}
    <section id="teaching">
      <p className="eyebrow">Instructional design</p><h2>From working code to a teachable lesson</h2>
      <p>I worked backwards from what students should be able to build. For example, a recommendation score connects a visible result to three conditions. Changing one preference gives students a way to predict the outcome and debug their reasoning.</p>
      <UserFlow steps={['Software system','Technical concepts','Learning objectives','Guided explanation','Practice','Working project']} />
      <h3>What I owned</h3>
      <UserFlow steps={['Annual plan & objectives','Full-stack development','Lesson design','Visual communication','Multimedia production','Instructor preparation & support']} />
      <h2>Learning deliverables</h2>
      <dl>{materials.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      <h2>Preparing instructors</h2>
      <p>I built a set of resources around each application. Instructors could review the lesson plan, replay a technical walkthrough and prepare the exercises before demonstrating the code to a class.</p>
      <UserFlow steps={['Curriculum developer','Five apps & teaching resources','10 instructors','Approximately 70–80 students']} />
      <h2>Intended learning outcomes</h2>
      <p>I wanted students to break problems into smaller tasks, write and debug applications independently, connect interactive interfaces to servers, manage databases, integrate APIs and explain how a trained classifier differs from handwritten rules.</p>
      <h3>Technology across the year</h3>
      <dl>{[['Interfaces','HTML, CSS, JavaScript, Fetch'],['Server','Python, Flask, Jinja, Requests'],['Data','SQL, SQLite, JSON, CSV'],['Services & audio','Visual Crossing, gTTS, MP3'],['Machine learning','Scikit-learn, CountVectorizer, DecisionTreeClassifier']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <h2>One year of development and delivery</h2>
      <p>I independently designed the annual curriculum, developed all five applications and produced the complete teaching materials. Ten instructors supported delivery to approximately 70–80 students aged 12–16.</p>
      <p><small>Original instructional materials are not publicly displayed out of respect for the organization's intellectual property.</small></p>
    </section>
  </div>
}

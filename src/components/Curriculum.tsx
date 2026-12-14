import { Books, Weather, Scoring, Tree, Voice } from "./Labs"
import { Film, Library, CloudSun, AudioLines, Network, ArrowDown, CodeXml, BookOpen, Presentation, Users, GraduationCap } from 'lucide-react'
import { ImageGallery } from './Projects'
import './curriculum.css'

const modules = [
  {
    title: 'MovieMatch', icon: Film, focus: 'Weighted decisions', color: '#f4d6c9',
    goal: 'Start with a familiar choice. Students turn preferences into conditions, then use a loop to compare ten titles. Can a film longer than the requested duration still win?',
    detail: 'I assigned 4 points to format, 5 to genre and 3 to duration. A longer film can still earn 9 points. The first title wins a tie because the loop replaces the leader only for a higher score. This is a rule-based algorithm.',
  },
  {
    title: 'Book Manager', icon: Library, focus: 'Persistent data', color: '#e2dfef',
    goal: 'MovieMatch reads a fixed list. Here students add their own records and check which values survive a page reload. They connect each field on screen to a column in a relational database.',
    detail: 'I created a books table with an auto-incrementing integer ID, text fields for title and author, and an integer year. The application inserts records, lists books, searches by author with a parameterized LIKE query and can clear the whole table.',
  },
  {
    title: 'Weather App', icon: CloudSun, focus: 'External APIs', color: '#cbeafa',
    goal: 'What changes when the data belongs to another service? Students trace a city selection across the browser and server, then turn a JSON response into a daily view or a weekly list.',
    detail: 'I used Python Requests on the server to request metric forecasts. JavaScript reads the returned days array. The daily view includes humidity, wind and temperature extremes. The weekly view pairs each date with temperature and conditions.',
  },
  {
    title: "Siri · Shirly", icon: AudioLines, focus: 'Interactive audio', color: '#d3eddf',
    goal: 'Students reuse the browser request pattern to deliver sound. They follow a typed question through the response rules and identify where text becomes playable audio.',
    detail: 'I wrote rules for time, jokes and a fallback answer, then applied one of four personalities. gTTS converts the English response into a uniquely named audio file. The browser receives the answer and file URL. Input is typed and responses are scripted.',
  },
  {
    title: 'AI Scam Detector', icon: Network, focus: 'Supervised learning', color: '#e1def7',
    goal: 'Return to the first project’s question of how software makes a decision. This time students label examples, train a model and examine how its predictions depend on the training set.',
    detail: 'I used 15 scam and 13 normal examples. Scikit-learn converts each message into word counts. A decision tree learns splits on those counts and follows them to a predicted label. I set max_depth to 5 and random_state to 42. Adding a labeled example rebuilds the vocabulary and retrains the tree. This small classroom model has no validated security performance.',
  },
]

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

const progression=['Python logic & algorithms','SQL & persistence','APIs & asynchronous requests','Interactive audio','NLP & supervised learning']
const frames = [
  [['movie',1837,837,'MovieMatch preference form'],['result',713,888,'Nine-point recommendation'],['catalogue',1848,1005,'Browse the catalogue']],
  [['books',1487,916,'Saved books and publication years'],['books-form',1333,623,'Insert, find by author or clear all books']],
  [['forecast',1232,876,'Tel Aviv forecast with temperature, humidity and wind'],['city',1097,898,'Location and forecast period selection']],
  [['shirly',1913,1017,'Shirly responds to a typed question and plays the joke'],['tone',1007,292,'Four selectable response styles']],
  [['detector',1853,1020,'Model prediction and training forms']],
] as const
const stages=[
  [CodeXml,'Curriculum architecture','I sequenced five software builds around one question. How does a program decide what to do?'],
  [BookOpen,'Learning objectives','I translated each new technical concept into something students could build, explain and debug.'],
  [Presentation,'Delivery','I developed lesson materials and recorded walkthroughs so instructors could prepare and demonstrate each build.'],
] as const

function Ecosystem(){
  return <section className="eco">
    <p className="eyebrow">Learning design · Year 3 at MindPlay</p>
    <h2>More than five applications. A complete learning ecosystem.</h2>
    <div className="blueprint">{stages.map(([Icon,title,desc])=><div key={title}><Icon aria-hidden/><h3>{title}</h3><p>{desc}</p></div>)}</div>
    <div className="resources">{[['Plan each lesson',0,2],['Make logic visible',1,3],['Practice in code',4,5],['Prepare instructors',6,7]].map(([name,...ids])=>
      <div key={name}><h3>{name}</h3>{ids.map(id=><details key={id}><summary>{materials[+id][0]}</summary><p>{materials[+id][1]}</p></details>)}</div>)}</div>
    <div className="delivery"><div><strong>5 working applications</strong><p>Lesson plans, visuals and exercises</p><p>Technical recordings and teaching guides</p></div>
    <ArrowDown aria-hidden/><div><Users/><strong>10 instructors</strong><p>Review the build, rehearse the explanation and guide practice.</p></div>
    <ArrowDown aria-hidden/><div><GraduationCap/><strong>≈ 70–80 students</strong><p>Learn through building, testing and revising each project.</p></div></div>
  </section>
}

function Lesson(){
  return <div className="lesson">
    <p className="eyebrow">Instructional design in practice · new portfolio illustration</p>
    <h3>Can a 90-minute film win a 45-minute search?</h3>
    <p>This example illustrates my approach. It was created for this portfolio.</p>
    <ol>{[
      ['Concept','A weighted preference adds points. A strict filter removes a title.'],
      ['Objective','Predict which film wins and explain why a longer film can outrank a shorter one.'],
      ['Explanation','Think of three judges with 4, 5 and 3 votes. The first two together can outvote the last.'],
    ].map(([title,desc])=><li key={title}><b>{title}</b>{desc}</li>)}</ol>
    <h4>04 / Test the prediction</h4><Scoring/>
    <div className="challenge"><p><b>05 / Programming challenge</b>Skip titles over the limit before adding points. What changes when you run the same search?</p>
    <p><b>06 / Connect it to MovieMatch</b>With Movie, Comedy and 45 minutes selected, Shrek wins 9 to 8. A strict limit would give Brooklyn Nine-Nine the win instead.</p></div>
  </div>
}

export default function Curriculum(){
  return <div className="curriculum">
    <Ecosystem/>
    <p className="eyebrow">Annual roadmap</p>
    <h2>From writing rules to training a model</h2>
    <p>Each project adds a skill to the previous one. This is the learning sequence. Each application uses its own combination of tools.</p>
    <nav aria-label="Annual curriculum roadmap">{modules.map(({title,icon:Icon,color},i)=>
      <a href={'#module-'+i} key={title} style={{background:color}}><Icon aria-hidden/> 0{i+1}<strong>{title}</strong>{i>0?'＋ ':''}{progression[i]}
      <span className="steps" aria-hidden>{modules.slice(0,i+1).map(m=><i key={m.title} style={{background:m.color}}/>)}</span></a>)}</nav>
    {modules.map(({title,focus,goal,detail,color},i)=>{
      const Lab=[Lesson,Books,Weather,Voice,Tree][i]
      return <section key={title} id={'module-'+i} className="module">
        <div><p className="eyebrow">0{i+1} / {focus}</p><h2>{title}</h2><p>{goal}</p><p>{detail}</p></div>
        <div className="capture" style={{background:color}}><ImageGallery images={frames[i].map(([file,width,height,alt])=>({src:'curriculum/'+file+'.png',width,height,alt,caption:alt}))}/></div>
        <Lab/>
        <a className="text-link" href={i<4?'#module-'+(i+1):'#teaching'}>Next · {modules[i+1]?.title ?? 'Project reflection'} ↓</a>
      </section>
    })}
    <section id="teaching"><p className="eyebrow">End-to-end ownership</p><h2>One year, from first rule to trained model.</h2>
    <p>I built all five applications and designed the learning materials that connected them. The goal for students aged 12–16 was to explain a decision in code, test it and debug it independently. I supported 10 instructors delivering that progression to approximately 70–80 students.</p>
    <small>Original instructional materials are not publicly displayed out of respect for the organization's intellectual property.</small></section>
  </div>
}

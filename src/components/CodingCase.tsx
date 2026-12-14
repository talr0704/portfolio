import PracticeExamples from './PracticeExamples'
import {lazy,Suspense,useEffect,useRef,useState,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {publishedProjects,type Project} from '../data/projects'
import {assetUrl} from './Projects'
import './coding-case.css'

const Practice=lazy(()=>import('./PracticeLabs').then(m=>({default:m.Playground})))
const Python=lazy(()=>import('./PracticeLabs').then(m=>({default:m.Python})))
const Keyboard=lazy(()=>import('./PracticeLabs').then(m=>({default:m.Keyboard})))
const Cinema=lazy(()=>import('./PracticeLabs').then(m=>({default:m.Cinema})))
const Score=lazy(()=>import('./PracticeLabs').then(m=>({default:m.Score})))
const Needs=lazy(()=>import('./PracticeGuide').then(m=>({default:m.Needs})))
const Library=lazy(()=>import('./PracticeGuide').then(m=>({default:m.Library})))

function Nearby({children}:{children:ReactNode}){
 const box=useRef<HTMLDivElement>(null),[on,set]=useState(false)
 useEffect(()=>{
  if(!('IntersectionObserver' in window)){set(true);return}
  const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){set(true);observer.disconnect()}},{rootMargin:'900px'})
  observer.observe(box.current!)
  return ()=>observer.disconnect()
 },[])
 return <div ref={box} className="ic-load">{on?<Suspense fallback={<p role="status">Loading activity…</p>}>{children}</Suspense>:<button onClick={()=>set(true)}>Open activity</button>}</div>
}
function Path({steps}:{steps:string[]}){
 return <ol className="ic-path">{steps.map(t=><li key={t}>{t}</li>)}</ol>
}
function Learner({scene}:{scene:number}){
 return <svg viewBox="0 0 320 185" aria-hidden="true" stroke="#283329" strokeWidth="2.6" strokeLinejoin="round" fill="#fffdf6">
 <path fill={['#c8dbce','#f6de82','#d9bfa4'][scene%3]} stroke="none" d="M18 163Q-12 54 107 22T303 163Z"/>
 {scene===1?<path d="M24 93V20h75v73H24Zm36 -72v72m-36 -36h75" />:<path d="M110 105V13H296V105Z" fill="#283329"/>}
 <text x={scene===1?159:148} y="52" fontSize="17" stroke="none" fill={scene===1?'#283329':'white'} fontFamily="monospace">{['print(2 + 2)','Review','Next task','print(4)','What if…','Try again'][scene]}</text>
 {scene!==1&&<path d="M156 74h88m-88 12h51" stroke="#f6de82"/>}
 <path d="M40 164Q41 111 89 99L125 123L134 164Z" fill={scene%2?'#9bb18e':'#f6de82'}/>
 <path d="M76 89L82 110Q110 130 109 101Q133 104 128 83l7 -3 -13 -30 -50 5Z" fill="#e5af86"/>
 <path d="M80 94Q43 87 65 53Q62 36 93 40Q127 25 130 57L93 70L89 87Z" fill="#283329"/>
 <circle cx="119" cy="73" r="1"/><path d="M118 91l9 -3M66 130l22 24h75" fill="none"/>
 <path d="M112 158h47l19 -55h105l-20 61H112Z" fill="#a5b899"/><path d="M12 165H307M215 125l-8 8 8 6m12 -14 8 8 -8 6" fill="none"/>
 {scene>=3&&<g transform="translate(240 43) rotate(7)"><path d="M0 0h61v51H29l-12 13 1 -13H0Z" fill="#fffdf6"/><text stroke="none" fill="#283329" fontSize="26" x="17" y="35">{['4','?','✓'][scene-3]}</text></g>}</svg>
}
const groups=['Programming fundamentals','Year 1 projects','Year 2 projects','Year 3 projects','Independent mini projects']
const decisions=[
 ['Read a block','Shift lines','Indentation','Compare depth'],
 ['Recognize commands','Enter symbols','Typing','Flag a mismatch'],
 ['Understand syntax','Place tokens','Assembly','Check each slot'],
 ['Trace execution','Reorder steps','Sequence','Compare order'],
 ['Apply a concept','Write Python','Editor','Compare output'],
 ['Connect files','Follow a value','Movie lab','Review attempts']]
export default function CodingCase({project:p}:{project:Project}){
 return <article className="ic shell">
 <section id="scope"><Link to="/work" className="text-link">← All work</Link>
 <div className="ic-pair"><div><small>MindPlay · Learning technologies</small><h1>{p.title}</h1>
 <h3>From copying code to thinking like a programmer.</h3><p>{p.description}</p><a className="ic-main" href="#playground">Try the activities ↓</a> <a className="text-link" href="#original-examples">Original screens ↓</a></div>
 <figure><img width="600" height="510" alt={p.cover!.alt} src={assetUrl(p.cover!.src)}/><figcaption>Concept illustration · New examples created for this portfolio</figcaption></figure></div>
 <div className="ic-facts">{[['≈50–100','students'],['8–16','age range'],['56','challenge entries'],['10','question formats'],['7','lab stations'],['3','typing paths']].map(([n,t])=><div key={t}><b>{n}</b>{t}</div>)}</div>
 <p><b>{p.role}</b></p><p>{p.categories.join(' · ')}</p><p>{p.technologies?.join(' · ')}</p>
 <p>I identified the needs, defined the product, wrote exercises and designed the interface. I developed, tested, introduced and maintained the application independently of MindPlay Code.</p></section>

 <PracticeExamples/>
 <section id="challenge"><small>01 / The learning challenge</small><h2>Knowing the code is not the same as understanding it.</h2>
 <div className="ic-pair"><div><Learner scene={3}/><h3>Follow a worked example</h3><p>Copying a working line gives a beginner a starting point. Seeing 4 on screen tells us the line ran. Can they explain why?</p></div>
 <div><Learner scene={4}/><h3>Change the question</h3><p>Can you make 4 appear another way? Predict a result, build the expression and explain it. Run it, observe the output and revise it if needed.</p></div></div></section>

 <section id="needs"><small>02 / Learning needs</small><h2>Where did practice break down?</h2><p>I grouped nine classroom observations into four themes for this case study. Select one to see how it informed the product.</p><Nearby><Needs/></Nearby></section>

 <section id="strategy"><h2>Different skills require different interactions.</h2><p>I chose each format according to the objective, the action a learner needed to practice and the level of difficulty. Selecting one missing word asks less of a beginner than writing an entire program.</p>
 <div className="ic-model">{[['Objective','Action','Format','Feedback'],...decisions].map(row=><div key={row[0]}>{row.map(t=><span key={t}>{t}</span>)}</div>)}</div></section>

 <section id="ecosystem"><small>03 / Content architecture</small><h2>Six ways into practice</h2>
 <div className="ic-pair"><div><h3>56 challenge entries</h3><p>Each mark represents one available entry. The Year 3 total includes one gateway to the movie lab. Its seven stations sit inside it.</p>
 <div id="distribution">{groups.map((t,i)=><div key={t}>{t} <b>{[31,10,2,11,2][i]}</b><div aria-hidden="true">{Array.from({length:[31,10,2,11,2][i]},(_,j)=><i key={j}/>)}</div></div>)}</div></div>
 <div className="ic-branch"><b>Start with fundamentals</b><p>Revisit a concept or close a gap.</p><b>Practice alongside projects · Years 1–3</b><p>Apply the idea in increasingly complex contexts.</p><b>Explore a mini project</b><p>Make independent design choices.</p><b>Programming English & typing</b><p>Practice keyboard fluency alongside any route. This sixth category has its own exercises outside the 56.</p></div></div></section>

 <section id="contexts"><h2>One platform, different learning moments.</h2><div className="ic-three">{[['During class','Reinforce the lesson with a required task at the right level.'],['At home','Revisit earlier material independently and choose extra practice.'],['Finished early','Take on an optional extension while classmates finish.']].map(([t,d],i)=><div key={t}><Learner scene={i}/><h3>{t}</h3>{d}</div>)}</div><p>Activities varied by skill and readiness across ages 8–16. Choice was one way to encourage learners to keep practicing.</p></section>

 <section id="library"><small>04 / Interaction design library</small><h2>Ten ways to ask for an answer</h2><p>Explore the original question engine through new miniature examples. The typing paths and movie lab use separate logic.</p><Nearby><Library/></Nearby></section>
 <section id="playground"><small>05 / Practice playground</small><h2>Experience the learning design.</h2><p>Original interactive demonstrations created for this portfolio, illustrating the interaction patterns used in the project.</p><Nearby><Practice/></Nearby></section>

 <section id="python"><div className="ic-pair"><div><small>06 / Browser-based Python</small><h2>From a prediction to a program</h2><p>The original editor ran Python through Pyodide in the browser. The checker compared captured output with an expected result.</p><Path steps={['Write code','Run Python','Compare output','Revise']}/><p><b>Fixed simulation.</b> This example models one expression locally. It accepts one digit and does not execute Python.</p></div><Nearby><Python/></Nearby></div></section>

 <section id="literacy"><small>07 / Programming literacy</small><h2>Learning the language of programming.</h2><div className="ic-pair"><div><h3>01 · Python commands</h3><p>Practice English keywords until the letter sequence feels familiar.</p><h3>02 · Code lines and indentation</h3><p>Combine commands, quotes, brackets and spaces into a line.</p><h3>03 · Shortcuts and symbols</h3><p>Find a key combination and practice common editing actions.</p><p>The original interface displayed accuracy, correct keystrokes per minute, exercise progress and a completion counter labeled streak. The example here measures only the characters currently entered.</p></div><Nearby><Keyboard/></Nearby></div></section>

 <section id="movie"><small>08 / Featured experience · Movie recommendation lab</small><h2>Teaching students how software works as a system.</h2><p>Where does a selection go after you submit a form? Follow a value across files. Both the original lab and this new demonstration simulate Flask in the browser. No request leaves this page.</p>
 <Nearby><Cinema/></Nearby></section>

 <section id="feedback"><small>09 / Formative assessment</small><h2>Every attempt is an opportunity to learn.</h2><p>I wanted learners to spot an error, use a hint and try again while the problem was still in front of them. A successful retry gives them a reason to keep going independently.</p><Path steps={['Attempt','Evaluate','Get feedback','Revise','Retry ↻']}/><Nearby><Score/></Nearby></section>

 <section id="assessment"><h2>What the score leaves out.</h2><p>In the movie lab, only a correct first answer earned a point. A correct answer was required to advance. These fictional learners both finish the question.</p>
 <div className="ic-traces"><div><b>Learner A</b><span>9 ✓</span><strong>1 point · 1 attempt</strong></div><div><b>Learner B</b><span>6 ×</span><span>Hint → 9 ✓</span><strong>0 points · 2 attempts</strong></div></div>
 <p>One score captures initial accuracy. The history also shows a revision. Neither result establishes lasting mastery.</p></section>

 <section id="reporting"><h2>What could an instructor see?</h2><div className="ic-record">
 <div><small>01 / Learner activity</small><pre>3 ** 2{'\n'}6 ×   →   9 ✓</pre></div>
 <span aria-hidden="true">→</span><div><small>02 / Local review</small><b>Expected 9</b><p>Two attempts · 0/1</p><p>Completed ✓</p></div>
 <span aria-hidden="true">→</span><div><small>03 / Prefilled form</small><b>Review &amp; submit</b><p>The learner decides when to send.</p></div></div><small>Illustrative record · Fictional data</small><p>The editor saved code in the browser. The movie lab separately saved progress and attempts, then showed submitted and expected answers. Learners could open a prefilled Google Form and submit it manually. The portfolio examples stay in memory and send nothing.</p></section>

 <section id="technology"><small>10 / Frontend development</small><h2>Building the technology behind the learning experience.</h2>
 <p>HTML and CSS frame the activities. JavaScript connects each page to its own learning logic. Separating question data from rendering let me reuse a format across topics.</p>
 <div className="ic-engine"><b>HTML · CSS · JavaScript</b>{[['Challenge definitions','Question renderer','Learner response','Rule check → feedback'],['Python editor','Pyodide','Captured output','Expected output check'],['Typing sets','Keyboard events','Character checks','Live metrics'],['Movie lab','Station validation','Local history','Review → optional form']].map(r=><Path key={r[0]} steps={r}/>)}</div>
 <p>AI assisted development. Predefined rules evaluate responses and select feedback. No language model generates the learner’s feedback.</p>
 <div className="ic-pair"><div><h3>Reading in two directions</h3><p>The interface separated instructions, actions and feedback. Hebrew guidance reads right to left while code stays left to right. Predictable navigation and visible keyboard cues support self-paced work.</p></div><div className="ic-paper"><p lang="he" dir="rtl">מה יודפס אם נשנה את מספר הזרעים?</p><pre>seeds = 4{'\n'}print(seeds + 1)</pre><small>New bilingual example</small></div></div></section>

 <section id="iteration"><div className="ic-pair"><Learner scene={5}/><div><h2>Improving the next attempt</h2><p>Student and instructor feedback helped me identify where practice stalled. I added exercises and interaction types, refined the interface and feedback, and fixed technical problems.</p><div className="ic-cycle"><Path steps={['Practice','Listen','Find friction','Revise','Try again']}/><svg viewBox="0 0 380 40" aria-hidden="true"><path d="M368 2Q367 32 333 32H46Q12 32 12 4L4 14M12 4L21 14" fill="none" stroke="#526444" strokeWidth="2"/></svg></div></div></div></section>
 <section id="impact"><small>11 / Evidence</small><h2>Observed Project Impact</h2><div className="ic-three">{[['Independence','Learners worked more independently and relied less on instructors.'],['Programming skills','I observed stronger typing and problem-solving skills.'],['Learning experience','Students and instructors shared positive feedback.']].map(([t,x],i)=><div key={t}><Learner scene={[1,4,5][i]}/><h3>{t}</h3>{x}</div>)}</div>
 <p>These are qualitative observations supported by verbal and written feedback. Historical quantitative data and original feedback records are no longer available.</p></section>
 <section id="reflection"><small>Reflection</small><h2>Start with the skill a learner needs.</h2><p>A student learning to trace a value needs a chance to predict. Someone learning to write needs an editor. That distinction guided what I built, what I checked and what the learner saw after each attempt.</p></section>
 <section id="related"><h2>Related work</h2><p>Independent practice complements the coding tools, curriculum and instructor training I developed. The practice application had no technical integration with MindPlay Code.</p><div className="ic-three">{['mindplay-code','teen-software-development','instructor-onboarding'].map((slug,i)=>{
 const item=publishedProjects.find(x=>x.slug===slug)!
 return <Link key={slug} to={'/work/'+slug}><img loading="lazy" alt={item.cover!.alt} src={assetUrl(item.cover!.src)}/><small>{['Coding environment','Curriculum','Instructor training'][i]}</small><h3>{item.title} ↗</h3></Link>})}</div></section>
 </article>
}

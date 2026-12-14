import {Art} from './InstructorArt'
import {useEffect,useState,useRef} from 'react'
import {useReducedMotion} from 'framer-motion'
import {mindplayProjects} from '../data/projects'
import {assetUrl} from './Projects'
import {cycle,evidence,scenes} from '../data/instructor'

export function Switch({labels,value,onChange,label}:{labels:string[],value:number,onChange:(n:number)=>void,label:string}){
 return <div className="pick" role="group" aria-label={label}>{labels.map((l,i)=><button type="button" key={l} aria-pressed={value===i} onClick={()=>onChange(i)}>{l}</button>)}</div>
}
export function Explorer({kind}:{kind:'sources'|'cycle'|'support'}){
 const [i,set]=useState(0)
 const items=kind==='cycle'?cycle:kind==='sources'?evidence:scenes
 const names=kind==='cycle'?['Instructor activity','Purpose','Resources','Competency']:kind==='sources'?['What it can reveal','Possible design decision']:['Illustrative situation','Individual support','Possible resource revision']
 return <div className={'explorer '+kind}>
  <div role="group" aria-label={kind} className="trail">
  {kind==='sources'?<><strong>Where does teaching break down?</strong><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{items.map((_,j)=><path key={j} d={'M50 50L'+(50+36*Math.sin(j*6.283/7))+' '+(50-40*Math.cos(j*6.283/7))} stroke={i===j?'#995132':'#909c82'} strokeWidth={i===j?1:.35}/>)}</svg></>:kind==='cycle'?<svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><path d="M35 26Q100 80 150 62T250 26T350 62T450 26T550 62" fill="none" stroke="#96a680" strokeDasharray="7 4"/></svg>:null}
  {items.map(([s],j)=><button key={s} aria-pressed={i===j} onClick={()=>set(j)} style={kind==='sources'?{left:50+36*Math.sin(j*6.283/7)+'%',top:50-40*Math.cos(j*6.283/7)+'%'}:{}}>{kind==='cycle'&&<Art n={[2,3,5,1,7,6][j]}/>}0{j+1} · {s}</button>)}</div>
  {kind==='support'&&<Art n={[4,1,2][i]}/>}
  <div aria-live="polite"><div key={i} className="reveal"><p className="eyebrow">{kind==='sources'?'Performance gap analysis':kind==='cycle'?'Continuous development':'Personalized guidance'}</p><h3>{items[i][0]}</h3>
  {names.map((name,j)=><p key={name}><b>{name}</b> {items[i][j+1]}</p>)}</div></div>
 </div>
}

const views = [
  {
    name: 'Prepare',
    heading: 'Prepare before entering the classroom',
    objective: 'Instructors rehearsed upcoming student projects in the same workspace they would use in class.',
    image: mindplayProjects,
    steps: [
      ['Open a project', <>Use <bdi lang="he">חיפוש פרויקט</bdi> (Search projects), then choose <bdi lang="he">פתח</bdi> (Open) on the matching card.</>],
      ['Review the code', 'For Dinosaur, find the function that responds to the spacebar.'],
      ['Run the game', 'Press Space on the ground, then again during a jump.'],
      ['Predict the behavior', 'The first press should start a jump. The second should be ignored until the dinosaur lands.'],
    ],
    caption: <>The <bdi lang="he">הפרויקטים שלי</bdi> (My Projects) dashboard shows how to open a project. The Dinosaur card isn’t visible in this capture.</>,
    benefit: 'Recognize the controls, code and expected behavior before demonstrating them.',
  },
  {
    name: 'Teach',
    heading: 'Make programming concepts visible',
    objective: 'Instructors used the running game to show children how a key press, a condition and a changing variable work together.',
    image: {src:'instructor-dino/jump.png',width:1896,height:813,alt:'Dinosaur game with lines 55–57 boxed in green and an arrow pointing to the dinosaur above the ground.'},
    steps: [
      ['Explain the condition', <>Line 55 checks <code>if is_jump == "no":</code> so a jump can start only when one isn’t already underway.</>],
      ['Trigger the action', <>Line 60 binds Space to <code>jump()</code>. Lines 56–57 set <code>dino.y_place = 6</code> and <code>is_jump = "yes"</code>. The game loop uses this state to update movement.</>],
      ['Observe the result', 'Follow the green arrow to the airborne dinosaur. Ask the class why pressing Space again won’t start a second jump.'],
    ],
    caption: <>The green box marks the decision inside <code>jump()</code>. The preview shows its effect. Below it, <bdi lang="he">פלט</bdi> means Output and <bdi lang="he">נקה</bdi> means Clear.</>,
    benefit: 'Give children a visible example they can use to explain a condition in their own words.',
  },
  {
    name: 'Improve',
    heading: 'Turn errors into learning opportunities',
    objective: 'Instructors practiced tracing a Python error back to its source before suggesting a change.',
    image: {src:'instructor-dino/error.png',width:1906,height:817,alt:'Python AttributeError in the Output panel. Green markings connect high on line 32 to height on line 36.'},
    steps: [
      ['Read the error', <>The lower-right panel reports an <code>AttributeError</code> on line 36. The Hebrew explanation says the object lacks the requested attribute or function.</>],
      ['Locate the reference', <>On the pink line, Python tries to read <code>dino.height</code> from the Turtle object.</>],
      ['Compare the names', <>Follow the green connector back to line 32. It defines <code>dino.high = 64</code>. Python treats these names as distinct.</>],
      ['Consider a correction', <>One possible change to line 32 would match the name used on line 36.<code className="mp-fix">dino.height = 64</code></>],
    ],
    caption: <>I paired the original Python message with a Hebrew explanation in <bdi lang="he">פלט</bdi> (Output). The line number and highlighted code help readers move from the message to the exact expression to inspect.</>,
    benefit: 'Build a repeatable debugging habit for solving classroom problems independently.',
  },
]

export function Platform(){
  const [i,set] = useState(0)
  const [zoom,setZoom] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const v = views[i]
  const picture = <img src={assetUrl(v.image.src)} alt={v.image.alt} width={v.image.width} height={v.image.height}/>
  return <div className="mp">
    <Switch label="Instructor activity" labels={views.map(x=>x.name)} value={i} onChange={set}/>
    <div className="mp-layout">
      <div aria-live="polite">
        <small>0{i+1} / {v.name}</small>
        <h3>{v.heading}</h3>
        <p>{v.objective}</p>
        <ol>{v.steps.map(([title,body],j)=><li key={j}><strong>{title}</strong>{body}</li>)}</ol>
      </div>
      <figure>
        <button className="mp-open" aria-label={'Expand '+v.name+' screenshot'} onClick={()=>dialog.current?.showModal()}>
          {picture}<span>Expand screenshot ↗</span>
        </button>
        <figcaption>{v.caption}</figcaption>
        <p className="mp-goal"><strong>Learning goal</strong>{v.benefit}</p>
      </figure>
    </div>
    <dialog ref={dialog} aria-label={v.name+' screenshot'} onClose={()=>setZoom(false)}>
      <div className="mp-controls"><strong>{v.name}</strong>
        <button onClick={()=>setZoom(!zoom)}>{zoom?'Fit image':'Actual size'}</button>
        <button onClick={()=>dialog.current?.close()}>Close ×</button>
      </div>
      <div className={'mp-pan'+(zoom?' enlarged':'')} tabIndex={0} role="region" aria-label="Screenshot detail">{picture}</div>
    </dialog>
  </div>
}

function Plate({filled}:{filled:boolean}){
 return <svg viewBox="0 0 100 102" aria-hidden="true" stroke="#303b2b" strokeWidth="2">
 <circle cx="50" cy="53" r="45" fill="#a8b694"/><circle cx="50" cy="49" r="45" fill="#fffdf4"/><circle cx="50" cy="49" r="36" fill="#faf8f1" stroke="#7d906b"/>
 {filled&&<g className="reveal"><path fill="#f1b853" d="M52 17Q75 18 81 42Q88 64 63 78Q33 88 20 60Q11 37 36 22Z"/>{[[41,35],[65,41],[34,58],[55,66],[51,49]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="#674624" stroke="none"/>)}</g>}</svg>
}

export function Loop(){
 const [mode,M]=useState(1),[n,N]=useState(4),[step,S]=useState(0),[running,R]=useState(false),[answer,A]=useState(-1)
 const reduce=useReducedMotion()
 useEffect(()=>{
  if(!running)return
  const t=setTimeout(()=>{S(step+1);if(step+1===n)R(false)},700)
  return ()=>clearTimeout(t)
 },[running,n,step])
 const reset=()=>{R(false);S(0)}
 return <div className={"loop mode"+mode}>
 <Switch label="Explanation mode" labels={['Technical explanation','Visual explanation','Teaching approach']} value={mode} onChange={j=>{reset();M(j)}}/>
 <div className="loopgrid"><div>
 <label>Repetitions <strong>{n}</strong><input aria-label="Repetitions" type="range" min="1" max="6" value={n} onChange={e=>{reset();N(+e.target.value)}}/></label>
 <pre><code><span className={!step?'line':''}><em>for</em> i <em>in</em> range({n}):</span>{'\n'}<span className={step?'line':''}>    print(<em>"Hello!"</em>)</span></code></pre>
 <button className="run" onClick={()=>{S(reduce?n:0);R(!reduce)}} disabled={running}>Run loop</button><button onClick={reset}>Reset</button>
 <output>Iteration {step} / {n} {step===n?'· Complete':running?'· Running':'· Ready'}</output>
 </div><div><p>{mode===0?'Python assigns i each integer from 0 through '+(n-1)+'. The indented print runs once for each value.':mode===1?'Imagine setting out one cookie per plate. Each cookie stands for one printed greeting.':'Start with the plates. Ask the learner to predict the output before pressing Run.'}</p>
 {mode!==0&&<div className={"plates count"+n} aria-label={step+' cookies on '+n+' plates'} role="img">{Array.from({length:n},(_,i)=><Plate key={i} filled={i<step}/>)}</div>}
 <p><b>Output</b></p><div className="prints" aria-live="polite">{Array.from({length:step},(_,i)=><code key={i}>Hello!</code>)}</div></div></div>
 {mode===2&&<div className="lesson-demo"><Art n={1}/><ol>{['Set out four plates.','Place one cookie on each.','Match one plate to one iteration.','Read the loop together.','Predict a new output.','Try a new challenge.'].map(t=><li key={t}>{t}</li>)}</ol>
 <h3>What happens if four repetitions become six?</h3>
 <Switch label="Choose an answer" labels={['Four greetings','Six greetings','Seven greetings']} value={answer} onChange={A}/>
 <p role="status">{['The range changed too. Count the values from 0 to 5.','Exactly. Six values, 0 through 5, each trigger one greeting.','The upper limit is excluded. The loop stops before 6.'][answer]}</p>
 <p><b>Try it in Python</b> Write a loop that prints your name five times. Which two parts of the example change?</p><details><summary>Show a solution</summary><pre>{'for i in range(5):\n    print("Tal")'}</pre></details></div>}
 </div>
}

const tips=['Trace each iteration aloud.','Replace jargon with everyday words.','Move from a familiar action to code.','Show one cookie for each plate.','Ask for a prediction before running.']
const criteria=['Technical accuracy','Age-appropriate language','Explanation structure','Practical examples','Checking learner understanding']
export function Assessment(){
 const [scores,set]=useState([4,2,3,4,3])
 return <div className="rubric"><div><h3>Explain a programming loop to a 12-year-old student who has never written code.</h3>
 <p>Rate each behavior from 1 (needs guidance) to 5 (independent). Use the profile to plan another rehearsal.</p>
 <output><strong>{scores.reduce((x,y)=>x+y)} / 25</strong><b>Strengths</b>{criteria.filter((_,j)=>scores[j]>=4).join(' · ')||'Look for a step the learner can repeat.'}<b>Next rehearsal</b>{scores.every(x=>x>=4)?'Try the explanation with a different example.':tips[scores.indexOf(Math.min(...scores))]}</output></div>
 <div>{criteria.map((c,i)=><label key={c}>{c}<span>{scores[i]} / 5</span><small>{tips[i]}</small><input aria-label={c} type="range" min="1" max="5" value={scores[i]} onChange={e=>set(scores.map((s,j)=>j===i?+e.target.value:s))}/></label>)}</div></div>
}

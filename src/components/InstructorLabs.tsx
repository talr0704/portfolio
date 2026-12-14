import {Art} from './InstructorArt'
import {useEffect,useState} from 'react'
import {useReducedMotion} from 'framer-motion'
import {mindplayAssets,mindplayProjects,mindplayRunning} from '../data/projects'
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

const views=[
 {name:'Prepare',image:mindplayProjects,point:[49,42],caption:'Project library',text:'Instructors reviewed ready-made examples, practiced writing code and completed training assignments in the same environment children would use. Trying an upcoming project first helped them anticipate the steps they would need to explain.'},
 {name:'Teach',image:mindplayRunning,point:[65,34],caption:'Running project',text:'During class, instructors reviewed exercises and solutions, shared projects and duplicated work. Keeping code beside the running game gave the group a common reference for discussing the effect of a change.'},
 {name:'Improve',image:mindplayAssets,point:[17,24],caption:'Project assets',text:'Instructors practiced debugging and explored solutions independently. For example, comparing a sprite file with the game output gives an instructor a concrete place to begin investigating a visual mismatch.'}
]
export function Platform(){
 const [i,set]=useState(0),v=views[i]
 return <div className="platform">
 <h3>From Training to Real-world Performance</h3>
 <Switch labels={views.map(x=>x.name)} value={i} onChange={set} label="Instructor use"/>
 <div aria-live="polite"><div className={"screen view"+i}>{views.map(({image},j)=><img key={j} aria-hidden={i!==j} src={assetUrl(image.src)} alt={image.alt} width={image.width} height={image.height} onError={e=>{e.currentTarget.alt='Screenshot unavailable. See the description below.'}}/>)}<span aria-hidden="true" style={{left:v.point[0]+'%',top:v.point[1]+'%'}}></span></div>
 <div className="annotation"><strong>0{i+1} / {v.caption}</strong><p>{v.text}</p></div></div></div>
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

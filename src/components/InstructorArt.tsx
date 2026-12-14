import {useRef,useState} from 'react'
import {resources} from '../data/instructor'
const ink='#29362c',gold='#e7c57f',leaf='#a8b694',skin='#e6ab83',paper='#fffdf6'
function Tutor({teach=false}){
return <g stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
<path fill={ink} d="M22 124Q-8 68 29 43Q23 3 65 12Q100 20 77 60L58 118Z"/>
<circle fill={ink} cx="32" cy="19" r="17"/><path d="M16 32Q26 20 42 24" stroke={gold} fill="none"/>
<path fill={skin} d="M44 76L51 45Q66 47 70 29L79 37L85 50L80 52Q80 69 66 65L65 82Q48 94 44 76Z"/>
<circle cx="74" cy="43" r="1"/><path d="M72 57Q76 60 79 56M54 45Q43 38 48 51L52 53" fill="none"/><circle cx="49" cy="54" r="3" fill={gold}/>
<path fill={teach?leaf:gold} d="M9 151Q10 77 44 71Q57 87 66 74Q86 81 90 112L95 151Z"/>
<path d="M37 77Q56 97 70 80M26 106L23 138M80 112L83 143" fill="none"/>
<g transform={teach?'rotate(-28 53 113)':''}><path fill={skin} d="M74 115L113 120L130 110Q137 109 127 121Q154 116 145 123L123 137L78 139Z"/>
<path fill={teach?leaf:gold} d="M53 94L67 116L95 116L94 144L48 145Q35 145 31 111M87 117L86 144"/></g></g>}
function Sheet({code=false}){
return <g stroke={ink} strokeWidth="2"><rect width="106" height="99" rx="5" fill={code?ink:paper}/><path d="M11 12h3m5 0h3m5 0h3" stroke={code?gold:ink} strokeWidth="4"/>
{code?<text x="7" y="44" fontSize="9" fill={gold} stroke="none" fontFamily="monospace">for i in range(4):<tspan x="20" dy="17" fill={paper}>print("Hi!")</tspan></text>: [32,54,76].map(y=><g key={y}><path d={'M12 '+y+'l4 5 9 -11'} fill="none"/><path stroke={leaf} strokeWidth="5" d={'M33 '+y+'h57'}/></g>)}</g>}
export function Art({n=0}:{n?:number}){
const teaching=[1,3,5,7].includes(n)
return <svg className="art" viewBox="0 0 300 190" aria-hidden="true">
<path fill={['#e3e6d5','#f2dfb9','#ead5c5'][n%3]} d="M22 163C-9 88 74 6 167 22S295 88 271 163Z"/>
{n===2||n===6?<g transform="translate(150 23) rotate(7)"><Sheet/><path fill={gold} stroke={ink} d="M30 -5h48v15H30Z"/></g>:teaching?<g transform="translate(125 9)"><rect width="157" height="95" rx="4" fill={ink}/><text x="23" y="26" fill={paper} fontSize="14">{n===5?'Try it together':'Repeat 4 times'}</text>{[40,69,98,127].map(x=><g key={x}><circle cx={x} cy="53" r="11" fill={gold}/><path d={'M'+(x-4)+' 49h3m4 6h3'} stroke={ink} strokeWidth="3"/></g>)}<path d="M129 72q0 16 -88 7l7 5m-7 -5 7 -4" stroke={leaf} fill="none"/></g>:<g transform="translate(151 19) scale(1.14)"><Sheet code/></g>}
<g transform="translate(26 13)"><Tutor teach={teaching}/></g>
{n===1||n===7?<g transform="translate(287 72) scale(-.61 .61)">{n===7?<Tutor/>:<g stroke={ink} strokeWidth="3"><path d="M15 151Q16 73 56 76L81 88L98 151Z" fill="#c58f73"/><path d="M35 64L43 82Q61 97 70 80L70 72Q96 73 86 30L35 20Z" fill={skin}/><path d="M33 64Q5 52 21 29Q9 9 49 12Q68 -4 80 16Q111 16 85 41Q60 30 54 56L46 47Z" fill={ink}/><circle cx="75" cy="48" r="2"/><path d="M72 61L84 59M50 115L82 135L127 109" strokeWidth="10" fill="none"/><path d="M50 115L82 135L127 109" stroke={skin} strokeWidth="7" fill="none"/></g>}</g>:n===3?<g fill={paper} stroke={ink} strokeWidth="2"><rect x="10" y="5" width="282" height="166" rx="9" fill="none"/><circle cx="155" cy="122" r="22"/><path d="M149 111l17 11-17 11Z" fill={ink}/><path strokeWidth="5" d="M20 155h257"/><path stroke={gold} strokeWidth="5" d="M20 155h104"/></g>:n===5?<g transform="translate(181 105) scale(.65)"><Sheet/></g>:<path fill={leaf} stroke={ink} strokeWidth="2" d="M113 155h52l18 -65h94l-22 74H113Z"/>}
<path stroke={ink} strokeWidth="3" d="M9 165H293"/>{n===4&&<text x="204" y="138" fontSize="35" fill={ink}>?!</text>}{n===6&&<path d="M178 130l15 14 44 -45" stroke={ink} fill="none" strokeWidth="7"/>}</svg>}
export function Network(){
 return <svg viewBox="0 0 480 380" role="img" aria-label="From writing code to planning a lesson and teaching a child">
 <circle cx="240" cy="190" r="172" fill="#e2e6d7"/>
 <path d="M90 86Q381 -60 385 196T84 97" stroke={ink} strokeDasharray="6 6" strokeWidth="2" fill="none"/>
 <g transform="translate(20 53) rotate(-6) scale(1.6)"><Sheet code/></g>
 <g transform="translate(315 11) rotate(8) scale(1.22)"><Sheet/></g>
 <g transform="translate(134 144) scale(1.22)"><Tutor teach/></g>
 <g transform="translate(449 228) scale(-.86 .86)"><Tutor/></g>
 <path d="M101 333H457" stroke={ink} strokeWidth="4"/>
 <g transform="translate(34 245) rotate(6)"><rect width="110" height="72" fill={gold}/><text x="13" y="29">Predict</text><text x="13" y="52">then run!</text></g>
 </svg>
}
export function Studio(){
return <svg viewBox="0 0 500 414" role="img" aria-label="An instructor rehearses a Python lesson with a video demonstration, preparation checklist and teaching notes.">
<path fill={leaf} d="M57 364Q-34 146 167 49T447 349Z"/>
<path d="M27 194Q6 68 146 81T443 208Q536 318 393 374" stroke={ink} strokeDasharray="5 6" fill="none"/>
<g transform="translate(17 67) rotate(-10)"><Sheet/><path fill={gold} d="M26 -7h54V8H26Z"/></g>
<g transform="translate(197 6) rotate(4)"><rect width="277" height="154" rx="9" fill={paper} stroke={ink} strokeWidth="3"/><g transform="translate(14 8) scale(.78)"><Tutor teach/></g><g transform="translate(130 12)"><Sheet code/></g><circle cx="125" cy="75" r="21" fill={gold}/><path d="M119 64l17 11 -17 11Z" fill={ink}/><path d="M12 136H262" stroke={ink} strokeWidth="5"/><path d="M12 136H167" stroke="#b57150" strokeWidth="5"/></g>
<g transform="translate(55 87) scale(1.82)"><Tutor/></g>
<g transform="translate(269 188) skewX(-10) scale(1.76 1.67)"><Sheet code/></g>
<path stroke={ink} strokeWidth="4" d="M12 364H485M198 356H427"/>
<g transform="translate(29 316) rotate(-7)"><path fill={paper} stroke={ink} strokeWidth="2" d="M0 0h148l25 79H20Z"/><text x="20" y="26" fontSize="15" fontWeight="bold">Lesson 04</text><text x="26" y="49" fontSize="13">Teaching loops</text><path d="M29 61H131" stroke={leaf} strokeWidth="4"/></g>
<path d="M176 395l95 -24" stroke="#b16e4f" strokeWidth="8"/><path d="M172 391l-13 8 16 -1Z" fill={ink}/></svg>}
const samples=[
['01 / Repetition','One instruction, many turns','Say hello once per plate.','Repeat the same action four times.'],
['Lesson plan · Loops','Goal    Predict the number of greetings','Prepare    Four plates and four cookies','Explain    One action per plate','Practice    Change 4 to 6 and run','Check    Why did two more lines appear?'],
['Replay · A worked example','00:00   Model the action     00:24   Trace the code','Pause before running. Ask for a prediction.'],
['How a loop works','Start with four plates','One plate → one cookie → next plate','Stop when every plate has a cookie.'],
['practice.py    /    Change the greeting','for i in range(3):','    print("Hello!")','Expected output','Hello!','Hello!','Hello!'],
['Teaching template','Introduce     What repeats in daily life?','Demonstrate     Set out the plates.','Explain     Repeat one step per plate.','Practice     Try a different count.','Check     Explain the last step.'],
['Nothing printed','Did Python show an error?','Yes   →   IndentationError','            Indent print inside the loop.','No    →   Is the range empty?','            Try range(1) and run again.'],
['Before class','Review the lesson','Test the code','Prepare examples','Check the environment','Review activities']]
function Sample({i}:{i:number}){
const [title,...lines]=samples[i]
return <div className={'sample s'+i}><strong>{title}</strong>{[0,2].includes(i)&&<Art n={i?3:1}/>}
{lines.map((l,j)=><div key={j}>{i===7?(j<3?'☑  ':'☐  '):i===5?'0'+(j+1)+'   ':''}{l}{i===3&&j===0&&<div className="dots">{[1,2,3,4].map(k=><span key={k}>{k}</span>)}</div>}</div>)}</div>}
export function Desk(){
 const ref=useRef<HTMLDialogElement>(null),[index,set]=useState(0)
 return <><div className="desk">{resources.map(([t,p],i)=><div key={t}><button aria-label={'Enlarge '+t} onClick={()=>{set(i);ref.current?.showModal()}}><Sample i={i}/></button><h3>{t}</h3><p>{p}</p></div>)}</div>
 <dialog ref={ref} aria-label="Resource illustration"><button onClick={()=>ref.current?.close()}>Close ×</button><h3>{resources[index][0]}</h3><Sample i={index}/><p>{resources[index][1]}</p></dialog></>}

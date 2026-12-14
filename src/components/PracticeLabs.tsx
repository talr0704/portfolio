import {useEffect,useState} from 'react'
import {useReducedMotion} from 'framer-motion'

export function Choices({items,index,choose,label}:{items:string[],index:number,choose:(n:number)=>void,label:string}){
 return <div className="ic-choices" role="group" aria-label={label}>{items.map((t,i)=><button key={t} aria-pressed={i===index} onClick={()=>choose(i)}>{t}</button>)}</div>
}

const target='print(8)'
function TypeIt({keyboard=false}){
 const [value,set]=useState(''),[shift,toggle]=useState(false)
 const correct=[...value].filter((x,i)=>x===target[i]).length
 const next=target[value.length]
 const shifted='!@#$%^&*()'
 const digits='1234567890'
 const wanted=shifted.includes(next)?digits[shifted.indexOf(next)]:next
 function press(k:string){
  if(k==='Shift'){toggle(!shift);return}
  if(k==='Delete')set(value.slice(0,-1))
  else if(value.length<target.length)set(value+(shift?(digits.includes(k)?shifted[digits.indexOf(k)]:k.toUpperCase()):k))
  toggle(false)
 }
 return <div className="ic-type">
 <p>Type <code>{target}</code> exactly. {keyboard&&'On a US English keyboard, use Shift + 9 for ( and Shift + 0 for ). Tap Shift once for the next symbol.'}</p>
 <div className="ic-target" dir="ltr">{[...target].map((c,i)=><span key={i} className={i===value.length?'now':i>=value.length?'':value[i]===c?'right':'wrong'}>{c}</span>)}</div>
 <input aria-label="Type the command" dir="ltr" spellCheck={false} autoCapitalize="off" autoComplete="off" maxLength={target.length} value={value} onChange={e=>set(e.target.value)}/>
 <button onClick={()=>{set('');toggle(false)}}>Reset</button>
 <p role="status">{value.length?'Accuracy '+Math.round(correct/value.length*100)+'% · ':''}{correct<value.length?'Check character '+(1+[...value].findIndex((c,i)=>c!==target[i]))+'. Edit the mismatch and try again.':next?'Next key · '+(shifted.includes(next)?'Shift + ':'')+wanted:'Complete! Both parentheses surround the number.'}</p>
 {keyboard&&<div className="ic-keys">{[digits.split(''),'qwertyuiop'.split(''),[...'asdfghjkl','Delete'],['Shift',...'zxcvbnm','Shift']].map((row,r)=><div key={r}>{row.map((k,i)=><button key={i} aria-label={k==='Shift'?(i?'Right Shift':'Left Shift'):k} aria-pressed={k==='Shift'?shift:undefined} className={k===wanted||k==='Shift'&&shifted.includes(next)?'lit':''} onClick={()=>press(k)}>{r===0?<small>{shifted[i]}</small>:null}{k}</button>)}</div>)}</div>}
 </div>
}

const demos=['Predict output','Indent Python','Build SQL','Order a request','Complete code','Type a command']
const tasks=['What does the last line print?','Indent only the line that runs when the test passes. Each step adds four spaces.','Select only the title column from books. Tap a fragment in your answer to remove it. This checks order locally without running SQL.','Put a search request in order, from the first click to the visible result.','Print the number of items in the list.']
const hints=['The new value replaces the old one. Multiply 3 by 2 first.','The colon opens a block. Move the first print four spaces right and leave the final print outside.','Start with SELECT, name one column, then use FROM to name its table.','The browser sends the request before the server can read it. A result needs a response first.','Use print on the outside for display and len inside to count the list.']
const wins=['3 × 2 replaces 3. Adding 1 gives 7.','Only the first print belongs to the condition. The final line always runs.','SELECT chooses the title column and FROM identifies books.','Each action now supplies the input needed by the next one.','len counts two items and print displays 2.']
const sql=['SELECT','title','FROM','books','*']
const request=['Click Search','Send request','Read request','Return response','Display results']
function Exercise({i}:{i:number}){
 const [pick,set]=useState(-1),[indent,adjust]=useState([0,0,0,0]),[parts,put]=useState<number[]>([]),[order,sort]=useState([1,0,3,2,4]),[fill,change]=useState(['','']),[result,mark]=useState('')
 const ok=[pick===1,indent.join('')==='0010',parts.join('')==='0123',order.join('')==='01234',fill.join(',')==='print,len'][i]
 function move(j:number,d:number){const a=[...order];a.splice(j+d,0,...a.splice(j,1));sort(a)}
 if(i===5)return <TypeIt/>
 return <div onClickCapture={()=>mark('')} onChange={()=>mark('')}>
 <p>{tasks[i]}</p>
 {i===0&&<><pre>{'n = 3\nn = n * 2\nprint(n + 1)'}</pre><Choices items={['4','7','6']} index={pick} choose={set} label="Output"/></>}
 {i===1&&['n = 3','if n > 1:','    print(n)','print(0)'].map((line,j)=><div className="ic-line" key={j}><code>{'    '.repeat(indent[j])+line.trim()}</code>{[-1,1].map(d=><button key={d} aria-label={(d>0?'Indent':'Outdent')+' line '+(j+1)} disabled={indent[j]+d<0||indent[j]+d>2} onClick={()=>adjust(indent.map((v,k)=>j===k?v+d:v))}>{d>0?'→':'←'}</button>)}</div>)}
 {i===2&&<><div className="ic-bank">{[3,2,4,1,0].map(k=><button disabled={parts.includes(k)} key={k} onClick={()=>put([...parts,k])}>{sql[k]}</button>)}</div><div className="ic-answer">{parts.map((k,j)=><button key={k} aria-label={'Remove '+sql[k]} onClick={()=>put(parts.filter((_,x)=>x!==j))}>{sql[k]} ×</button>)}{parts.length?';':'Your statement'}</div></>}
 {i===3&&order.map((k,j)=><div className="ic-line" key={k}><span>{j+1}. {request[k]}</span>{[-1,1].map(d=><button key={d} disabled={!request[j+d]} aria-label={request[k]+(d>0?' down':' up')} onClick={()=>move(j,d)}>{d>0?'↓':'↑'}</button>)}</div>)}
 {i===4&&<pre>{'items = [3, 8]\n'}{fill.map((v,j)=><span key={j}><select aria-label={j?'Inner function':'Outer function'} value={v} onChange={e=>change(fill.map((x,k)=>j===k?e.target.value:x))}>{['','len','print','sum'].map(x=><option key={x} value={x}>{x||'?'}</option>)}</select>(</span>)}items))</pre>}
 <button className="ic-main" onClick={()=>mark(ok?'Correct. '+wins[i]:'Try again. '+hints[i])}>Check answer</button>
 <p role="status">{result}</p></div>
}

export function Playground(){
 const [i,set]=useState(0),[round,reset]=useState(0)
 return <div className="ic-play"><Choices items={demos} index={i} choose={set} label="Practice activity"/><div className="ic-paper"><h3>0{i+1} / {demos[i]}</h3><Exercise i={i} key={i+'-'+round}/>{i!==5&&<button onClick={()=>reset(round+1)}>Reset</button>}</div></div>
}

export function Python(){
 const start='count = 3\nprint(count * 2)'
 const [code,set]=useState(start),[out,show]=useState('')
 function run(){
 const match=/^count = ([0-9])\nprint\(count \* 2\)$/.exec(code.trim())
 show(!match?'Unsupported edit. Keep both lines and change only the digit.':(+match[1]*2)+' · '+(match[1]==='4'?'Correct. Four pairs make eight.':'Try again. Divide the target by two.'))
 }
 return <div className="ic-console"><label>Change the digit in count to make 8.<textarea dir="ltr" rows={3} spellCheck={false} value={code} onChange={e=>{set(e.target.value);show('')}}/></label><button onClick={run}>Run simulation</button><button onClick={()=>{set(start);show('')}}>Reset</button><p>Expected output · 8</p><output>{out||'Output appears here.'}</output></div>
}

export function Keyboard(){return <TypeIt keyboard/>}

const stations=[
 ['Architecture','Choose which tasks belong to the browser and which belong to the server.'],
 ['HTML forms','Complete a field so its name and value can travel together.'],
 ['POST','Reorder the events between submitting the form and reading it.'],
 ['request.form','Fill in the key that retrieves the submitted genre.'],
 ['JSON & dictionaries','Inspect a record and identify the key storing its genre.'],
 ['Python filtering','Select every film that satisfies both conditions.'],
 ['Response & debugging','Choose where to investigate a result missing from the page.']
]
const films=[{title:'Pocket Weather',genre:'Comedy'},{title:'Night Signal',genre:'Mystery'},{title:'The Spare Moon',genre:'Comedy'}]
export function Cinema(){
 const [genre,set]=useState('Comedy'),[i,step]=useState(0),[playing,play]=useState(false),[s,station]=useState(0)
 const reduced=useReducedMotion()
 useEffect(()=>{
  if(!playing)return
  if(i===6){play(false);return}
  const timer=setTimeout(()=>step(i+1),1700)
  return ()=>clearTimeout(timer)
 },[i,playing])
 const rows=films.filter(x=>x.genre===genre)
 const notes=['Choose a value for the field named genre.','The browser encodes that name and value in the request body.','The path and HTTP method select the handler.','The key must match the name in the form.','Compare each record with the submitted genre.','Serialize the matching records as a JSON response.','The browser reads the response and displays the titles.']
 const snippets=['<select name="genre">\n  <option selected>'+genre+'</option>\n</select>','POST /find\nContent-Type: application/x-www-form-urlencoded\n\ngenre='+genre,'@app.post("/find")\ndef find():','    genre = request.form["genre"]','    matches = [m for m in movies\n               if m["genre"] == genre]','    return jsonify(matches)\n\n'+JSON.stringify(rows,null,2),rows.map(x=>x.title).join('\n')]
 const actions=['Select a genre','Submit the form','Receive the POST','Read the value','Filter the data','Return JSON','Display matches']
 return <>
 <div className="ic-cinema">
 <label>Find a film <select value={genre} onChange={e=>{play(false);step(0);set(e.target.value)}}><option>Comedy</option><option>Mystery</option></select></label>
 <svg viewBox="0 0 700 157" role="img" aria-label="Browser sends a form to Flask. Python filters JSON data and returns matches to the browser." className="ic-network">
 <path d="M131 53H558l-13 -7m13 7-13 7M581 88Q581 136 515 136H138Q84 136 84 95l-8 12m8 -12 8 12" fill="none" stroke="#354733" strokeWidth="3"/>
 <g className={i<2||i===6?'active':''}><rect x="5" y="7" width="158" height="89" rx="8"/><path d="M5 29H163M16 18h9m5 0h9"/><text x="38" y="66">Browser</text></g>
 <g className={i===2||i===3?'active':''}><rect x="268" y="9" width="166" height="86" rx="9"/><path d="M279 23h140m-140 56h140"/><text x="293" y="59">Flask route</text></g>
 <g className={i===4?'active':''}><path d="M537 22C537 0 694 0 694 22V83C694 105 537 105 537 83Z"/><path d="M537 22C537 44 694 44 694 22"/><text x="554" y="68">JSON data</text></g>
 <g><text x="184" y="41">POST</text><text x="441" y="41">Filter</text><text x="269" y="125">JSON response</text></g>
 <circle className="packet" r="9" fill="#99412c" stroke="white" strokeWidth="2" style={{transform:'translate('+[163,213,268,434,490,350,120][i]+'px,'+(i>4?136:53)+'px)'}}/></svg>
 <div className="ic-route">{actions.map((x,j)=><button key={x} aria-pressed={j===i} onClick={()=>{play(false);step(j)}}>0{j+1}<br/>{x}</button>)}</div>
 <div className="ic-pair"><div aria-live="polite" key={i} className="ic-in"><small>{['Browser','HTTP request','Flask route','Python handler','Python + data','HTTP response','Browser'][i]}</small><h3>{actions[i]}</h3><pre>{snippets[i]}</pre><p>{notes[i]}</p></div>
 <div><small>Fictional movie data · JSON</small>{films.map(f=><div className="ic-film" key={f.title}><code>{JSON.stringify(f)}</code>{i>=4&&f.genre===genre&&<b> ✓ Match</b>}</div>)}</div></div>
 <button className="ic-main" onClick={()=>{if(i===6)step(0);play(!playing)}}>{playing?'Pause':i===6?'Replay':'Play request'}</button>
 <button disabled={!i} onClick={()=>{play(false);step(i-1)}}>Back</button><button disabled={i===6} onClick={()=>{play(false);step(i+1)}}>Next</button>
 {reduced&&<p>Use Next to step through at your own pace.</p>}</div>
 <h3>Seven stations in the original lab</h3><p>Each question rehearsed a different part of the system. Explore the teaching sequence below.</p>
 <Choices items={stations.map(x=>x[0])} index={s} choose={station} label="Learning station"/>
 <p className="ic-note" aria-live="polite">Station {s+1} / 7 · {stations[s][1]}</p></>
}

export function Score(){
 const [attempts,save]=useState<string[]>([]),[expanded,open]=useState(false)
 const done=attempts.includes('9')
 return <div className="ic-pair">
 <div className="ic-paper"><small>New practice question</small><h3>What does <code>3 ** 2</code> return?</h3>
 {['6','9','5'].map(a=><button key={a} disabled={done} onClick={()=>save([...attempts,a])}>{a}</button>)}
 <p role="status">{done?'Correct. Squaring 3 gives 3 × 3. You can advance.':attempts.length?'Try again. ** means exponentiation. Multiply 3 by itself.':'Choose a result.'}</p>
 <button onClick={()=>{save([]);open(false)}}>Reset</button></div>
 <div><small>Your local review · expected 9</small><h3>{attempts.length?+(attempts[0]==='9')+' / 1':'— / 1'} first-attempt points</h3><p>Attempts · {attempts.length}</p><p>{attempts.join(' → ')} {done?'✓ Completed':'· In progress'}</p>
 <button disabled={!done} onClick={()=>open(true)}>Review summary</button>{expanded&&<p role="status">Anonymous practice · {attempts.length} attempt(s) · final answer 9 · nothing sent.</p>}</div></div>
}

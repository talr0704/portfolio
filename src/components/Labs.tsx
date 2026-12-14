import { useState } from 'react'
import { ArrowRight, Globe, Monitor, Server, Volume2 } from 'lucide-react'
import films from '../data/filmList.json'
import {nodes,vocabulary} from '../data/tree.json'
import {assetUrl} from './Projects'

export function Scoring(){
  const [type,T]=useState('movie'),[genre,G]=useState('comedy'),[limit,L]=useState(45)
  const ranked=films.map(f=>{
    const points=[f.type===type?4:0,f.genre===genre?5:0,f.length<=limit?3:0]
    return {...f,points,total:points.reduce((a,b)=>a+b)}
  }).sort((a,b)=>b.total-a.total)
  return <div className="lab scoring">
    <div><h3>Which title wins?</h3><p>Predict the winner, then change one preference.</p>
    <label>Format · +4<select value={type} onChange={e=>T(e.target.value)}><option value="movie">Movie</option><option value="series">Series</option></select></label>
    <label>Genre · +5<select value={genre} onChange={e=>G(e.target.value)}>{['comedy','action','animation','fantasy'].map(g=><option key={g}>{g}</option>)}</select></label>
    <label>Duration · +3<select value={limit} onChange={e=>L(+e.target.value)}>{[45,90,120,180].map(m=><option key={m} value={m}>Up to {m} minutes</option>)}</select></label></div>
    <div aria-live="polite"><div className="eyebrow">Recommendation · top 3 of 10</div>
    {ranked.slice(0,3).map((f,i)=><div key={f.name} className="rank"><strong>{i+1}. {f.name}</strong> · {f.length} min
      <div>{f.points.join(' + ')} = <b>{f.total} / 12</b></div><meter min="0" max="12" value={f.total} aria-label={f.name}/></div>)}
    <small>{ranked[0].length>limit?'The winner exceeds the time preference. Matching format and genre is worth more.':'A tie goes to the first title in the catalogue.'}</small></div>
  </div>
}

const seed=[{id:1,title:'The Hobbit',author:'J.R.R. Tolkien',year:1937},{id:2,title:'The Little Prince',author:'Antoine de Saint-Exupéry',year:1943}]
export function Books(){
  const [rows,set]=useState(seed),[next,inc]=useState(3),[term,search]=useState(''),[sql,show]=useState('SELECT * FROM books')
  const displayed=rows.filter(r=>!term||r.author.toLowerCase()===term.toLowerCase())
  return <div className="lab books"><p className="eyebrow">Portfolio simulation · temporary sample records</p>
    <form onSubmit={e=>{
      e.preventDefault()
      const data=new FormData(e.currentTarget)
      const title=String(data.get('title')).trim(),author=String(data.get('author')).trim(),year=Number(data.get('year'))
      set([...rows,{id:next,title,author,year}]);inc(next+1);search('')
      show('INSERT INTO books (title, author, year) VALUES (?, ?, ?)');e.currentTarget.reset()
    }}>
    <label>Title<input name="title" required pattern=".*\S.*" maxLength={60}/></label>
    <label>Author<input name="author" required pattern=".*\S.*" maxLength={45}/></label>
    <label>Year<input type="number" name="year" required min="1" max="9999"/></label><button>Add book</button></form>
    <form onSubmit={e=>{e.preventDefault();search(String(new FormData(e.currentTarget).get('filter')).trim());show('SELECT * FROM books WHERE author LIKE ?')}}>
    <label>Exact author name<input name="filter" required placeholder="J.R.R. Tolkien" pattern=".*\S.*"/></label><button>Search</button>
    <button type="button" onClick={()=>{search('');show('SELECT * FROM books')}}>Show all</button>
    <button type="button" onClick={()=>{set([]);search('');show('DELETE FROM books')}}>Clear all books</button>
    <button type="button" onClick={()=>{set(seed);inc(3);search('');show('SELECT * FROM books')}}>Reset sample</button></form>
    <div role="status"><code>{sql}</code><small>{displayed.length} records shown</small></div>
    <table><thead><tr><th>id</th><th>title</th><th>author</th><th>year</th></tr></thead><tbody>{displayed.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.title}</td><td>{r.author}</td><td>{r.year}</td></tr>)}</tbody></table>
  </div>
}

export function Weather(){
  const [week,set]=useState(false)
  return <div className="lab weather"><p className="eyebrow">Request explorer · Tel Aviv</p>
    {['Daily','Weekly'].map((v,i)=><button key={v} aria-pressed={week===!!i} onClick={()=>set(!!i)}>{v}</button>)}
    <div className="network" aria-live="polite">
      <div><Monitor/><h3>Browser</h3>JavaScript reads the city and period from /weather-page.</div>
      <div><ArrowRight/><code>GET /api/weather?city=Tel%20Aviv&type={week?'week':'today'}</code></div>
      <div><Server/><h3>Flask</h3>Python Requests adds metric units and the server-side credential.</div>
      <div><ArrowRight/><code>/timeline/Tel%20Aviv/{week?'next7days':'today'}</code></div>
      <div><Globe/><h3>Visual Crossing</h3>Returns forecast data as JSON.</div>
    </div>
    <p className="return-path">↩ JSON through Flask → Fetch → {week?'days.map() renders dates, temperatures and conditions.':'days[0] supplies temperature, conditions, highs, lows, humidity and wind.'}</p>
  </div>
}

export function Voice(){
  return <div className="lab voice"><div><p className="eyebrow">Shirly · original recorded output</p>
    <h3>“Tell me a joke”</h3><ol><li>POST /ask receives typed text.</li><li>The “joke” rule picks a response. Nerdy adds a final line.</li><li>gTTS saves a uniquely named MP3.</li><li>The interface plays the returned audio URL.</li></ol></div>
    <div><Volume2 aria-hidden/><audio controls preload="none" aria-label="Shirly telling a joke" src={assetUrl('curriculum/joke.mp3')}/><p>“Why don’t scientists trust atoms? Because they make up everything. Did you know quantum physics also agrees?”</p></div></div>
}

export function Tree(){
  const [value,set]=useState('Hello, win money today')
  const tokens=value.toLowerCase().match(/[\p{L}\p{N}_]{2,}/gu)??[]
  const counts=vocabulary.map(w=>tokens.filter(t=>t===w).length)
  const path:number[]=[]
  let index=0
  while(index>=0){
    path.push(index)
    const n=nodes[index]
    index=counts[vocabulary.indexOf(n.word)]>n.threshold?n.right:n.left
  }
  function branch(i:number,edge:string):React.ReactNode{
    const n=nodes[i]
    return <li><span className={tokens.length && path.includes(i)?'hit':''}>{edge} {n.word?n.word+' ≤ '+n.threshold:n.label} · {n.samples}</span>
    {n.word&&<ul>{branch(n.left,'Yes →')}{branch(n.right,'No →')}</ul>}</li>
  }
  return <div className="lab classifier"><div><p className="eyebrow">Bag of Words · local model explorer</p>
    <label>Try an English message<input value={value} maxLength={100} onChange={e=>set(e.target.value)}/></label>
    <button onClick={()=>set('Bring your book')}>Bring your book</button> <button onClick={()=>set('Free meeting today')}>Free meeting today</button>
    <h4>Word counts · 120 features</h4>
    {counts.map((n,i)=>n>0&&<div key={i} className="word">{vocabulary[i]} <span style={{width:Math.min(n*28,120)}}/> {n}</div>)}
    <small>Only nonzero counts appear. Unfamiliar words are ignored.</small>
    <output>{tokens.length?path.map(i=>nodes[i].word?nodes[i].word+' × '+counts[vocabulary.indexOf(nodes[i].word)]:nodes[i].label).join(' → '):'Enter a message'}</output></div>
    <div><h3>Trained decision tree</h3><small>Highlighted nodes trace the prediction. The last number is the training sample count.</small><ul className="tree">{branch(0,'')}</ul></div></div>
}

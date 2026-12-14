import {useRef,useState} from 'react'
import {assetUrl} from './Projects'

const examples=[
 ['loop','Python loop','Where does the count begin?','The counter starts at zero. Each pass adds one before printing, so the output runs from 1 to 5. The learner can compare the console with the success message above it.','A Python while loop, five lines of output and a Hebrew confirmation.'],
 ['blocks','Indentation','Which lines belong inside the branches?','The learner moves each print statement one level inward. The if and else stay aligned. With age set to 16, the second branch runs.','Line controls with indentation levels 0, 0, 1, 0 and 1 beside a Python conditional.'],
 ['sql','SQL','Why did the answer fail?','The selected fragments put the table name before CREATE TABLE. The red retry message invites another attempt. This task checks fragment order. A runnable table definition would also need column definitions.','SQL fragments arranged in the wrong order with a Hebrew retry message.'],
 ['commands','Typing','Which letter comes next?','The learner has entered pri. The target highlights n as the next letter of print, so a beginner can focus on one keystroke at a time.','Partial command pri beneath the target print in the Python typing exercise.'],
 ['keys','Keyboard','How do you type parentheses?','The keyboard lights up Shift and the 9 and 0 keys. Learners can locate both symbols before typing the pair in the practice field.','Visual keyboard highlighting both Shift keys and the number keys for parentheses.'],
 ['architecture','Architecture','What happens on each side of the screen?','At the first of seven stations, learners compare an HTML form with a Python route. They identify which file collects a choice and which one reads the submitted data.','First movie lab station with index.html and main.py excerpts.'],
 ['form','HTML form','Is genre the name or the value?','The second station asks learners to complete two gaps. The field name is genre and the submitted value is comedy. Switching the two changes what the server receives.','Two blanks in HTML and separate answer choices for the field name and option value.'],
 ['post','POST request','What happens after the click?','Learners reorder four events. The click triggers submission, the browser sends a POST request, Flask selects the handler and the handler reads the form data.','Four movable request steps below a Flask route in the movie recommendation lab.'],
 ['home','Practice menu','Where should I start?','Six entry points let a learner return to fundamentals, revisit a project from one of three years, choose a mini project or practice typing.','The Hebrew home screen with six practice categories.']
]
export default function PracticeExamples(){
 const [index,set]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null)
 const [file,label,title,text,alt]=examples[index]
 const src=assetUrl('practice-examples/'+file+'.png')
 const move=(d:number)=>set(i=>(i+d+examples.length)%examples.length)
 return <section id="original-examples"><div className="shell">
 <small>Inside the original application · Hebrew interface</small>
 <h2>What students saw on screen</h2>
 <div className="original-layout">
 <button className="original-shot" aria-label={'Enlarge '+label+' screenshot'} onClick={()=>dialog.current?.showModal()}><img src={src} alt={alt}/><span>View full size ↗</span></button>
 <div><div aria-live="polite"><small>0{index+1} / 09 · {label}</small><h3>{title}</h3><p>{text}</p></div>
 <div className="ic-choices" role="group" aria-label="Original screenshots">{examples.map(([id,name],i)=><button key={id} aria-pressed={index===i} onClick={()=>set(i)}>{name}</button>)}</div>
 <button onClick={()=>move(-1)}>← Previous</button> <button onClick={()=>move(1)}>Next →</button>
 </div></div>
 <dialog ref={dialog} aria-label="Original screenshot"><div><button onClick={()=>dialog.current?.close()}>Close ×</button><b>{label}</b></div><img src={src} alt={alt}/></dialog>
 </div></section>
}

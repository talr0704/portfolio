import {useState} from 'react'
import {Choices} from './PracticeLabs'

const needs=[
 ['Programming literacy','English commands were hard to type. Punctuation and indentation could derail a solution.','A keyboard guide isolates symbols. Line controls let learners work on structure without retyping.'],
 ['Conceptual understanding','Some learners could reproduce a solution but struggled to explain it or see how files worked together.','Predict output before running code, then trace a value from an HTML form into Python.'],
 ['Independent problem-solving','Starting from a blank editor felt difficult. Learners often needed an instructor to help them move on.','Start with a gap to fill. Then try writing a complete solution and use the output to find errors.'],
 ['Learning flexibility','Classmates worked at different speeds. Some ran out of tasks early, while others needed more practice at home.','Offer review at several levels, optional extensions and independent mini projects.']
]
export function Needs(){
 const [n,set]=useState(0)
 return <div className="ic-needs"><div className="ic-map">{needs.map(([t],i)=><button key={t} onClick={()=>set(i)} aria-pressed={i===n}>{t}</button>)}<strong>9 observed needs</strong></div>
 <div aria-live="polite"><small>Observed in practice</small><h3>{needs[n][1]}</h3><small>Design response</small><p>{needs[n][2]}</p></div></div>
}

const library=[
 ['quiz','Single choice','Pick the valid name','● seed_1    ○ 1seed','Recognize a rule without writing a program.','The chosen index determines which explanation appears.'],
 ['trueFalse','True or false','Judge an expression','4 < 3   →   False','Expose a misconception with one decision.','A Boolean maps to one of two answer choices.'],
 ['multiSelect','Multiple selection','Select all even values','✓ 2    □ 3    ✓ 6','Test one rule against several cases.','The selected set must match every expected index with no extras.'],
 ['order','Sequencing','Move lines into order','01  Set n    ↑ ↓\n02  Read n   ↑ ↓','Make dependencies visible before introducing syntax.','The checker compares the entire ordered sequence.'],
 ['fill','Fill the gap','Complete the command','print( [ len ] (a) )','Focus attention on the missing operation.','Each slot is normalized and checked against its answer.'],
 ['predictOutput','Output prediction','Trace a value mentally','x = 5\nprint(x + 1)\n→  5   [6]   7','Separate reading a program from entering code.','The chosen result is compared with the expected option.'],
 ['debug','Debugging','Repair a line','print(“hi”\n      ↓\nprint("hi")','Practice a precise edit in context.','The edited text is normalized and compared with a reference solution.'],
 ['match','Matching','Pair a symbol with its role','==   ───   equals\n!=   ───   differs','Relate a visual token to its meaning.','Every pairing is checked against a key.'],
 ['indent','Block structure','Shift a statement','if ready:\n    start()   ← →','Make nesting visible one line at a time.','The checker compares each line’s indentation level.'],
 ['dragIntoCode','Syntax assembly','Place a token in a slot','SELECT [title] FROM books','Reduce recall demands while practicing syntax.','The renderer checks normalized slot values against the target.']
]
export function Library(){
 const [n,set]=useState(5)
 const [id,,action,sample,why,check]=library[n]
 return <div className="ic-library"><Choices items={library.map(a=>a[1])} index={n} choose={set} label="Question format"/>
 <div className="ic-console ic-in" key={id} aria-live="polite"><small>Renderer / {id}</small><h3>{action}</h3><pre>{sample}</pre><p>{why}</p><p><b>Feedback rule</b> · {check}</p></div></div>
}

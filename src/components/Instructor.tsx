import { Link } from 'react-router-dom'
import { type Project, publishedProjects } from '../data/projects'
import { skills } from '../data/instructor'
import { assetUrl } from './Projects'
import { Explorer, Platform, Loop, Assessment } from './InstructorLabs'
import './instructor.css'

import {Studio,Art,Desk,Network} from './InstructorArt'
function Rows({items}:{items:string[][]}){
 return <dl className="e-rows">{items.map(([title,text])=><div key={title}><dt>{items.length<6&&items[0][0]!=='Google Slides'&&<Art n={(items[0][0]==='Google Slides'?[3,2,7,0]:items.length===3?[5,6,1]:[0,5,1,7])[items.findIndex(x=>x[0]===title)]}/>}{title}</dt><dd>{text}</dd></div>)}</dl>
}
export default function Instructor({project}:{project:Project}){
 return <article className="enable shell">
 <section id="scope">
 <Link className="text-link" to="/work">← All work</Link>
 <div className="duo"><div><p className="eyebrow">MindPlay · Learning &amp; Development</p>
<h1>{project.title}</h1><p>{project.description}</p></div><Studio/></div>
<dl className="metrics">{[['21–30','Instructors trained'],['8','Resource types'],['7','Evidence sources'],['6','Assessment methods'],['Continuous','Training model'],['End-to-end','Ownership']].map(([n,k])=><div key={k}><dt>{k}</dt><dd>{n}</dd></div>)}</dl>
 <nav aria-label="Explore the case study">{[['context','Challenge'],['analysis','Research'],['lifecycle','Program'],['platform','MindPlay Code'],['demo','Try a lesson'],['assessment','Assessment'],['impact','Impact']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
 </section>
 <section id="context"><p className="eyebrow">01 / The challenge</p><h2>Knowing how to code is one skill. Teaching it is another.</h2>
 <p>Instructors came with different levels of teaching experience. Reading the lesson plan told them what to cover. Shadowing an experienced colleague offered a glimpse of how to teach it, but few examples were available to revisit.</p>
 <div className="compare"><div><Art/><h3>Understand the program</h3>Read and write code, follow the lesson content and solve technical problems.</div><span aria-hidden="true">→</span><div><Art n={1}/><h3>Make the program understandable</h3>Choose familiar words, break the idea into steps, model an example and check understanding through practice.</div></div></section>
 <section id="analysis"><p className="eyebrow">02 / Training needs analysis</p><h2>Where did instructors need support?</h2>
 <p>I compared seven sources to separate technical questions from difficulties explaining or preparing a lesson. The sources are historical. Select one to explore an illustrative design decision.</p><Explorer kind="sources"/></section>
 <section id="change"><h2>What changed in onboarding</h2>
 <div className="shift"><div><em>Before</em><span>Read a lesson plan</span><span>Shadow a colleague</span>No shared structure for explaining a concept.</div>
<div><em>After</em>{['Visual plans & templates','Recorded demonstrations','Guided group & individual practice','Readiness assessment','Personal support & revision'].map(x=><b key={x}>{x}</b>)}</div></div>
</section>
 <section id="strategy"><p className="eyebrow">03 / Objectives and blended learning</p><h2>Practice the skill that the lesson demands.</h2>
 <p>I grouped the intended capabilities here by what an instructor needs to do. Each method gives a different kind of practice.</p>
 <div className="routes">{[
 ['Technical competence','Solve the task','Self-paced examples and coding exercises','Identify errors and fix them independently.'],
 ['Instructional competence','Explain the idea','Replay a demonstration and rehearse in a group','Use a familiar example, guide practice and check understanding.'],
 ['Professional readiness','Lead a class','Prepare individually, teach under supervision and receive feedback','Use the tools independently and recognize when more practice is needed.']
 ].map(([title,a,b,c],i)=><div key={title}><Art n={[0,3,1][i]}/><div><small>{title}</small><h3>{a}</h3><p>{b}.</p><b>{c}</b></div></div>)}</div></section>
 <section id="lifecycle"><h2>Support continued after the first class.</h2><p>This six-stage map organizes my work for the portfolio. Feedback from teaching fed back into preparation for the next lesson.</p><Explorer kind="cycle"/></section>
 <section id="resources"><p className="eyebrow">04 / Knowledge management</p><h2>Eight resources for different moments of need</h2><p>Select a resource to enlarge it. I created these examples for the portfolio to illustrate the materials I developed.</p>
 <Desk/></section>
 <section id="tools"><h2>From independent study to live practice</h2><p>I used these tools for distinct learning activities. The connections here describe the instructor’s experience.</p>
 <div className="duo"><div className="workbench"><div><Art n={3}/><b>Live coaching</b></div><div><Art n={2}/><b>Lesson guidance</b></div><div><Art/><b>Independent practice</b></div></div><Rows items={[['Google Slides','Visual explanations for training and independent review.'],['Google Docs','Written lesson guidance, templates and reference material for preparation.'],['Zoom','Individual coaching, group sessions and feedback on teaching practice.'],['MindPlay Code','The digital coding environment I developed for practice, classroom delivery and ongoing learning.']]}/></div></section>
 <section id="platform"><p className="eyebrow">05 / MindPlay Code</p><h2>One Platform. Three Stages of Instructor Enablement.</h2>
 <p>I used the same coding environment in training and in class so instructors could rehearse the actions they would demonstrate. These three views group actual uses by teaching moment.</p><Platform/></section>
 <section id="support"><h2>A different next step for each instructor</h2><p>I adapted individual guidance and independent resources to questions that came up in training. Choose an illustrative scenario to see how support and materials could change together.</p><Explorer kind="support"/></section>
 <section id="demo"><p className="eyebrow">06 / Try the learning experience</p><h2>From Technical Knowledge to Teachable Content</h2><p>Original portfolio-specific instructional demonstration.</p><p>Explore one Python loop through code, a familiar visual model and a teaching sequence. The simulation traces this fixed example locally.</p><Loop/></section>
 <section id="assessment"><p className="eyebrow">07 / Instructor readiness</p><h2>What does readiness look like in practice?</h2><p>I used six assessment methods. This portfolio groups them by the evidence each can provide.</p>
 <div className="methods"><Rows items={[['Technical knowledge','01 Knowledge tests and 02 explanations of programming concepts revealed what instructors understood.'],['Teaching performance','03 Teaching simulations and 04 evaluating how instructors simplified ideas for children made delivery observable.'],['Practical application','05 A lesson supervised by an experienced instructor brought preparation into a real classroom.'],['Professional feedback','06 Individual feedback sessions connected observations to next steps.']]}/></div>
 <p>Illustrative portfolio assessment prototype — not an original organizational assessment.</p><Assessment/></section>
 <section id="improve"><h2>Each lesson informed the next.</h2><p>Periodic feedback and instructor conversations helped me identify recurring difficulties. I added examples, recorded further demonstrations and revised lesson plans as the technology changed.</p>
 <div className="wheel"><Art n={2}/>{['Training','Questions','Feedback','Recurring difficulties','Revised plans & videos','Updated learning'].map((x,i)=><b key={x} style={{left:50+36*Math.sin(i*Math.PI/3)+'%',top:50-40*Math.cos(i*Math.PI/3)+'%'}}>{x}</b>)}</div></section>
 <section id="impact"><p className="eyebrow">08 / Observed and reported changes</p><h2>Observed Project Impact</h2>
 <Rows items={[['Instructor development','Instructors gave positive feedback and showed greater confidence and independence.'],['Operational efficiency','Onboarding took less time. Recurring questions and requests for individual support became less frequent.'],['Teaching consistency','Lesson delivery ran more smoothly, teaching became more consistent and student retention trends were encouraging.']]}/>
 <p className="note">Historical evidence included written feedback, before-and-after comparisons, personal observations, and student retention data. The original quantitative data is no longer accessible, and the independent contribution of the training program to student retention cannot be established.</p></section>
 <section id="ecosystem"><h2>I design and develop learning ecosystems that connect technology, content, and people.</h2>
<figure className="duo"><Network/><figcaption><b>Technology · MindPlay Code</b>The environment where instructors and children worked.<b>Content · From Code to Learning Experience</b>The curriculum and projects that shaped what to teach.<b>People · Technical instructor enablement</b>The training, assessment and professional support behind delivery.</figcaption></figure></section>
 <section id="skills"><h2>What I owned, end to end</h2><Rows items={skills}/></section>
 <section id="related"><h2>Related projects</h2><div className="related">{['mindplay-code','teen-software-development'].map((slug,i)=>{
 const p=publishedProjects.find(x=>x.slug===slug)!
 return <Link key={slug} to={'/work/'+slug}><img loading="lazy" src={assetUrl(p.cover!.src)} alt={p.cover!.alt} width={p.cover!.width} height={p.cover!.height}/><p className="eyebrow">{i?'Curriculum development & instructional design':'Learning technologies & software development'}</p><h3>{p.title} ↗</h3>{i?'Explore the projects instructors helped teenagers build.':'See the workspace instructors used for rehearsal and debugging.'}</Link>})}</div></section>
 <section id="closing"><p>Original instructional materials are not publicly displayed out of respect for the organization's intellectual property. The visualizations and interactive learning examples in this case study were created specifically for this portfolio.</p></section>
 </article>
}

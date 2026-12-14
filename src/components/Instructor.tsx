import { Link } from 'react-router-dom'
import { type Project, publishedProjects } from '../data/projects'
import { resources,skills } from '../data/instructor'
import { assetUrl } from './Projects'
import { Explorer, Platform, Loop, Assessment } from './InstructorLabs'
import './instructor.css'

const drawings=[
 'M12 12H108V62H12ZM60 62V72M42 72H78M25 48V38H36V48M44 48V30H55V48M66 24H96M66 34H89',
 'M27 8H93V73H27ZM37 21H66M37 34H45M55 34H81M37 47H45M55 47H75M37 60H45M55 60H80',
 'M10 10H110V70H10ZM51 21L74 34L51 47ZM20 59H100M41 54V64',
 'M12 27H43V55H12ZM43 41H61V20H78M61 41V63H78M78 10H108V30H78ZM78 52H108V72H78Z',
 'M7 10H113V70H7ZM7 23H113M20 16H24M38 34L24 46L38 57M60 34L74 46L60 57M56 30L43 61M84 56H98',
 'M9 11H111V70H9ZM24 23H96M24 35H48V58H24ZM58 35H94M58 46H86M58 57H70',
 'M60 7L82 23L60 39L38 23ZM38 23H21V50M82 23H99V50M7 50H36V70H7ZM84 50H113V70H84Z',
 'M26 10H94V72H26ZM38 25L43 30L52 19M61 26H82M38 42L43 47L52 36M61 43H82M38 58H49V65H38ZM61 61H82'
]
function Rows({items}:{items:string[][]}){
 return <dl className="e-rows">{items.map(([title,text])=><div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
}
function Strip({words}:{words:string[]}){
 return <ol className="strip">{words.map(w=><li key={w}>{w}</li>)}</ol>
}
export default function Instructor({project}:{project:Project}){
 return <article className="enable shell">
 <section id="scope">
 <Link className="text-link" to="/work">← All work</Link>
 <p className="eyebrow">MindPlay · Learning &amp; Development</p>
 <h1>{project.title}</h1>
 <div className="e-intro"><div><p>{project.description}</p>
 <p>My central task was helping instructors turn code they understood into explanations a child could follow.</p></div>
 <figure><img src={assetUrl(project.cover!.src)} alt={project.cover!.alt} width="840" height="350"/>
 <figcaption>From technical knowledge to recorded examples, guided rehearsal, observed teaching and readiness feedback.</figcaption></figure></div>
 <dl className="metrics">{[['21–30','Instructors trained'],['8','Resource types'],['7','Evidence sources'],['6','Assessment methods'],['Continuous','Training model'],['End-to-end','Ownership']].map(([n,k])=><div key={k}><dt>{k}</dt><dd>{n}</dd></div>)}</dl>
 <nav aria-label="Explore the case study">{[['context','Challenge'],['analysis','Research'],['lifecycle','Program'],['platform','MindPlay Code'],['demo','Try a lesson'],['assessment','Assessment'],['impact','Impact']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
 </section>
 <section id="context"><p className="eyebrow">01 / The challenge</p><h2>Knowing how to code is one skill. Teaching it is another.</h2>
 <p>Instructors came with different levels of teaching experience. Reading the lesson plan told them what to cover. Shadowing an experienced colleague offered a glimpse of how to teach it, but few examples were available to revisit.</p>
 <div className="compare"><div><h3>Understand the program</h3>Read and write code, follow the lesson content and solve technical problems.</div><span aria-hidden="true">→</span><div><h3>Make the program understandable</h3>Choose familiar words, break the idea into steps, model an example and check understanding through practice.</div></div></section>
 <section id="analysis"><p className="eyebrow">02 / Training needs analysis</p><h2>Where did instructors need support?</h2>
 <p>I compared seven sources to separate technical questions from difficulties explaining or preparing a lesson. The sources are historical. Select one to explore an illustrative design decision.</p><Explorer kind="sources"/></section>
 <section id="change"><h2>What changed in onboarding</h2>
 <div className="before">Before &nbsp; / &nbsp; Read a lesson plan &nbsp; · &nbsp; Shadow a colleague</div>
 <p>There was no shared onboarding framework or consistent structure for explaining a concept. I connected observation to rehearsal, assessment and follow-up.</p>
 <p className="eyebrow">After · connected training</p>
 <Strip words={['Visual plans & templates','Recorded examples','Group & individual practice','Readiness review','Personal support & revision']}/>
 </section>
 <section id="strategy"><p className="eyebrow">03 / Objectives and blended learning</p><h2>Practice the skill that the lesson demands.</h2>
 <p>I grouped the intended capabilities here by what an instructor needs to do. Each method gives a different kind of practice.</p>
 <div className="routes">{[
 ['Technical competence','Solve the task','Self-paced examples and coding exercises','Identify errors and fix them independently.'],
 ['Instructional competence','Explain the idea','Replay a demonstration and rehearse in a group','Use a familiar example, guide practice and check understanding.'],
 ['Professional readiness','Lead a class','Prepare individually, teach under supervision and receive feedback','Use the tools independently and recognize when more practice is needed.']
 ].map(([title,a,b,c])=><div key={title}><h3>{title}</h3><Strip words={[a,b,c]}/></div>)}</div></section>
 <section id="lifecycle"><h2>Support continued after the first class.</h2><p>This six-stage map organizes my work for the portfolio. Feedback from teaching fed back into preparation for the next lesson.</p><Explorer kind="cycle"/></section>
 <section id="resources"><p className="eyebrow">04 / Knowledge management</p><h2>Eight resources for different moments of need</h2><p>Original portfolio illustrations of the resources I developed.</p>
 <div className="desk">{resources.map(([title,text],i)=><div key={title}><svg viewBox="0 0 120 82" aria-hidden="true"><circle cx={i%2?80:40} cy="41" r="36" fill={i%3?'#dce6d3':'#ffe088'}/><path d={drawings[i]} fill="none" stroke="#27382a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/></svg><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
 <section id="tools"><h2>From independent study to live practice</h2><p>I used these tools for distinct learning activities. The connections here describe the instructor’s experience.</p>
 <Rows items={[['Google Slides','Visual explanations for training and independent review.'],['Google Docs','Written lesson guidance, templates and reference material for preparation.'],['Zoom','Individual coaching, group sessions and feedback on teaching practice.'],['MindPlay Code','The digital coding environment I developed for practice, classroom delivery and ongoing learning.']]}/></section>
 <section id="platform"><p className="eyebrow">05 / MindPlay Code</p><h2>One Platform. Three Stages of Instructor Enablement.</h2>
 <p>I used the same coding environment in training and in class so instructors could rehearse the actions they would demonstrate. These three views group actual uses by teaching moment.</p><Platform/></section>
 <section id="support"><h2>A different next step for each instructor</h2><p>I adapted individual guidance and independent resources to questions that came up in training. Choose an illustrative scenario to see how support and materials could change together.</p><Explorer kind="support"/></section>
 <section id="demo"><p className="eyebrow">06 / Try the learning experience</p><h2>From Technical Knowledge to Teachable Content</h2><p>Original portfolio-specific instructional demonstration.</p><p>Explore one Python loop through code, a familiar visual model and a teaching sequence. The simulation traces this fixed example locally.</p><Loop/></section>
 <section id="assessment"><p className="eyebrow">07 / Instructor readiness</p><h2>What does readiness look like in practice?</h2><p>I used six assessment methods. This portfolio groups them by the evidence each can provide.</p>
 <Rows items={[['Technical knowledge','01 Knowledge tests and 02 explanations of programming concepts revealed what instructors understood.'],['Teaching performance','03 Teaching simulations and 04 evaluating how instructors simplified ideas for children made delivery observable.'],['Practical application','05 A lesson supervised by an experienced instructor brought preparation into a real classroom.'],['Professional feedback','06 Individual feedback sessions connected observations to next steps.']]}/>
 <p>Illustrative portfolio assessment prototype — not an original organizational assessment.</p><Assessment/></section>
 <section id="improve"><h2>Each lesson informed the next.</h2><p>Periodic feedback and instructor conversations helped me identify recurring difficulties. I added examples, recorded further demonstrations and revised lesson plans as the technology changed.</p>
 <div className="feedback"><Strip words={['Deliver training','Collect questions','Identify patterns','Revise resources','Teach again']}/><div>↶ Bring the revised guidance back into practice</div></div></section>
 <section id="impact"><p className="eyebrow">08 / Observed and reported changes</p><h2>What I saw and heard</h2>
 <Rows items={[['Instructor development','Instructors gave positive feedback and showed greater confidence and independence.'],['Operations','Onboarding took less time. Recurring questions and requests for individual support became less frequent.'],['Classroom experience','Lesson delivery ran more smoothly, teaching became more consistent and student retention trends were encouraging.']]}/>
 <p className="note">Historical evidence included written feedback, before-and-after comparisons, personal observations, and student retention data. The original quantitative data is no longer accessible, and the independent contribution of the training program to student retention cannot be established.</p></section>
 <section id="ecosystem"><h2>Three parts of my work at MindPlay</h2>
 <figure className="venn"><svg viewBox="0 0 640 360" role="img" aria-label="Technology, content and people overlap in teaching practice">
 {[[220,140],[420,140],[320,226]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="131" fill={['#a7bf97','#ffdb74','#f7f4de'][i]} fillOpacity=".78" stroke="#526444"/>)}
 <g textAnchor="middle" fontSize="23" fontWeight="650" fill="#22251f"><text x="185" y="100">Technology</text><text x="459" y="100">Content</text><text x="320" y="288">People</text><text x="320" y="169" fontSize="17">Practice</text></g></svg>
 <figcaption><b>Technology · MindPlay Code</b>The environment where instructors and children worked.<b>Content · From Code to Learning Experience</b>The curriculum and projects that shaped what to teach.<b>People · Technical instructor enablement</b>The training, assessment and professional support behind delivery.</figcaption></figure></section>
 <section id="skills"><h2>What I owned, end to end</h2><Rows items={skills}/></section>
 <section id="related"><h2>Related projects</h2><div className="related">{['mindplay-code','teen-software-development'].map((slug,i)=>{
 const p=publishedProjects.find(x=>x.slug===slug)!
 return <Link key={slug} to={'/work/'+slug}><img loading="lazy" src={assetUrl(p.cover!.src)} alt={p.cover!.alt} width={p.cover!.width} height={p.cover!.height}/><p className="eyebrow">{i?'Curriculum development & instructional design':'Learning technologies & software development'}</p><h3>{p.title} ↗</h3>{i?'Explore the projects instructors helped teenagers build.':'See the workspace instructors used for rehearsal and debugging.'}</Link>})}</div></section>
 <section id="closing"><h2>I design learning experiences that connect technology, instructional content and professional performance.</h2><p>Original instructional materials are not publicly displayed out of respect for the organization's intellectual property. The visualizations and interactive learning examples in this case study were created specifically for this portfolio.</p></section>
 </article>
}

import { Link } from 'react-router-dom'
import { Search, Route, FilePenLine, Palette, MonitorPlay, RefreshCcw } from 'lucide-react'
import { SectionHeading } from './Layout'
import { ImageGallery } from './Projects'
import { mindplayRunning } from '../data/projects'
import { visualCollections } from '../data/visualPlayground'

const stages = [
  [Search, 'Needs analysis', 'I ask learners, instructors and stakeholders where the work breaks down and what gets in the way.'],
  [Route, 'Instructional strategy', 'I define what learners should be able to do and choose where to use demonstration, practice or independent work.'],
  [FilePenLine, 'Content development', 'I write lesson plans, scripts, guides and exercises, then build assessments around the learning objectives.'],
  [Palette, 'Visual & digital design', 'I turn hard-to-explain steps into illustrations, slides, videos and interactive examples.'],
  [MonitorPlay, 'Development & implementation', 'I build digital activities and help instructors put the materials to work in class.'],
  [RefreshCcw, 'Evaluation & iteration', 'I compare observations, feedback and performance with the objectives, then revise the steps that still cause confusion.'],
] as const

export function LearningProcess() {
  return <section className="shell section-space learning">
    <SectionHeading label="Learning experience design">How I develop training</SectionHeading>
    <ol>{stages.map(([Icon, title, text], index) => <li key={title}>
      <div className="eyebrow"><Icon aria-hidden /> 0{index + 1}</div>
      <h3>{title}</h3><p>{text}</p>
    </li>)}</ol>
    <Link className="text-link" to="/work?focus=learning#deliverables">View learning deliverables →</Link>
  </section>
}

const works = visualCollections.flatMap(group => group.series.flatMap(series => series.works))
const samples = [
  ['classroom-robot-challenge', 'Find the robot', 'I designed a visual search game for young programmers to practice spotting small differences in a busy scene.'],
  ['classroom-work-timer', 'Independent work cue', 'I illustrated an hourglass badge so children can recognize the transition from instruction to independent work.'],
  ['robot-practice-indicator', 'Practice prompt', 'I illustrated the mascot at a computer to signal when students should try the demonstrated step themselves.'],
  [mindplayRunning, 'Python workspace', 'I designed and built a split view so young programmers can connect changes in their code to the behavior of a running maze game.'],
] as const

export function Deliverables() {
  return <section id="deliverables" className="shell section-space learning">
    <SectionHeading label="Selected materials">Learning deliverables</SectionHeading>
    <div className="samples">{samples.map(([source, title, text]) => {
      const image = typeof source === 'string' ? works.find(item => item.src.endsWith('/' + source + '.png')) : source
      return image && <article key={title}><ImageGallery images={[image]} /><h3>{title}</h3><p>{text}</p></article>
    })}
    <article><div className="sample-map">Logic → SQL → APIs → Audio → ML</div><h3>Year 3 curriculum map</h3><p>I designed five projects that take students from programming their own rules to training a text classifier.</p><Link className="text-link" to="/work/teen-software-development">Explore the curriculum →</Link></article>
    <article><div className="sample-map">Form → POST → Python → JSON</div><h3>Movie recommendation assessment</h3><p>I built a seven-question lab for teen developers to trace form input, interpret data and debug a movie filter.</p><Link className="text-link" to="/work/interactive-coding-exercises">Explore the lab →</Link></article>
    </div>
  </section>
}

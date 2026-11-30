import { projectImages } from './projectImages.ts'

export type ImageAsset = { src: string; alt: string; width: number; height: number; caption?: string }
export type CaseSection = {
  layout?: 'editorial' | 'full' | 'split' | 'feature' | 'character' | 'motion' | 'technical'
  media?: { kind: 'video' | 'embed'; src: string; title: string; captions?: string }
  title: string
  text: string
  quote?: string
  items?: string[]
  flow?: string[]
  colors?: string[]
  images?: ImageAsset[]
  imageLayout?: 'comparison' | 'sequence' | 'showcase'
}
export const projectFilters = ['Product & UX/UI', 'Game Design', 'Creative Development', 'Learning Experience', 'Visual & Motion Design'] as const

type CollectionItem = {
  id: string
  title: string
  cover?: ImageAsset
  images?: ImageAsset[]
  description: string
  liveUrl?: string
  sections?: CaseSection[]
}

type Exercise = CollectionItem & {
  objective: string
  audience: string
  language: string
  difficulty: string
  concepts: string[]
  technologies?: string[]
  embed?: { kind: 'embed'; src: string; title: string }
}

type VisualWork = CollectionItem & { category: string; context: string; contribution: string }
type ProjectCollection = { kind: 'exercises'; items: Exercise[] } | { kind: 'visual'; items: VisualWork[] }

export type Project = {
  id: string
  type: 'Professional · MindPlay' | 'Independent project' | 'Personal project'
  disciplines: (typeof projectFilters)[number][]
  order: number
  featured?: boolean
  overview?: string
  role?: string
  technologies?: string[]
  gallery?: ImageAsset[]
  liveUrl?: string
  collection?: ProjectCollection
  slug: string
  title: string
  description: string
  subtitle?: string
  accent: string
  ink?: string
  categories: string[]
  status: 'draft' | 'published'
  cover?: ImageAsset
  heroImages?: ImageAsset[]
  metadata?: Record<string, string>
  sections?: CaseSection[]
}

const [signIn, dashboard, signInRounded, signInCompact, folders, projectDialogs, folderDialogs, workspace, robotParts, robotFrames, robotWave, robotStep] = projectImages.mindplay_code

export const projects: Project[] = [
  {
    id: 'mindplay-code',
    slug: 'mindplay-code',
    order: 1,
    featured: true,
    type: 'Professional · MindPlay',
    disciplines: ['Product & UX/UI', 'Creative Development', 'Learning Experience', 'Visual & Motion Design'],
    role: 'Product Designer & Developer',
    title: 'MindPlay Code',
    description: 'A playful coding platform that helps young learners write, run and organize their own projects.',
    subtitle: 'Making coding accessible, playful and intuitive.',
    accent: '#FBE180',
    ink: '#293121',
    categories: ['Product Design', 'EdTech', 'Creative Development'],
    status: 'published',
    cover: dashboard,
    heroImages: [dashboard, workspace, signIn],
    metadata: {
      Industry: 'EdTech',
      Platform: 'Web Application',
      Scope: 'End-to-End Product',
    },
    sections: [
      { title: 'Overview', text: 'MindPlay Code gives young learners a focused place to learn, write, run and manage code. The project connects learning experience design with the decisions that shape the product, from organizing a first project to seeing what a line of code does.' },
      { title: 'Design Challenge', quote: 'How might we make programming feel like a creative playground rather than a complex technical task?', text: 'I designed the dashboard and workspace around a learner’s next action, from finding a project to seeing the result of a run.', items: ['Reduce unnecessary cognitive load', 'Make programming approachable', 'Simplify project organization', 'Encourage experimentation', 'Provide clear system feedback', 'Maintain an authentic coding experience'] },
      { title: 'Product Architecture', text: 'The dashboard is the starting point for managing projects. The coding workspace brings editing, execution and saving into the same flow.', flow: ['Sign In', 'Personal Dashboard', 'Create or Open Project', 'Coding Workspace', 'Run Code', 'Save or Continue'], items: ['Create folders', 'Organize projects', 'Import ZIP files', 'Download projects', 'Duplicate projects', 'Delete projects', 'Publish and share projects'] },
      { title: 'Design Exploration', text: 'The login explorations considered minimal backgrounds and warm yellow gradients, different mascot placements, and changes to the styling of the authentication component. The design question was how to introduce the playful identity while keeping sign-in easy to find.', images: [signIn, signInRounded, signInCompact], imageLayout: 'comparison' },
      { title: 'Project Management', text: 'The dashboard uses personal project cards and folders to make ongoing work easy to locate. Learners can create a project, import a ZIP, select existing work, and download or manage a project through its actions.', images: [dashboard, folders], imageLayout: 'showcase' },
      { title: 'Coding Workspace', text: 'The workspace keeps the editor and output together so learners can run code and see the result in context. File tabs and file management support multi-file projects, while saving, publishing, sharing and typography controls remain available as learners need them.', images: [workspace], imageLayout: 'showcase' },
      { title: 'Components & System States', text: 'New project, ZIP upload and new folder dialogs give each task a focused interaction. Consistent save and cancel actions, distinct delete confirmation, and related project and folder cards help communicate both what an action does and what happens next.', images: [projectDialogs, folderDialogs], imageLayout: 'showcase' },
      { title: 'Visual Identity', text: 'Warm yellows and creams create an approachable atmosphere. Brighter colors give the brand room to play, while consistent interface styling keeps controls recognizable across the product.', colors: ['#FFF3C8','#FFFCF1','#FFD63E','#FBE180','#FFEFB3','#FFB882','#91C695','#1F65C8','#F20099','#BDA858','#EDE2B9','#FFE998'], images: [signIn] },
      { title: 'Character Design', layout: 'character', text: 'The robot gives the product a recurring character. Facial expressions, poses and a superhero cape carry its personality across brand variations. Contextual scenes, including its coding desk, place the character in the same creative activity as the learner.', images: [robotWave, robotStep], imageLayout: 'showcase' },
      { title: 'Motion Design', layout: 'motion', text: 'Animation preparation separated the head, body, arms, hands, cape and shoes so they could move independently. The desk, chair and laptop were prepared as separate elements for the coding scene.', images: [robotParts, robotFrames], imageLayout: 'showcase' },
      { title: 'From Design to Development', text: 'The design pairs project navigation with a browser workspace. The editor shows Python files, a Run action and a separate output panel. Save, publish and share controls sit above the workspace so they stay accessible during editing.', layout: 'technical' },
      { title: 'Final Outcome', quote: 'Design meets technology.', text: 'MindPlay Code brings visual storytelling, interface design, learning experience design and software development together in one educational product.' },
    ],
  },
  {
    id: 'popas-world',
    slug: 'popas-world',
    order: 2,
    title: 'Popa’s World',
    subtitle: 'A little world with endless possibilities.',
    type: 'Independent project',
    description: 'An illustrated cozy game prototype about making a space your own, styling characters and playing through everyday activities.',
    overview: 'Popa’s home gives the game a familiar starting point. The material shows a collection of small, visually distinct activities across the living room, salon and garden.',
    accent: '#F4E3D1',
    ink: '#51392B',
    categories: ['Game Design', 'Illustration', 'Animation'],
    disciplines: ['Game Design', 'Creative Development', 'Visual & Motion Design'],
    status: 'published',
    cover: projectImages.popa[0],
    heroImages: [projectImages.popa[17]],
    sections: [
      { title: 'Building a place to play', layout: 'split', text: 'A sofa, window and wardrobe make the living room feel lived-in. A separate prop sheet shows the furniture and smaller objects that give each scene its identity.', images: [projectImages.popa[16], projectImages.popa[19]] },
      { title: 'One character, many expressions', layout: 'character', text: 'The character sheets show how Popa’s silhouette, proportions and expressions carry across scenes. The browser rig puts separately drawn parts into a shared pose. Animation clips and outfit placement data can be reused across activities.', images: [projectImages.popa[21], projectImages.popa[20]], imageLayout: 'comparison' },
      { title: 'Dress-up and styling', layout: 'feature', text: 'The closet organizes outfits as sets, with a dedicated view for choosing a look. The salon uses a before-and-after result to show what the player changed.', images: [projectImages.popa[13], projectImages.popa[18], projectImages.popa[1], projectImages.popa[2], projectImages.popa[3]], imageLayout: 'comparison' },
      { title: 'Small actions, visible changes', layout: 'full', text: 'The garden uses a draggable watering can and visible soil and leaf feedback. In the prototype, harvested strawberries carry over into baking with Momo. Egg decorating and hatching show a different rhythm: customize an object, then reveal the result.', images: [projectImages.popa[9], projectImages.popa[10], projectImages.popa[4], projectImages.popa[8]], imageLayout: 'comparison' },
    ],
  },
  {
    id: 'dream-job',
    slug: 'dream-job',
    order: 3,
    title: 'Dream Job',
    subtitle: 'Rethinking the job search experience.',
    type: 'Independent project',
    description: 'A pixel-art résumé workspace for tailoring applications from an approved professional profile.',
    overview: 'The work starts with a writing problem. When a job description changes, the résumé needs to change with it, while dates, roles and other facts stay accurate.',
    accent: '#E9D8F1',
    ink: '#432E5C',
    categories: ['Product Design', 'UX/UI', 'AI-assisted Development'],
    disciplines: ['Product & UX/UI', 'Creative Development', 'Visual & Motion Design'],
    technologies: ['React', 'TypeScript', 'Vite', 'IndexedDB', 'Cloudflare Workers'],
    status: 'published',
    cover: projectImages.dream_job[0],
    sections: [
      { title: 'One profile, multiple applications', layout: 'feature', text: 'The workflow starts with an approved professional profile. A job description then provides context for tailoring, and a comparison screen lets the applicant review changes before exporting.', flow: ['Approve profile', 'Add job description', 'Generate a draft', 'Review changes', 'Export to PDF'], images: [projectImages.dream_job[1]] },
      { title: 'Review is part of writing', layout: 'technical', text: 'The implementation sends generation and refinement requests through an authenticated Cloudflare Worker. The approved profile provides protected facts, and changes need review before export. Profiles and saved copies are stored in the browser using IndexedDB.' },
      { title: 'Playful workspace, professional output', layout: 'full', text: 'The pastel skyline, pixel lettering and panel outlines give the workspace a visual language of its own. The exported document is a separate A4 layout, designed for the person reading the application.', images: [projectImages.dream_job[0]] },
    ],
  },
  {
    id: 'cookie-atelier',
    slug: 'cookie-atelier',
    order: 4,
    title: 'The Cookie Atelier',
    subtitle: 'A gingerbread workshop with a little witchcraft.',
    type: 'Personal project',
    description: 'A visual game design project for an enchanted workshop where players design and assemble gingerbread houses.',
    overview: 'The concept follows a cookie-house order from design to construction and a final reveal. A golden workshop palette and glowing violet details give the three moments a shared world.',
    accent: '#362139',
    ink: '#FFF1D8',
    categories: ['Game Design', 'Art Direction', 'Visual Design'],
    disciplines: ['Game Design', 'Visual & Motion Design'],
    status: 'published',
    cover: projectImages.witch_game[4],
    heroImages: [projectImages.witch_game[6]],
    sections: [
      { title: 'Sketching the workshop', layout: 'character', text: 'Early sketches explore the witch, the interior and the shape of the houses. The silhouette sheet shows how different rooflines and openings can give the houses distinct personalities.', images: [projectImages.witch_game[0], projectImages.witch_game[1], projectImages.witch_game[3], projectImages.witch_game[7]], imageLayout: 'comparison' },
      { title: 'From design bench to finished order', layout: 'feature', text: 'The interface concepts give each activity its own screen: select the house in the design studio, build it in the workshop, then see the finished order. The screens document the intended game loop.', flow: ['Design the house', 'Assemble the pieces', 'Reveal the order'], images: [projectImages.witch_game[6], projectImages.witch_game[5], projectImages.witch_game[2]], imageLayout: 'comparison' },
      { title: 'Art direction', layout: 'full', text: 'The identity board brings together the lettering, icon shapes and workshop colors. The presentation board shows how those choices extend into menus, tools and the order screens.', images: [projectImages.witch_game[4], projectImages.witch_game[8]] },
    ],
  },
  {
    id: 'wedding-rsvp',
    slug: 'wedding-experience',
    order: 5,
    title: 'Wedding RSVP',
    subtitle: 'Making every invitation feel personal.',
    type: 'Personal project',
    description: 'A responsive illustrated invitation that connects a personal guest experience with RSVP and event coordination.',
    overview: 'The invitation gives guests a single place to find the event details and respond. On the other side, the host can review responses and guest counts in one view.',
    accent: '#E8ECD3',
    ink: '#2F4937',
    categories: ['UX/UI', 'Illustration', 'Creative Development'],
    disciplines: ['Product & UX/UI', 'Creative Development', 'Visual & Motion Design'],
    technologies: ['React', 'Vite', 'Firebase', 'Cloud Functions'],
    status: 'published',
    cover: projectImages.wedding[4],
    sections: [
      { title: 'Invitation first, logistics in reach', layout: 'feature', text: 'The guest experience brings event information, directions and the RSVP into one mobile-friendly flow. The form supports yes, no and maybe, along with guest counts when the invitation allows them.', flow: ['Open invitation', 'Review details', 'Choose attendance', 'Confirm response'], images: [{ src: 'images/wedding-demo/attendance-form.png', alt: 'Mobile RSVP form with attendance choices, party counts and optional notes', width: 452, height: 605, caption: 'Mobile attendance form from the local demo.' }] },
      { title: 'An illustrated identity', layout: 'full', text: 'The green landscape, painted clouds and small illustrated icons connect the invitation and its digital counterpart. The hand-drawn details bring the same visual language into functional moments like wayfinding.', images: [projectImages.wedding[4], projectImages.wedding[3], projectImages.wedding[7]], imageLayout: 'comparison' },
      { title: 'The host’s view', layout: 'technical', text: 'The dashboard groups replies by status and tracks confirmed attendance separately from undecided guests. The application limits what each personalized invitation can read and save. Host functions use a separate authenticated workflow.' },
    ],
  },
  {
    id: 'interactive-coding-exercises',
    slug: 'interactive-coding-exercises',
    order: 6,
    title: 'Interactive Coding Exercises',
    type: 'Professional · MindPlay',
    description: 'A collection of guided programming exercises.',
    accent: '#DDE5D5',
    categories: ['Instructional Design', 'EdTech', 'Development'],
    disciplines: ['Learning Experience', 'Creative Development'],
    status: 'draft',
    collection: { kind: 'exercises', items: [] },
  },
  {
    id: 'mindplay-visual-design',
    slug: 'mindplay-visual-design',
    order: 7,
    title: 'MindPlay Visual Design',
    type: 'Professional · MindPlay',
    description: 'A collection of visual communication work for MindPlay.',
    accent: '#EEEBE3',
    categories: ['Graphic Design', 'Visual Communication'],
    disciplines: ['Visual & Motion Design'],
    status: 'draft',
    collection: { kind: 'visual', items: [] },
  },
]

export const publishedProjects = projects
  .filter(project => project.status === 'published' && (!project.collection || project.collection.items.length > 0))
  .sort((a, b) => a.order - b.order)

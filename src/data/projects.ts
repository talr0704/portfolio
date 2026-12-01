import { projectImages } from './projectImages.ts'

export type ImageAsset = { src: string; alt: string; width: number; height: number; caption?: string }
export type CaseSection = {
  layout?: 'dark' | 'editorial' | 'full' | 'split' | 'feature' | 'character' | 'motion' | 'technical'
  chapter?: { id: string; label: string }
  animation?: 'wedding-blink'
  media?: { kind: 'video' | 'embed'; src: string; title: string; captions?: string; poster?: ImageAsset }
  title: string
  text: string
  quote?: string
  link?: { url: string; label: string }
  items?: string[]
  flow?: string[]
  colors?: string[]
  images?: ImageAsset[]
  imageLayout?: 'comparison' | 'sequence' | 'showcase' | 'bento'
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
  deliverables?: string
  technologies?: string[]
  gallery?: ImageAsset[]
  liveUrl?: string
  liveNote?: string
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
  coverLayers?: ImageAsset[]
  homepageCover?: ImageAsset
  state?: string
  heroImages?: ImageAsset[]
  metadata?: Record<string, string>
  sections?: CaseSection[]
}

const [signIn, dashboard, signInRounded, signInCompact, folders, projectDialogs, folderDialogs, workspace, robotParts, robotFrames, robotWave, robotStep] = projectImages.mindplay_code

const mindplayRunning: ImageAsset = {
  src: 'images/mindplay-code-showcase/running-project.png',
  alt: 'Python editor beside the running maze game and its score',
  width: 1916, height: 982,
  caption: 'Python code next to the running game in the output panel.',
}
const mindplayAssets: ImageAsset = {
  src: 'images/mindplay-code-showcase/project-assets.png',
  alt: 'Project image library showing sprites alongside the game output',
  width: 1911, height: 972,
  caption: 'Project sprites sit alongside the live output.',
}
const mindplayProjects: ImageAsset = {
  src: 'images/mindplay-code-showcase/project-dashboard.png',
  alt: 'MindPlay Code dashboard with project search, folders and project cards',
  width: 1907, height: 946,
  caption: 'Project cards, folders and search in the working dashboard.',
}

export const popaCharacter: ImageAsset = {
  src: 'assets/projects/popas-world/character.png', alt: 'Popa, the illustrated cat character', width: 284, height: 310,
}
const weddingCouple: ImageAsset = {
  src: 'assets/projects/wedding-rsvp/couple.webp', alt: 'The gouache illustration of the couple', width: 900, height: 791,
}
const weddingDesktop = {
  ...projectImages.wedding[13],
  caption: 'Original desktop invitation with a sample guest.',
}
const weddingMobile = {
  ...projectImages.wedding[17],
  caption: 'Original mobile invitation with a sample guest.',
}
const weddingDashboard = {
  src: 'images/wedding-demo/host-dashboard.png',
  alt: 'Host dashboard with response totals, filters and fictional guest entries',
  width: 1280, height: 920,
  caption: 'Host dashboard with fictional guests and no contact information.',
}

export const projects: Project[] = [
  {
    id: 'mindplay-code',
    slug: 'mindplay-code',
    order: 1,
    featured: true,
    type: 'Professional · MindPlay',
    disciplines: ['Product & UX/UI', 'Creative Development', 'Learning Experience', 'Visual & Motion Design'],
    role: 'End-to-end product design, learning experience, illustration and development',
    technologies: ['React', 'JavaScript', 'HTML/CSS', 'Firebase'],
    title: 'MindPlay Code',
    description: 'A playful coding platform that helps young learners write, run and organize their own projects.',
    subtitle: 'Making coding accessible, playful and intuitive.',
    accent: '#FBE180',
    ink: '#293121',
    categories: ['Product Design', 'EdTech', 'Creative Development'],
    status: 'published',
    liveUrl: 'https://mindplay-programming.github.io/mindplay_code/dashboard.html',
    liveNote: 'Signing in may be required to access the dashboard.',
    cover: mindplayRunning,
    coverLayers: [mindplayRunning, mindplayProjects, robotWave],
    state: 'Live educational platform',
    deliverables: 'Learning flows, browser coding workspace, project dashboard and mascot illustrations',
    heroImages: [mindplayRunning, mindplayProjects, signIn],
    metadata: {
      Industry: 'EdTech',
      Platform: 'Web Application',
      Scope: 'End-to-End Product',
    },
    sections: [
      { title: 'Overview', chapter: { id: 'product-and-learning', label: 'Product & learning' }, text: 'I initiated MindPlay Code after an external provider discontinued its service. I led the product from learning experience and interface design through illustration and development. I built the experience around the steps young learners take when they start a project, write their first lines and see what their code does.' },
      { title: 'Design Challenge', quote: 'How might we make programming feel like a creative playground rather than a complex technical task?', text: 'I designed the dashboard and workspace around a learner’s next action, from finding a project to seeing the result of a run.', items: ['Reduce unnecessary cognitive load', 'Make programming approachable', 'Simplify project organization', 'Encourage experimentation', 'Provide clear system feedback', 'Maintain an authentic coding experience'] },
      { title: 'Product Architecture', text: 'The dashboard is the starting point for managing projects. The coding workspace brings editing, execution and saving into the same flow.', flow: ['Sign In', 'Personal Dashboard', 'Create or Open Project', 'Coding Workspace', 'Run Code', 'Save or Continue'], items: ['Create folders', 'Organize projects', 'Import ZIP files', 'Download projects', 'Duplicate projects', 'Delete projects', 'Publish and share projects'] },
      { title: 'Design Exploration', chapter: { id: 'interface-and-workflows', label: 'Interface & workflows' }, text: 'I explored two ways to introduce the robot. One placed it at its coding desk below the sign-in button, leaving a clear path to the action. The other brought it alongside a more compact sign-in panel. These layouts use the same character to give different amounts of space to the welcome and the task.', images: [signIn, signInRounded, signInCompact], imageLayout: 'comparison' },
      { title: 'Project Management', text: 'The dashboard uses personal project cards and folders to make ongoing work easy to locate. Learners can create a project, import a ZIP, select existing work, and download or manage a project through its actions.', images: [mindplayProjects, dashboard, folders], imageLayout: 'showcase' },
      { title: 'Coding Workspace', text: 'The workspace keeps the editor and output together so learners can run code and see the result in context. File tabs and file management support multi-file projects, while saving, publishing, sharing and typography controls remain available as learners need them. A running maze game shows the relationship between the Python code, its sprites and the live output.', images: [mindplayRunning, mindplayAssets, workspace], imageLayout: 'bento' },
      { title: 'Components & System States', text: 'New project, ZIP upload and new folder dialogs give each task a focused interaction. Consistent save and cancel actions, distinct delete confirmation, and related project and folder cards help communicate both what an action does and what happens next.', images: [projectDialogs, folderDialogs], imageLayout: 'showcase' },
      { title: 'Visual Identity', chapter: { id: 'identity-and-motion', label: 'Identity & motion' }, text: 'Warm yellows and creams create an approachable atmosphere. Brighter colors give the brand room to play, while consistent interface styling keeps controls recognizable across the product.', colors: ['#FFF3C8','#FFFCF1','#FFD63E','#FBE180','#FFEFB3','#FFB882','#91C695','#1F65C8','#F20099','#BDA858','#EDE2B9','#FFE998'], images: [signIn] },
      { title: 'Character Design', layout: 'character', text: 'The robot gives the product a recurring character. Facial expressions, poses and a superhero cape carry its personality across brand variations. Contextual scenes, including its coding desk, place the character in the same creative activity as the learner.', images: [robotWave, robotStep], imageLayout: 'comparison' },
      { title: 'Motion Design', layout: 'motion', text: 'Animation preparation separated the head, body, arms, hands, cape and shoes so they could move independently. The desk, chair and laptop were prepared as separate elements for the coding scene.', images: [robotParts, robotFrames], imageLayout: 'showcase' },
      { title: 'From Design to Development', chapter: { id: 'development-and-outcome', label: 'Development & outcome' }, text: 'The design pairs project navigation with a browser workspace. The editor shows Python files, a Run action and a separate output panel. Save, publish and share controls sit above the workspace so they stay accessible during editing.', layout: 'technical' },
      { title: 'Related learning resource', text: 'MindPlay also offers Python practice exercises for learners.', link: { url: 'https://www.mindplay.co.il/programming-python/practiceinpython', label: 'Explore Python Practice' } },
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
    overview: 'I wanted Popa’s World to feel like a place a player could settle into. The goal was to give everyday activities enough depth to hold a player’s attention and make it easy to get absorbed in the world.',
    accent: '#F4E3D1',
    ink: '#51392B',
    categories: ['Game Design', 'Illustration', 'Animation'],
    disciplines: ['Game Design', 'Creative Development', 'Visual & Motion Design'],
    status: 'published',
    liveUrl: 'https://talr0704.github.io/animation_studio/game.html',
    cover: projectImages.popa[9],
    homepageCover: projectImages.popa[17],
    coverLayers: [projectImages.popa[9], projectImages.popa[13], popaCharacter],
    state: 'Playable browser prototype',
    deliverables: 'Illustrated game scenes, interactive activities and an in-scene animation workflow',
    heroImages: [projectImages.popa[17]],
    sections: [
      { title: 'Building a place to play', layout: 'split', text: 'A sofa, window and wardrobe make the living room feel lived-in. A separate prop sheet shows the furniture and smaller objects that give each scene its identity.', images: [projectImages.popa[0], projectImages.popa[16], projectImages.popa[19]] },
      { title: 'One character, many expressions', layout: 'character', text: 'The character sheets show how Popa’s silhouette, proportions and expressions carry across scenes. The browser rig puts separately drawn parts into a shared pose. Animation clips and outfit placement data can be reused across activities.', images: [projectImages.popa[21], projectImages.popa[20]], imageLayout: 'comparison' },
      { title: 'Dress-up and styling', layout: 'feature', text: 'The closet organizes outfits as sets, with a dedicated view for choosing a look. The salon uses a before-and-after result to show what the player changed.', images: [projectImages.popa[13], projectImages.popa[18], projectImages.popa[1], projectImages.popa[2], projectImages.popa[3], projectImages.popa[14], projectImages.popa[15]], imageLayout: 'bento' },
      { title: 'Small actions, visible changes', layout: 'full', text: 'To make the garden feel like part of the world, the prototype moved watering and harvesting out of menus and into the illustrated scene. The player drags a watering can over the soil and later drags berries into a basket. The garden now has a repeatable harvest practice mode that leaves saved story progress intact.', images: [projectImages.popa[9], projectImages.popa[10], projectImages.popa[11], projectImages.popa[12]], imageLayout: 'comparison' },
      { title: 'From decorating to hatching', layout: 'feature', text: 'The egg activity moves from painting a surface to revealing the hatch. The screenshots show the variation in colors and patterns as well as the change in scale between the workspace and its close-up.', images: [projectImages.popa[4], projectImages.popa[8], projectImages.popa[5], projectImages.popa[6], projectImages.popa[7]], imageLayout: 'comparison' },
      { title: 'Editing motion inside the game', layout: 'technical', text: 'The animation workflow moved into the game scenes, where the illustrator can check placement against the actual scenery. A shared timeline keeps the authored frame still while it is being edited. One-shot playback then previews the motion in context, and the result can be exported as JSON.', images: [projectImages.popa[22]], media: { kind: 'video', src: 'assets/projects/popas-world/room-movement.webm', title: 'Popa walks through the illustrated room', poster: projectImages.popa[16] } },
    ],
  },
  {
    id: 'dream-job',
    slug: 'dream-job',
    order: 3,
    title: 'Dream Job',
    role: 'Product design and full-stack development',
    subtitle: 'Rethinking the job search experience.',
    type: 'Independent project',
    description: 'A pixel-art résumé workspace for tailoring applications from an approved professional profile.',
    overview: 'Dream Job grew out of my own job search. I wanted to keep one résumé design while adapting the content to different roles. The hard part was deciding which knowledge, experience and skills mattered for each opening and expressing them accurately. That problem led to a workflow that starts from an approved profile and tailors the résumé to a specific job.',
    accent: '#E9D8F1',
    ink: '#432E5C',
    categories: ['Product Design', 'UX/UI', 'AI-assisted Development'],
    disciplines: ['Product & UX/UI', 'Creative Development', 'Visual & Motion Design'],
    technologies: ['React', 'TypeScript', 'Vite', 'IndexedDB', 'Cloudflare Workers'],
    status: 'published',
    liveUrl: 'https://dream-job-api.tal070498.workers.dev/',
    liveNote: 'Some features may require authorized access.',
    cover: projectImages.dream_job[0],
    coverLayers: [projectImages.dream_job[0], projectImages.dream_job[1], projectImages.dream_job[5]],
    state: 'Deployed web application',
    deliverables: 'Profile workflow, résumé tailoring interface, review tools and A4 PDF export',
    heroImages: [projectImages.dream_job[0]],
    sections: [
      { title: 'One profile, multiple applications', layout: 'feature', text: 'The workflow starts with an approved professional profile. A job description then provides context for tailoring, and a comparison screen lets the applicant review changes before exporting.', flow: ['Approve profile', 'Add job description', 'Generate a draft', 'Review changes', 'Export to PDF'], images: [projectImages.dream_job[1], projectImages.dream_job[4], projectImages.dream_job[5]], imageLayout: 'comparison' },
      { title: 'Review is part of writing', layout: 'technical', text: 'The implementation sends generation and refinement requests through an authenticated Cloudflare Worker. The approved profile provides protected facts, and changes need review before export. Profiles and saved copies are stored in the browser using IndexedDB.' },
      { title: 'Playful workspace, professional output', layout: 'full', text: 'The pastel skyline and pixel lettering belong to the writing workspace. The résumé has a separate, restrained A4 layout. A later revision kept the preview in sync with draft edits and enforced a single page at export, so applicants can see how an edit affects space before sending the document.', images: [{ src: 'images/dream-job-demo/cv-builder.png', alt: 'CV Builder with a tailored draft and live A4 preview using fictional data', width: 1140, height: 1316, caption: 'CV Builder with fictional data.' }, projectImages.dream_job[3]] },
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
    cover: projectImages.witch_game[6],
    homepageCover: projectImages.witch_game[6],
    coverLayers: [projectImages.witch_game[6], projectImages.witch_game[2], projectImages.witch_game[5]],
    state: 'Visual game concept',
    deliverables: 'Character and environment explorations, brand board and game-interface concepts',
    heroImages: [projectImages.witch_game[2]],
    sections: [
      { title: 'Sketching the workshop', layout: 'character', text: 'Early sketches explore the witch, the interior and the shape of the houses. The silhouette sheet compares rooflines, openings and overall proportions. That exploration carries into the design studio, where the parts are presented as pieces the player can choose and assemble.', images: [projectImages.witch_game[0], projectImages.witch_game[1], projectImages.witch_game[3], projectImages.witch_game[7]], imageLayout: 'comparison' },
      { title: 'From design bench to finished order', layout: 'dark', text: 'The interface concepts give each activity its own screen: select the house in the design studio, build it in the workshop, then see the finished order. The screens document the intended game loop.', flow: ['Design the house', 'Assemble the pieces', 'Reveal the order'], images: [projectImages.witch_game[6], projectImages.witch_game[5], projectImages.witch_game[2]], imageLayout: 'comparison' },
      { title: 'Art direction', layout: 'dark', text: 'The identity board brings together the lettering, icon shapes and workshop colors. The presentation board shows how those choices extend into menus, tools and the order screens.', images: [projectImages.witch_game[4], projectImages.witch_game[8]] },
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
    cover: weddingDesktop,
    coverLayers: [{ src: 'assets/projects/wedding-rsvp/spring-meadow.webp', alt: 'Painted spring meadow', width: 1672, height: 941 }, weddingCouple, weddingMobile],
    state: 'Private invitation and host tools',
    deliverables: 'Responsive guest invitation, RSVP interface and host dashboard',
    heroImages: [weddingDesktop, weddingMobile],
    sections: [
      { title: 'Invitation first, logistics in reach', layout: 'feature', text: 'The guest experience brings event information, directions and the RSVP into one mobile-friendly flow. The form supports yes, no and maybe, along with guest counts when the invitation allows them.', flow: ['Open invitation', 'Review details', 'Choose attendance', 'Confirm response'], images: [weddingMobile, { src: 'images/wedding-demo/attendance-form.png', alt: 'Mobile RSVP form with attendance choices, party counts and optional notes', width: 452, height: 605, caption: 'Mobile attendance form from the local demo.' }], imageLayout: 'comparison' },
      { title: 'An illustrated identity', layout: 'full', text: 'The green landscape, painted clouds and small icons tie the invitation design to its digital version. The couple animation went through an expression study with gaze and smile changes. That version was reverted in favor of the original blink, keeping the movement brief on a page where guests need to read details and respond.', images: [projectImages.wedding[4], projectImages.wedding[3], projectImages.wedding[7]], imageLayout: 'bento', animation: 'wedding-blink' },
      { title: 'The host’s view', layout: 'technical', text: 'The dashboard separates invitation status from confirmed headcounts, so a tentative reply doesn’t inflate the total. As host tools expanded to include bulk actions, the table was revised so the rows scroll within it. The guest form and host tools use separate access controls.', images: [weddingDashboard, projectImages.wedding[8], projectImages.wedding[11]] },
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

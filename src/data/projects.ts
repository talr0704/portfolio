import { game } from './witchCraft.ts'
import { projectImages } from './projectImages.ts'
import { cookieSketches, popaRoomMotion } from './brandStudies.ts'

export type ImageAsset = { src: string; alt: string; width: number; height: number; caption?: string }
export type CaseSection = {
  paragraphs?: string[]
  placeholder?: string
  layout?: 'dark' | 'editorial' | 'full' | 'split' | 'feature' | 'character' | 'motion' | 'technical'
  chapter?: { id: string; label: string }
  animation?: 'wedding-blink'
  media?: { kind: 'video' | 'embed'; src: string; title: string; captions?: string; poster?: ImageAsset }
  title: string
  text: string
  typeSamples?: { family: string; weight: number; label: string; sample: string }[]
  subtitle?: string
  annotations?: { title: string; text: string }[]
  detailImages?: ImageAsset[]
  quote?: string
  link?: { url: string; label: string }
  items?: string[]
  flow?: string[]
  colors?: string[]
  images?: ImageAsset[]
  imageLayout?: 'comparison' | 'sequence' | 'showcase' | 'bento'
}
export const learningFilter = 'Instructional Design & Learning Development'
export const projectFilters = [learningFilter, 'Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Illustration & Game Art', 'Motion & Animation', 'Creative Development', 'Game Design'] as const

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

export const mindplayRunning: ImageAsset = {
  src: 'images/mindplay-code-showcase/running-project.png',
  alt: 'Python editor beside the running maze game and its score',
  width: 1916, height: 982,
  caption: 'Python code next to the running game in the output panel.',
}
export const mindplayAssets: ImageAsset = {
  src: 'images/mindplay-code-showcase/project-assets.png',
  alt: 'Project image library showing sprites alongside the game output',
  width: 1911, height: 972,
  caption: 'Project sprites sit alongside the live output.',
}
export const mindplayProjects: ImageAsset = {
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
const practiceHome = { src: 'practice-examples/home.png', width: 1221, height: 848, alt: 'Original coding practice platform with six learning paths' }
const weddingDesktop = {
  src: "rsvp/shots/desktop.webp", width: 1764, height: 1134, alt: "Illustrated desktop wedding invitation",
  caption: 'Original desktop invitation with a sample guest.',
}
const weddingMobile = {
  src: "rsvp/shots/mobile.webp", width: 546, height: 1148, alt: "Mobile wedding invitation with fictional guest details",
  caption: 'Original mobile invitation with a sample guest.',
}

export const projects: Project[] = [
  {
    id: 'mindplay-code',
    slug: 'mindplay-code',
    order: 1,
    featured: true,
    type: 'Professional · MindPlay',
    disciplines: ['Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Illustration & Game Art', 'Motion & Animation', 'Creative Development', learningFilter],
    role: 'End-to-end product design, learning experience, illustration and development',
    technologies: ["JavaScript", "HTML/CSS", "CodeMirror", "Skulpt", "Firebase"],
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
      { title: 'One workspace, different needs', text: 'Students needed to resume work without waiting for an instructor. Instructors needed to follow individual progress, and management needed visibility into how classes were progressing. I used feedback from instructors and students to refine the steps for finding, running and sharing work. A saved project gives an instructor something concrete to review with a learner.' },
      { title: 'Design Challenge', quote: 'How might we make programming feel like a creative playground rather than a complex technical task?', text: 'I designed the dashboard and workspace around a learner’s next action, from finding a project to seeing the result of a run.', items: ['Reduce unnecessary cognitive load', 'Make programming approachable', 'Simplify project organization', 'Encourage experimentation', 'Provide clear system feedback', 'Maintain an authentic coding experience'] },
      { title: 'Product Architecture', text: 'The dashboard is the starting point for managing projects. The coding workspace brings editing, execution and saving into the same flow.', flow: ['Sign In', 'Personal Dashboard', 'Create or Open Project', 'Coding Workspace', 'Run Code', 'Save or Continue'], items: ['Create folders', 'Organize projects', 'Import ZIP files', 'Download projects', 'Duplicate projects', 'Delete projects', 'Publish and share projects'] },
      { title: 'Design Exploration', chapter: { id: 'interface-and-workflows', label: 'Interface & workflows' }, text: 'I explored two ways to introduce the robot. One placed it at its coding desk below the sign-in button, leaving a clear path to the action. The other brought it alongside a more compact sign-in panel. These layouts use the same character to give different amounts of space to the welcome and the task.', images: [signIn, signInRounded, signInCompact], imageLayout: 'comparison' },
      { title: 'Project Management', text: 'The dashboard uses personal project cards and folders to make ongoing work easy to locate. Learners can create a project, import a ZIP, select existing work, and download or manage a project through its actions.', images: [mindplayProjects, dashboard, folders], imageLayout: 'showcase' },
      { title: 'Coding Workspace', text: 'The workspace keeps the editor and output together so learners can run code and see the result in context. File tabs and file management support multi-file projects, while saving, publishing, sharing and typography controls remain available as learners need them. A running maze game shows the relationship between the Python code, its sprites and the live output.', images: [mindplayRunning, mindplayAssets, workspace], imageLayout: 'bento' },
      { title: 'Components & System States', text: 'New project, ZIP upload and new folder dialogs give each task a focused interaction. Consistent save and cancel actions, distinct delete confirmation, and related project and folder cards help communicate both what an action does and what happens next.', images: [projectDialogs, folderDialogs], imageLayout: 'showcase' },
      { title: 'Visual Identity', chapter: { id: 'identity-and-motion', label: 'Identity & motion' }, text: 'Warm yellows and creams create an approachable atmosphere. Brighter colors give the brand room to play, while consistent interface styling keeps controls recognizable across the product.', colors: ['#FFF3C8','#FFFCF1','#FFD63E','#FBE180','#FFEFB3','#FFB882','#91C695','#1F65C8','#F20099','#BDA858','#EDE2B9','#FFE998'], images: [signIn] },
      { title: 'Character Design', layout: 'character', text: 'The robot gives the product a recurring character. Facial expressions, poses and a superhero cape carry its personality across brand variations. Contextual scenes, including its coding desk, place the character in the same creative activity as the learner.', images: [robotWave, robotStep], imageLayout: 'comparison' },
      { title: 'Motion Design', layout: 'motion', text: 'Animation preparation separated the head, body, arms, hands, cape and shoes so they could move independently. The desk, chair and laptop were prepared as separate elements for the coding scene.', images: [robotParts, robotFrames], imageLayout: 'showcase' },
      { title: 'From Design to Development', chapter: { id: 'development-and-outcome', label: 'Development & outcome' }, text: 'I set the product and learning requirements and designed the interface and mascot assets. I used AI-assisted development while implementing the browser workspace. Python files, the Run action and the output panel stay together so learners can see the result of each change.', layout: 'technical' },
      { title: 'Related learning resource', text: 'MindPlay also offers Python practice exercises for learners.', link: { url: 'https://www.mindplay.co.il/programming-python/practiceinpython', label: 'Explore Python Practice' } },
      { title: 'Final Outcome', text: 'I kept the first run simple for less confident learners while leaving file management, sharing and multi-file projects within reach for experienced students. Keeping the output beside the code also gives instructors and learners a shared view when discussing what changed.' },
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
    disciplines: ['Visual Identity', 'Illustration & Game Art', 'Motion & Animation', 'Creative Development', 'Game Design'],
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
      { title: 'Visual Style Guide', chapter: { id: 'visual-style-guide', label: 'Visual Style Guide' }, layout: 'character', text: 'This guide draws from the existing character sheets and game artwork. Start new characters with a rounded head, compact body and a silhouette that reads at game scale. Keep facial features aligned across expressions so a new eye or mouth can fit the same pose.', images: [projectImages.popa[21], projectImages.popa[20]], imageLayout: 'comparison' },
      { title: 'Line, color and modular details', layout: 'technical', text: 'Use warm, weighty outlines for the silhouette and lighter interior marks for details. The swatches sample the supplied artwork. Keep outfit layers aligned to the existing character pose so clothes and accessories can change without changing the body proportions.', colors: ['#EDB273', '#F6E1BE', '#5E9D91', '#9EBE88', '#624333', '#E29078'], images: [projectImages.popa[18], projectImages.popa[15]], imageLayout: 'comparison' },
      { title: 'Props and environments', layout: 'full', text: 'Carry the rounded contours and warm outlines into furniture and props. The room uses broad color areas behind smaller objects. New interactive items can follow the same scale and outline treatment while keeping their silhouettes easy to distinguish from the background.', images: [projectImages.popa[19], projectImages.popa[16]], imageLayout: 'comparison' },
      { title: 'Dress-up and styling', layout: 'feature', text: 'The closet organizes outfits as sets, with a dedicated view for choosing a look. The salon uses a before-and-after result to show what the player changed.', images: [projectImages.popa[13], projectImages.popa[18], projectImages.popa[1], projectImages.popa[2], projectImages.popa[3], projectImages.popa[14], projectImages.popa[15]], imageLayout: 'bento' },
      { title: 'Small actions, visible changes', layout: 'full', text: 'To make the garden feel like part of the world, the prototype moved watering and harvesting out of menus and into the illustrated scene. The player drags a watering can over the soil and later drags berries into a basket. The garden now has a repeatable harvest practice mode that leaves saved story progress intact.', images: [projectImages.popa[9], projectImages.popa[10], projectImages.popa[11], projectImages.popa[12]], imageLayout: 'comparison' },
      { title: 'From decorating to hatching', layout: 'feature', text: 'The egg activity moves from painting a surface to revealing the hatch. The screenshots show the variation in colors and patterns as well as the change in scale between the workspace and its close-up.', images: [projectImages.popa[4], projectImages.popa[8], projectImages.popa[5], projectImages.popa[6], projectImages.popa[7]], imageLayout: 'comparison' },
      { title: 'Editing motion inside the game', layout: 'technical', text: 'The animation workflow moved into the game scenes, where the illustrator can check placement against the actual scenery. A shared timeline keeps the authored frame still while it is being edited. One-shot playback then previews the motion in context, and the result can be exported as JSON.', images: [projectImages.popa[22]], media: popaRoomMotion },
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
    disciplines: ['Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Creative Development'],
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
    title: 'WitchCraft',
    subtitle: 'A Magical Candy-House Atelier',
    type: 'Personal project', metadata: { Format: 'Interactive browser game' },
    description: 'Read a witch’s clues, mix ingredients and build a 3D candy house to suit her taste.',
    role: 'Concept, game and UX design, UI, front-end development, systems integration, mobile adaptation and visual QA',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
    accent: '#362139',
    ink: '#FFF1D8',
    categories: ['Game Design', 'UX/UI', 'Creative Development'],
    disciplines: ['Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Illustration & Game Art', 'Game Design', 'Creative Development'],
    status: 'published',
    liveUrl: 'https://talr0704.github.io/witchCraft/',
    cover: game.finished,
    homepageCover: game.finished,
    coverLayers: [game.bakery, game.finished, game.order],
    heroImages: [game.finished],
    sections: [
      {
        title: 'The idea',
        chapter: { id: 'idea', label: 'The idea' },
        text: 'What kind of window would this witch love? I wanted that question to stay with the player from the moment she opens the order book until she sets the finished house on the bakery counter.',
        paragraphs: ['Each of the 17 commissions introduces a customer through a short story. The player has to read between the lines. Two bakers can follow the same clues and imagine different houses, and both get to hear what their customer thinks.'],
        images: [game.bakery, game.order], imageLayout: 'comparison',
      },
      {
        title: 'From order to feedback',
        chapter: { id: 'loop', label: 'Gameplay loop' },
        text: 'The bakery is home base. The book starts a commission, the door leads to the shop and the cauldron turns purchases into experiments. Each trip changes what the player can make at the workbench.',
        flow: ['Read the order', 'Buy ingredients', 'Mix at the cauldron', 'Build in 3D', 'Submit', 'Hear from the witch'],
      },
      {
        title: 'Building one decision at a time',
        chapter: { id: 'builder', label: 'House builder' },
        text: 'A tower can contain dozens of objects. Placing every trim piece would make the player repeat the same gesture, but revealing the whole castle at once would take away the pleasure of building it. I grouped parts into roughly 25 actions per house, varying the count with the model.',
        paragraphs: ['The player lays a base, raises walls and towers, then caps them with roofs. Windows and doors give the façade a rhythm. Chimneys, accessories and small finishing touches come last. Each action leaves a visible change.'],
        images: [game.base, game.walls, game.roofs, game.finished], imageLayout: 'comparison',
      },
      {
        title: 'Where should the next piece go?',
        text: 'Against patterned icing and bright walls, a broad highlight could hide the very edge the player needed to see. I kept the glow local and added quiet, non-flashing sparkles around the active point.',
        images: [game.target, game.windows], imageLayout: 'comparison',
        annotations: [
          { title: 'Keep the silhouette', text: 'The main walls and roofs preserve the identity of each house. Windows, doors and ornaments change its character through shape as well as colour.' },
          { title: 'Keep decorations grounded', text: 'Outdoor decorations need their own attachment points so they sit on the ground and leave nearby structural pieces intact.' },
        ],
      },
      {
        title: 'A second look before delivery',
        text: 'A fixed overhead camera made it hard to judge the front of the house. I moved the top view to a button so players can check the roof, then rotate back to the façade. Bounded zoom keeps small details within reach without losing the model.',
        images: [game.top, game.note], imageLayout: 'comparison',
      },
      {
        title: 'Leave room for a surprise',
        text: 'The order note stays available throughout construction. A missing required step stops delivery. A questionable choice of window goes through. The distinction matters because the customer’s reply is where the player learns how well she read the clues.',
        images: [game.feedback],
      },
      {
        title: 'One bag across the whole game',
        chapter: { id: 'world', label: 'Connected world' },
        text: 'Through the bakery door, a separate 2D shop lets the player inspect ingredients and crystals. Showing the price beside the amount already owned helps her decide whether to spend more before trying a recipe.',
        images: [game.shop, game.price], imageLayout: 'comparison',
      },
      {
        title: 'From a purchase to a building part',
        text: 'Back in the bakery, the cauldron opens a mixing game. Purchases are already in the bag. A successful combination unlocks a building part and records the discovery in the recipe book, so a lucky experiment becomes something the player can repeat for another witch.',
        images: [game.pot, game.mixing], imageLayout: 'comparison',
      },
      {
        title: 'Connecting the scenes',
        chapter: { id: 'systems', label: 'Technical decisions' },
        text: 'The illustrated shop needs readable cards. The Three.js workshop needs a camera and precise targets. I gave each activity its own space and kept the commission continuous across them.',
        annotations: [
          { title: 'Competing scenes', text: 'I load each activity when the player enters it through the bakery. The workshop does not have to keep rendering behind the shop.' },
          { title: 'Progress between visits', text: 'Shared inventory, order progress and design choices survive scene changes. Returning from the cauldron adds possibilities to the current build without resetting it.' },
          { title: 'Dense models', text: 'I grouped geometry by construction step and marked the next target locally. The player can see both where to act and what changed.' },
          { title: 'A second appearance', text: 'A lighter version of the finished house can sit on the bakery counter without loading the full construction scene and its controls.' },
        ],
      },
      {
        title: 'Making room on a phone',
        chapter: { id: 'mobile', label: 'Mobile' },
        text: 'Landscape gave the shop more horizontal space, but screenshot reviews still showed crowded cards, clipped dialogue and low contrast. I reworked card spacing, adjusted text contrast and moved the dialogue and exit button so the player could read an item and still leave the shop.',
        paragraphs: ['In the builder, open drawers and instruction cards competed with the house. I repositioned them and the action buttons, checking the layout again with the drawer open and the model zoomed in.'],
        placeholder: 'Mobile screenshot pending · Landscape builder with the drawer open',
      },
      {
        title: 'Character Exploration',
        chapter: { id: 'illustration-and-world', label: 'Characters' },
        subtitle: 'Contrasting silhouettes and expressive personalities.',
        text: 'Early character sketches explore contrasting body proportions, expressive facial features and distinctive silhouettes. Rounded, compact forms contrast with elongated, angular shapes to give the witches distinct personalities within the same world.',
        images: [cookieSketches.characters],
        annotations: [
          { title: 'Rounded & compact', text: 'On the left, round glasses, curled hair and a broad silhouette repeat the same circular shapes.' },
          { title: 'Elongated & angular', text: 'On the right, a tall pointed hat, narrow figure and longer limbs create a sharper silhouette.' },
        ],
      },
      {
        title: 'Costume Development',
        subtitle: 'Combining witchcraft with the identity of a craftswoman.',
        text: 'The costume exploration combines traditional witch imagery with the practical clothing of an artisan. Distinctive headwear, layered garments, functional aprons and crafting tools reinforce the character’s role within the workshop.',
        images: [cookieSketches.costume],
        detailImages: cookieSketches.costumeDetails,
      },
      {
        title: 'Architectural Exploration',
        text: 'I explored rooflines and house shapes from a pencil sketch through a silhouette study. Distinct outlines and recognizable components give the player meaningful choices during design and assembly.',
        images: [{ ...projectImages.witch_game[7], caption: 'Original Hand-drawn Sketch · Gingerbread house' }, projectImages.witch_game[3]],
        imageLayout: 'comparison',
      },
      {
        title: 'My contribution',
        chapter: { id: 'reflection', label: 'Reflection' },
        text: 'I developed the concept and game rules, drew the initial sketches and designed the interfaces. I worked with AI assistance on visual development, front-end implementation, asset integration and functional checks. I connected the activities and refined the mobile layouts through repeated visual reviews.',
        paragraphs: ['The most useful distinction I made was between a construction rule and a matter of taste. A roof needs a support. A window can be a gamble. Turning that distinction into interface cues, validation logic and a customer reply brought the visual design and the code together.'],
      },
      {
        title: 'Inside the atelier',
        chapter: { id: 'gallery', label: 'Gallery' },
        text: 'Follow the commission from the illustrated brief to the last biscuit on the roof and the customer’s reply.',
        images: [game.order, game.windows, game.roofDetail, game.feedback], imageLayout: 'comparison',
      },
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
    disciplines: ['Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Illustration & Game Art', 'Motion & Animation', 'Creative Development'],
    technologies: ['React', 'Vite', 'Firebase', 'Cloud Functions'],
    status: 'published',
    cover: weddingDesktop,
    coverLayers: [{ src: 'assets/projects/wedding-rsvp/spring-meadow.webp', alt: 'Painted spring meadow', width: 1672, height: 941 }, weddingCouple, weddingMobile],
    state: 'Private invitation and host tools',
    deliverables: 'Responsive guest invitation, RSVP interface and host dashboard',
    heroImages: [weddingDesktop, weddingMobile],
  },
  {
    id: 'instructor-onboarding', slug: 'instructor-onboarding', order: 0, featured: true,
    title: 'Building a Technical Instructor Enablement Program',
    type: 'Professional · MindPlay', status: 'published', accent: '#e6ebde',
    disciplines: [learningFilter], categories: ['Learning & Development', 'Instructional Design', 'Technical Training'],
    description: 'I independently designed, delivered and managed continuous training for 21–30 computer science students teaching programming to children, from onboarding through classroom practice and ongoing support.',
  },
  {
    id: 'teen-software-development', slug: 'teen-software-development', order: 1.1,
    title: 'From Code to Learning Experience',
    type: 'Professional · MindPlay', status: 'published', accent: '#dce5f0', featured: true,
    disciplines: [learningFilter, 'Creative Development', 'UI/UX & Product Design'],
    categories: ['Curriculum Development', 'Software Engineering', 'Learning Experience Design'],
    description: 'I independently built five applications and a year of project-based learning for approximately 70–80 students aged 12–16, supported by 10 instructors.',
    subtitle: 'I independently designed a year-long technology curriculum, built five working applications and created the lesson plans, visual explanations, coding exercises and instructor training for the entire program.',
    role: 'Sole curriculum designer and full-stack developer',
    metadata: { Duration: 'One academic year', Reach: 'Approximately 70–80 students aged 12–16', Delivery: '10 instructors · 5 software projects' },
    cover: {src:'curriculum/forecast.png',width:1232,height:876,alt:'Weather App forecast for Tel Aviv'},
    coverLayers: [{src:'curriculum/books.png',width:1487,height:916,alt:''},{src:'curriculum/forecast.png',width:1232,height:876,alt:''},{src:'curriculum/shirly.png',width:1913,height:1017,alt:''}],
  },
  {
    id: 'interactive-coding-exercises', slug: 'interactive-coding-exercises', order: 1.2,
    title: 'Interactive Coding Learning Experiences',
    type: 'Professional · MindPlay', status: 'published', accent: '#c8dbce',
    description: 'I built a standalone practice platform where young programmers could test an idea, see what happened and try again at their own pace.',
    categories: ['Instructional Design', 'Interaction Design', 'Learning Technologies', 'UI/UX Design', 'Frontend Development'],
    disciplines: [learningFilter, 'Creative Development', 'UI/UX & Product Design'],
    role: 'Learning Experience Designer & Developer — End-to-End Ownership',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Pyodide', 'Browser storage', 'Google Forms'],
    metadata: { Audience: 'Young programming learners, ages 8–16' },
    cover: practiceHome,
    coverLayers: [
      practiceHome,
      { src: 'practice-examples/fixed.png', width: 848, height: 578, alt: 'Python loop and its output from 1 to 5' },
    ],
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
    disciplines: ['Brand & Web Design', 'Visual Identity', 'Illustration & Game Art'],
    status: 'draft',
    collection: { kind: 'visual', items: [] },
  },
]

export const publishedProjects = projects
  .filter(project => project.status === 'published' && (!project.collection || project.collection.items.length > 0))
  .sort((a, b) => a.order - b.order)

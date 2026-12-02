import type { ImageAsset } from './projects'
import { projectImages } from './projectImages.ts'
import { cookieBrand } from './brandStudies.ts'

export const visualIntroduction = 'Beyond digital products, I create visual experiences that make ideas accessible, engaging and memorable. This collection brings together character design, illustrations, educational materials, print designs, creative campaigns and visual explorations developed across professional, independent and academic projects.'

export const visualCategories = ['Character Design', 'Illustration', 'Graphic Design', 'Brand & Web Design', 'Visual Identity', 'Print Design', 'UX/UI Design', 'Educational Design', 'Social Media', 'Campaign Design', 'Digital Design', 'Animation', 'Interactive Design'] as const

export const visualProjectTypes = ['Professional Work', 'Independent Projects', 'Personal Projects', 'Academic Projects'] as const
type VisualProjectType = typeof visualProjectTypes[number]
type VisualCategory = typeof visualCategories[number]
type VisualWork = ImageAsset & { categories: VisualCategory[] }
type VisualSeries = { title?: string; layout?: 'visual' | 'art-studies'; works: VisualWork[] }
type VisualCollection = {
  id: string
  title: string
  description: string
  context: string
  projectType: VisualProjectType
  client?: string
  tools?: string[]
  liveUrl?: string
  contribution: string
  cover?: VisualWork
  layout?: 'character' | 'screens' | 'poster'
  relatedProject?: string
  status?: 'draft'
  accent: string
  series: VisualSeries[]
}

function work(file: string, alt: string, width: number, height: number, ...categories: VisualCategory[]): VisualWork {
  return { src: `images/visual-playground/${file}.png`, alt, width, height, categories }
}

function study(file: string, alt: string, width: number, height: number, ...categories: VisualCategory[]): VisualWork {
  return { src: `images/selected-illustrations/${file}.webp`, alt, width, height, categories }
}

const jellyfish = study('jellyfish', 'Colorful jellyfish against a dark background', 1837, 1905, 'Illustration')

const robotTelephone = work('robot-telephone', 'MindPlay robot holding a yellow telephone handset', 581, 405, 'Character Design', 'Illustration')
const weeklyLoops = work('weekly-loops', 'Hebrew weekly concept poster explaining Python for and while loops', 491, 604, 'Educational Design', 'Illustration', 'Digital Design')
const campProjects = work('minecraft-camp-projects', 'Minecraft summer camp course page with three project cards', 1130, 796, 'Campaign Design', 'Digital Design', 'Educational Design', 'Brand & Web Design')

const collections: VisualCollection[] = [
  {
    id: 'mascot',
    title: 'MindPlay Mascot Universe',
    description: 'The same robot takes calls, sits down to code and puts on a new costume for themed learning activities.',
    context: 'Character illustration and brand communication',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#f9e9b9',
    series: [{ works: [
      robotTelephone,
      work('robot-expression', 'Close-up of the MindPlay robot’s smiling face', 303, 339, 'Character Design', 'Illustration'),
      work('robot-practice-indicator', 'MindPlay robot coding at a desk in a circular classroom practice badge', 390, 390, 'Illustration', 'Educational Design'),
      work('minecraft-robot-sheep', 'MindPlay robot next to a Minecraft sheep', 253, 337, 'Illustration', 'Campaign Design'),
      work('minecraft-robot-pickaxe', 'MindPlay robot holding a pickaxe on a block of grass', 192, 302, 'Illustration', 'Campaign Design'),
    ] }],
  },
  {
    id: 'educational',
    title: 'Making Coding Visual',
    description: 'Reference sheets pair a command with its explanation. Weekly concepts and activity indicators use examples and imagery to help learners find their next step.',
    context: 'Instructional and visual communication materials',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#dcebe5',
    series: [
      { title: 'Python loops and Scratch commands', works: [
        work('scratch-reference', 'Two Hebrew Scratch command reference sheets with color-coded blocks', 777, 532, 'Educational Design', 'Print Design'),
        weeklyLoops,
        work('loops-exploration', 'Two earlier notebook-style treatments of the same coding lesson', 750, 435, 'Educational Design', 'Digital Design'),
      ] },
          ],
  },
  {
    id: 'community',
    title: 'Social Media & Community Engagement',
    description: 'Six challenges use the same grid, typography and brand colors while changing the problem, from a Scratch motion block to a visual equation.',
    context: 'Programming riddles and logic puzzles for social media',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#e7dcf5',
    series: [{ works: [
      work('challenge-if-else', 'Hebrew programming riddle using a hat and umbrella to explain a conditional', 321, 327, 'Social Media', 'Campaign Design', 'Educational Design'),
      work('challenge-python-index', 'Python string indexing challenge with an illustrated cat wordmark', 321, 326, 'Social Media', 'Campaign Design', 'Educational Design'),
      work('challenge-scratch-motion', 'Scratch challenge asking which motion block moves the cat', 321, 324, 'Social Media', 'Campaign Design', 'Educational Design'),
      work('challenge-loop-riddle', 'Loop riddle with an illustrated infinity symbol', 321, 325, 'Social Media', 'Campaign Design', 'Educational Design'),
      work('challenge-visual-logic', 'Visual logic puzzle using mascot and game-character equations', 342, 325, 'Social Media', 'Campaign Design', 'Educational Design'),
      work('challenge-and-condition', 'Programming logic challenge illustrated with a locked double door', 321, 325, 'Social Media', 'Campaign Design', 'Educational Design'),
    ] }],
  },
  {
    id: 'campaigns',
    title: 'Passover Programming Challenge',
    description: 'Egyptian-themed artwork and a pharaoh version of the robot tie together the brief, landing page and winner announcement.',
    context: 'Seasonal programming challenge for MindPlay learners',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#f6e0cd',
    series: [{ works: [
      work('passover-challenge', 'Passover challenge landing page with a pharaoh robot and project instructions', 1010, 858, 'Campaign Design', 'Digital Design', 'Educational Design'),
      work('passover-intro-robot', 'Illustrated robot introducing the Passover challenge', 275, 307, 'Character Design', 'Illustration', 'Campaign Design'),
      work('passover-winner-banner', 'Passover winner announcement header with pyramids and a pharaoh robot', 1113, 357, 'Campaign Design', 'Digital Design', 'Graphic Design'),
    ] }],
  },
  {
    id: 'minecraft-camp',
    title: 'Minecraft Summer Camp',
    description: 'Project cards and an FAQ organize the camp information. The MindPlay robot appears with Minecraft-themed props and characters to connect the page to the course.',
    context: 'Summer camp landing page and campaign graphics',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI assistance. Minecraft imagery is used as a course theme.',
    accent: '#dce8ca',
    series: [{ works: [
      campProjects,
      work('minecraft-camp-faq', 'Minecraft summer camp FAQ with a themed robot and sheep', 740, 807, 'Campaign Design', 'Digital Design'),
    ] }],
  },
  {
    id: 'print',
    title: 'Print & Promotional Design',
    description: 'A course flyer turns the promotion into a word puzzle and includes a coupon. The Wall of Fame uses colorful frames reserved for student recognition.',
    context: 'Flyer, coupon and recognition-board designs',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#ffe9a1',
    series: [{ works: [
      work('puzzle-flyer', 'Yellow MindPlay course flyer with a word puzzle and illustrated coupon', 475, 636, 'Print Design', 'Campaign Design', 'Educational Design', 'Graphic Design'),
      work('wall-of-fame', 'MindPlay Wall of Fame layout with colorful frames and student names removed', 513, 634, 'Print Design', 'Educational Design'),
    ] }],
  },
  {
    id: 'digital',
    title: 'Digital & Marketing Design',
    description: 'Course information and calls to action use branded panels, clear headings and the MindPlay robot to guide readers through the page.',
    context: 'Course information and promotional website sections',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#d9e9ec',
    series: [{ works: [
      work('course-about', 'MindPlay course information section with a reclining robot illustration', 673, 322, 'Digital Design', 'Campaign Design'),
      work('course-call-to-action', 'Blue framed course call to action with a small MindPlay robot', 540, 370, 'Digital Design', 'Campaign Design'),
    ] }],
  },
  {
    id: 'brand-style-guides',
    title: 'Brand Guidelines & Style Guides',
    description: 'Selected identity studies show how a logo, palette, type treatment, iconography and interface components work together across formats.',
    context: 'Visual identity and design systems for game concepts',
    projectType: 'Personal Projects',
    contribution: 'Identity and art direction studies from The Cookie Atelier.',
    relatedProject: 'cookie-atelier',
    accent: '#e9dded',
    cover: { ...cookieBrand.variants, categories: ['Brand & Web Design', 'Visual Identity', 'Graphic Design'] },
    series: [
      { title: 'Color, type and applications', works: [
        { ...cookieBrand.type, categories: ['Brand & Web Design', 'Visual Identity', 'Graphic Design'] },
        { ...cookieBrand.appIcon, categories: ['Visual Identity', 'Illustration', 'Digital Design'] },
        { ...cookieBrand.ui, categories: ['Brand & Web Design', 'Visual Identity', 'UX/UI Design'] },
      ] },
    ],
  },
  {
    id: 'gamified-learning',
    title: 'Gamified Learning & Classroom Assets',
    description: 'A work-time indicator makes classroom transitions visible. A hidden-robot scene turns looking closely into a quick activity.',
    context: 'Visual aids for programming lessons',
    projectType: 'Professional Work',
    client: 'MindPlay',
    contribution: 'Visual design led by Tal Rozen with AI-assisted design and illustration workflows.',
    accent: '#f4e8c8',
    relatedProject: 'mindplay-code',
    series: [{ works: [
      work('classroom-robot-challenge', 'Illustrated classroom puzzle asking learners to find the MindPlay mascot', 875, 730, 'Illustration', 'Educational Design', 'Interactive Design'),
      work('classroom-work-timer', 'Circular classroom work-time badge with an hourglass', 367, 360, 'Educational Design', 'Illustration'),
    ] }],
  },
  {
    id: 'matchia',
    title: 'Matchia — Character Design',
    description: 'Matchia was a dating app that used AI to help people find a match. I drew on cyberpunk references for its futuristic setting and used warmer accent tones to suggest excitement and affection. The sketches and expression studies show how the character came together.',
    context: 'Main character for a launched dating application',
    projectType: 'Professional Work',
    contribution: 'I designed Matchia’s main character in Figma. The app screens show the character in context.',
    tools: ['Figma'],
    cover: work('matchia-character-states', 'Four expressions of Matchia’s purple-haired character', 400, 145, 'Character Design', 'Illustration'),
    accent: '#e9d9fb',
    layout: 'character',
    series: [{ works: [
      work('matchia-character-board', 'Pencil sketches, palette and purple character design explorations', 813, 389, 'Character Design', 'Illustration', 'Graphic Design'),
      work('matchia-in-app', 'Matchia application screen with its character above a message composer', 316, 623, 'Character Design', 'Illustration', 'Digital Design'),
    ] }],
  },
  {
    id: 'eat-e',
    title: 'Eat-E — Mobile UX/UI Concept',
    description: 'A food app imagined for an alien audience. The designs take a familiar food browsing flow through a moonlit welcome, sign-in, restaurant discovery and dish cards.',
    context: 'B.A. in Instructional Design & Learning Technologies · HIT',
    projectType: 'Academic Projects',
    contribution: 'I designed the mobile interface as an academic concept.',
    cover: work('eat-e-screens', 'Four Eat-E mobile mockups showing the welcome, sign-in, browsing and dish layouts', 1835, 857, 'UX/UI Design', 'Digital Design'),
    accent: '#e6e2fa',
    layout: 'screens',
    series: [{ works: [
      work('eat-e-entry', 'Eat-E welcome and login screens with a moon illustration', 905, 857, 'UX/UI Design', 'Digital Design'),
      work('eat-e-food-discovery', 'Two Eat-E browsing screens showing restaurants and illustrated dishes', 906, 857, 'UX/UI Design', 'Digital Design'),
    ] }],
  },
  {
    id: 'popa-visuals',
    title: 'Popa’s World — Characters & Wardrobe',
    description: 'Character expressions and modular outfit artwork for the illustrated browser-game prototype.',
    context: 'Visual development for an independent game prototype',
    projectType: 'Independent Projects',
    contribution: 'Independent game concept and creative direction by Tal Rozen.',
    relatedProject: 'popas-world',
    accent: '#f6e2cf',
    layout: 'character',
    series: [{ works: [
      { ...projectImages.popa[21], categories: ['Character Design', 'Illustration', 'Animation'] },
      { ...projectImages.popa[18], categories: ['Illustration', 'Interactive Design'] },
    ] }],
  },
  {
    id: 'amda',
    title: 'AMDA — Graduation Project',
    description: 'Our team developed a website for AMDA, an organization supporting people affected by dementia and Alzheimer’s disease. The graduation poster presents the caregiver-facing guides, illustrated scenarios and responsive website alongside the visual system.',
    context: 'Collaborative B.A. graduation project · HIT',
    projectType: 'Academic Projects',
    contribution: 'I designed the graduation poster and created its illustrations independently. Our team developed the website.',
    cover: work('amda-graduation-poster', 'HIT graduation poster for AMDA showing illustrated behavior scenarios and three website screens', 4503, 5282, 'Print Design', 'Graphic Design', 'UX/UI Design'),
    accent: '#dcebe5',
    layout: 'poster',
    series: [{ works: [
      work('amda-portrait-studies', 'Two illustrated portraits from the AMDA graduation project on coral backgrounds', 802, 1736, 'Illustration', 'Graphic Design', 'Character Design'),
    ] }],
  },
  {
    id: 'wedding-visuals',
    title: 'Wedding RSVP — Illustrated Details',
    description: 'Painted clouds and small illustrations used across the invitation and RSVP experience.',
    context: 'Illustration and visual design for a personal project',
    projectType: 'Personal Projects',
    contribution: 'Personal project by Tal Rozen.',
    relatedProject: 'wedding-experience',
    accent: '#e7ebd2',
    series: [{ works: [
      { ...projectImages.wedding[3], categories: ['Illustration', 'Graphic Design'] },
      { ...projectImages.wedding[7], categories: ['Illustration', 'Digital Design'] },
    ] }],
  },

  {
    id: 'selected-illustrations',
    title: 'Selected Illustrations & Art Studies',
    description: 'A selection of personal artwork exploring character design, traditional drawing, color, lighting and visual expression. These studies reflect the artistic foundations behind my digital design and interactive work.',
    context: 'Personal illustration and drawing studies',
    projectType: 'Personal Projects',
    contribution: 'Personal artwork by Tal Rozen.',
    accent: '#eee9e1',
    series: [
      { title: 'Color & light', layout: 'art-studies', works: [
        jellyfish,
        study('plant-light', 'Potted plant in a beam of warm light casting a long shadow', 1870, 1905, 'Illustration'),
        study('portrait', 'Grayscale portrait of a woman with dreadlocks', 1608, 1905, 'Illustration'),
      ] },
      { title: 'Character sketches', works: [
        study('male-character', 'Pencil study of a stylized man with angular features', 1231, 1905, 'Character Design', 'Illustration'),
        study('female-character', 'Pencil study of a stylized woman with swept hair', 1572, 1905, 'Character Design', 'Illustration'),
      ] },
      { title: 'Observational drawing', works: [
        study('frog-study', 'Realistic pencil drawing of a frog viewed from the side', 1905, 1245, 'Illustration'),
      ] },
    ],
  },

]

export const featuredVisualCollections = ['mascot', 'brand-style-guides', 'matchia', 'eat-e', 'amda', 'selected-illustrations']

export const visualCollections = collections.filter(collection => collection.status !== 'draft')

export const visualHighlights = ['mascot', 'brand-style-guides', 'matchia', 'amda'].flatMap(id => {
  const collection = visualCollections.find(item => item.id === id)
  if (!collection) return []
  const image = collection.cover ?? collection.series[0].works[0]
  return [{ collectionId: collection.id, title: collection.title, image, accent: collection.accent }]
})

const marketingPreviews = ['puzzle-flyer', 'passover-winner-banner', 'minecraft-camp-projects']
export const printMarketingHighlights = marketingPreviews.flatMap(id =>
  visualCollections.flatMap(collection => collection.series.flatMap(series =>
    series.works.filter(work => work.src.endsWith(`/${id}.png`)),
  )),
)

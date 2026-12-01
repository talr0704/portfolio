import type { ImageAsset } from './projects'

export const visualIntroduction = 'Beyond digital products, I create visual experiences that make ideas accessible, engaging and memorable. This collection brings together educational materials, character illustrations, print designs and creative campaigns developed primarily during my work at MindPlay.'

export const visualCategories = ['Illustration', 'Print Design', 'Educational Design', 'Social Media', 'Campaigns', 'Digital Design'] as const

type VisualCategory = typeof visualCategories[number]
type VisualWork = ImageAsset & { categories: VisualCategory[] }
type VisualSeries = { title?: string; works: VisualWork[] }
type VisualCollection = {
  id: string
  title: string
  description: string
  context: string
  accent: string
  series: VisualSeries[]
}

function work(file: string, alt: string, width: number, height: number, ...categories: VisualCategory[]): VisualWork {
  return { src: `images/visual-playground/${file}.png`, alt, width, height, categories }
}

const robotTelephone = work('robot-telephone', 'MindPlay robot holding a yellow telephone handset', 581, 405, 'Illustration')
const weeklyLoops = work('weekly-loops', 'Hebrew weekly concept poster explaining Python for and while loops', 491, 604, 'Educational Design', 'Illustration', 'Digital Design')
const campProjects = work('minecraft-camp-projects', 'Minecraft summer camp course page with three project cards', 1130, 796, 'Campaigns', 'Digital Design', 'Educational Design')

export const visualCollections: VisualCollection[] = [
  {
    id: 'mascot',
    title: 'MindPlay Mascot Universe',
    description: 'The same robot takes calls, sits down to code and puts on a new costume for themed learning activities.',
    context: 'Character illustration and brand communication',
    accent: '#f9e9b9',
    series: [{ works: [
      robotTelephone,
      work('robot-expression', 'Close-up of the MindPlay robot’s smiling face', 303, 339, 'Illustration'),
      work('robot-practice-indicator', 'MindPlay robot coding at a desk in a circular classroom practice badge', 390, 390, 'Illustration', 'Educational Design'),
      work('minecraft-robot-sheep', 'MindPlay robot next to a Minecraft sheep', 253, 337, 'Illustration', 'Campaigns'),
      work('minecraft-robot-pickaxe', 'MindPlay robot holding a pickaxe on a block of grass', 192, 302, 'Illustration', 'Campaigns'),
    ] }],
  },
  {
    id: 'educational',
    title: 'Making Coding Visual',
    description: 'Reference sheets pair a command with its explanation. Weekly concepts and activity indicators use examples and imagery to help learners find their next step.',
    context: 'Instructional and visual communication materials',
    accent: '#dcebe5',
    series: [
      { title: 'Python loops and Scratch commands', works: [
        work('scratch-reference', 'Two Hebrew Scratch command reference sheets with color-coded blocks', 777, 532, 'Educational Design', 'Print Design'),
        weeklyLoops,
        work('loops-exploration', 'Two earlier notebook-style treatments of the same coding lesson', 750, 435, 'Educational Design', 'Digital Design'),
      ] },
      { title: 'Classroom cues and activities', works: [
        work('classroom-robot-challenge', 'Illustrated classroom puzzle asking learners to find the MindPlay mascot', 875, 730, 'Illustration', 'Educational Design', 'Digital Design'),
        work('classroom-work-timer', 'Circular classroom work-time badge with an hourglass', 367, 360, 'Educational Design', 'Illustration'),
      ] },
    ],
  },
  {
    id: 'community',
    title: 'Social Media & Community Engagement',
    description: 'Six challenges use the same grid, typography and brand colors while changing the problem, from a Scratch motion block to a visual equation.',
    context: 'Programming riddles and logic puzzles for social media',
    accent: '#e7dcf5',
    series: [{ works: [
      work('challenge-if-else', 'Hebrew programming riddle using a hat and umbrella to explain a conditional', 321, 327, 'Social Media', 'Campaigns', 'Educational Design'),
      work('challenge-python-index', 'Python string indexing challenge with an illustrated cat wordmark', 321, 326, 'Social Media', 'Campaigns', 'Educational Design'),
      work('challenge-scratch-motion', 'Scratch challenge asking which motion block moves the cat', 321, 324, 'Social Media', 'Campaigns', 'Educational Design'),
      work('challenge-loop-riddle', 'Loop riddle with an illustrated infinity symbol', 321, 325, 'Social Media', 'Campaigns', 'Educational Design'),
      work('challenge-visual-logic', 'Visual logic puzzle using mascot and game-character equations', 342, 325, 'Social Media', 'Campaigns', 'Educational Design'),
      work('challenge-and-condition', 'Programming logic challenge illustrated with a locked double door', 321, 325, 'Social Media', 'Campaigns', 'Educational Design'),
    ] }],
  },
  {
    id: 'campaigns',
    title: 'Seasonal Campaigns',
    description: 'Themed artwork carries each campaign across its landing pages and supporting graphics.',
    context: 'Seasonal programming challenges and course promotion',
    accent: '#f6e0cd',
    series: [
      { title: 'Passover programming challenge', works: [
        work('passover-challenge', 'Passover challenge landing page with a pharaoh robot and project instructions', 1010, 858, 'Campaigns', 'Digital Design', 'Educational Design'),
        work('passover-intro-robot', 'Illustrated robot introducing the Passover challenge', 275, 307, 'Illustration', 'Campaigns'),
        work('passover-winner-banner', 'Passover winner announcement header with pyramids and a pharaoh robot', 1113, 357, 'Campaigns', 'Digital Design'),
      ] },
      { title: 'Minecraft summer camp', works: [
        campProjects,
        work('minecraft-camp-faq', 'Minecraft summer camp FAQ with a themed robot and sheep', 740, 807, 'Campaigns', 'Digital Design'),
      ] },
    ],
  },
  {
    id: 'print',
    title: 'Print & Promotional Design',
    description: 'A course flyer turns the promotion into a word puzzle and includes a coupon. The Wall of Fame uses colorful frames reserved for student recognition.',
    context: 'Flyer, coupon and recognition-board designs',
    accent: '#ffe9a1',
    series: [{ works: [
      work('puzzle-flyer', 'Yellow MindPlay course flyer with a word puzzle and illustrated coupon', 475, 636, 'Print Design', 'Campaigns', 'Educational Design'),
      work('wall-of-fame', 'MindPlay Wall of Fame layout with colorful frames and student names removed', 513, 634, 'Print Design', 'Educational Design'),
    ] }],
  },
  {
    id: 'digital',
    title: 'Digital & Marketing Design',
    description: 'Course information and calls to action use branded panels, clear headings and the MindPlay robot to guide readers through the page.',
    context: 'Course information and promotional website sections',
    accent: '#d9e9ec',
    series: [{ works: [
      work('course-about', 'MindPlay course information section with a reclining robot illustration', 673, 322, 'Digital Design', 'Campaigns'),
      work('course-call-to-action', 'Blue framed course call to action with a small MindPlay robot', 540, 370, 'Digital Design', 'Campaigns'),
    ] }],
  },
]

export const visualHighlights = [
  { collectionId: 'mascot', title: 'MindPlay Mascot Universe', image: robotTelephone, accent: '#f9e9b9' },
  { collectionId: 'educational', title: 'Making Coding Visual', image: weeklyLoops, accent: '#dcebe5' },
  { collectionId: 'campaigns', title: 'Seasonal Campaigns', image: campProjects, accent: '#f6e0cd' },
]

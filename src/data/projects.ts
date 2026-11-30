export type ImageAsset = { src: string; alt: string; width: number; height: number; caption?: string }
export type CaseSection = {
  title: string
  text: string
  quote?: string
  items?: string[]
  flow?: string[]
  colors?: string[]
  images?: ImageAsset[]
  imageLayout?: 'comparison' | 'sequence' | 'showcase'
}
export type Project = {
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

export const projects: Project[] = [
  {
    slug: 'mindplay-code',
    title: 'MindPlay Code',
    description: 'A playful coding platform that helps young learners write, run and organize their own projects.',
    subtitle: 'Making coding accessible, playful and intuitive.',
    accent: '#FBE180',
    ink: '#293121',
    categories: ['Product Design', 'EdTech', 'Creative Development'],
    status: 'published',
    heroImages: [],
    metadata: {
      Industry: 'EdTech',
      Platform: 'Web Application',
      Role: 'Product Designer & Developer',
      Scope: 'End-to-End Product',
    },
    sections: [
      { title: 'Overview', text: 'MindPlay Code gives young learners a focused place to learn, write, run and manage code. The project connects learning experience design with the decisions that shape the product, from organizing a first project to seeing what a line of code does.' },
      { title: 'Design Challenge', quote: 'How might we make programming feel like a creative playground rather than a complex technical task?', text: 'These objectives guided the design of the dashboard and workspace.', items: ['Reduce unnecessary cognitive load', 'Make programming approachable', 'Simplify project organization', 'Encourage experimentation', 'Provide clear system feedback', 'Maintain an authentic coding experience'] },
      { title: 'Product Architecture', text: 'The dashboard is the starting point for managing projects. The coding workspace brings editing, execution and saving into the same flow.', flow: ['Sign In', 'Personal Dashboard', 'Create or Open Project', 'Coding Workspace', 'Run Code', 'Save or Continue'], items: ['Create folders', 'Organize projects', 'Import ZIP files', 'Download projects', 'Duplicate projects', 'Delete projects', 'Publish and share projects'] },
      { title: 'Design Exploration', text: 'The login explorations considered minimal backgrounds and warm yellow gradients, different mascot placements, and changes to the styling of the authentication component. The design question was how to introduce the playful identity while keeping sign-in easy to find.', images: [], imageLayout: 'comparison' },
      { title: 'Project Management', text: 'The dashboard uses personal project cards and folders to make ongoing work easy to locate. Learners can create a project, import a ZIP, select existing work, and download or manage a project through its actions.', images: [], imageLayout: 'showcase' },
      { title: 'Coding Workspace', text: 'The workspace keeps the editor and output together so learners can run code and see the result in context. File tabs and file management support multi-file projects, while saving, publishing, sharing and typography controls remain available as learners need them.', images: [], imageLayout: 'showcase' },
      { title: 'Components & System States', text: 'New project, ZIP upload and new folder dialogs give each task a focused interaction. Consistent save and cancel actions, distinct delete confirmation, and related project and folder cards help communicate both what an action does and what happens next.', images: [], imageLayout: 'showcase' },
      { title: 'Visual Identity', text: 'Warm yellows and creams create an approachable atmosphere. Brighter colors give the brand room to play, while consistent interface styling keeps controls recognizable across the product.', colors: ['#FFF3C8','#FFFCF1','#FFD63E','#FBE180','#FFEFB3','#FFB882','#91C695','#1F65C8','#F20099','#BDA858','#EDE2B9','#FFE998'], images: [] },
      { title: 'Character Design', text: 'The robot gives the product a recurring character. Facial expressions, poses and a superhero cape carry its personality across brand variations. Contextual scenes, including its coding desk, place the character in the same creative activity as the learner.', images: [], imageLayout: 'showcase' },
      { title: 'Motion Design', text: 'Animation preparation separated the head, body, arms, hands, cape and shoes so they could move independently. The desk, chair and laptop were prepared as separate elements for the coding scene.', images: [], imageLayout: 'sequence' },
      { title: 'From Design to Development', text: 'Figma supported interface and interaction design. JavaScript, HTML and CSS brought those decisions into the web application. Firebase and Google Authentication supported the product, while the Python coding environment gave learners a way to write and run code.', items: ['Figma', 'JavaScript', 'HTML', 'CSS', 'Firebase', 'Google Authentication', 'Python coding environment'] },
      { title: 'Final Outcome', quote: 'Design meets technology.', text: 'MindPlay Code brings visual storytelling, interface design, learning experience design and software development together in one educational product.' },
    ],
  },
  { slug: 'popas-world', title: "Popa’s World", description: 'A cozy interactive game combining character design, illustration, animation, game mechanics and creative development.', accent: '#E8D7EB', categories: ['Game Design'], status: 'draft' },
  { slug: 'ai-scam-detective', title: 'AI Scam Detective', description: 'An educational AI and machine learning experience introducing students to classification and scam detection.', accent: '#DDE5D5', categories: ['Learning Experience'], status: 'draft' },
  { slug: 'wedding-experience', title: 'Interactive Wedding Experience', description: 'An illustrated RSVP website with animations, guest management and interactive experiences.', accent: '#F3DED4', categories: ['Creative Development'], status: 'draft' },
]

export const publishedProjects = projects.filter(project => project.status === 'published')

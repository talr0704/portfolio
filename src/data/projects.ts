import { cookieAtelier } from './cookieAtelier.ts'
import { projectImages } from './projectImages.ts'
import { cookieBrand, cookieSketches, popaRoomMotion } from './brandStudies.ts'

export type ImageAsset = { src: string; alt: string; width: number; height: number; caption?: string }
export type CaseSection = {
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
    disciplines: ['Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Illustration & Game Art', 'Motion & Animation', 'Creative Development', learningFilter],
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
    title: 'The Cookie Atelier',
    subtitle: 'A gingerbread workshop with a little witchcraft.',
    type: 'Personal project',
    description: 'A cozy browser-based crafting prototype about building bespoke candy houses for witches.',
    overview: 'I defined the game concept and player-facing rules, drew the original concept sketches, and led art and interaction iterations. I supplied customer artwork and evaluated the prototype. I used AI assistance for visualization, implementation, asset integration and functional checks.',
    accent: '#362139',
    ink: '#FFF1D8',
    categories: ['Game Design', 'Art Direction', 'Visual Design'],
    disciplines: ['Brand & Web Design', 'Visual Identity', 'UI/UX & Product Design', 'Illustration & Game Art', 'Game Design'],
    status: 'published',
    cover: projectImages.witch_game[6],
    homepageCover: projectImages.witch_game[6],
    coverLayers: [projectImages.witch_game[6], projectImages.witch_game[2], projectImages.witch_game[5]],
    state: 'Playable browser prototype',
    deliverables: 'A prototype order loop, interaction studies, character and environment design',
    heroImages: [cookieAtelier.atelier],
    sections: [
      {
        title: 'A Candy-House Commission',
        chapter: { id: 'concept-development', label: 'Gameplay loop' },
        text: 'Play as Violet, a witch baker, and turn an illustrated request into a candy house. The V31 prototype connects ten commissions to seven base designs. The house and checklist give players a clear goal while the decoration leaves room for their own composition.',
        flow: ['Read a letter', 'Assemble', 'Decorate', 'Check and deliver', 'Earn coins'],
        images: [cookieAtelier.orderBook, cookieAtelier.placement],
        imageLayout: 'comparison',
      },
      {
        title: 'Guided Assembly and Freeform Decoration',
        text: 'Walls and roofs snap to predefined connections. The placement guide shows where an eligible piece goes, and undo lets players recover from mistakes. On eligible roofs, players place cookies and pipe icing by hand. Delivery checks the requested parts and decoration, records a completion ID locally, and awards coins once.',
        images: [cookieAtelier.cottage],
      },
      {
        title: 'Characters Through Correspondence',
        chapter: { id: 'correspondence', label: 'Correspondence' },
        text: 'I chose illustrated letters as the customer communication channel. Portraits and short requests give each witch a voice, and material preferences give that voice a purpose during crafting. Numerical preference scoring, paid premium materials and relationship progression are planned.',
        images: [cookieAtelier.toymaker],
      },
      {
        title: 'Making the Next Action Visible',
        chapter: { id: 'interaction-iteration', label: 'Interaction iteration' },
        text: 'Creator feedback drove the move from pale yellow to turquoise and then to a translucent pink placement guide. Mouse targeting distinguishes neighboring drawer fronts, with a proximity fallback for Space. I also increased Violet’s target height from 1.75 to 2.10 scene units after reviewing her scale beside the fixtures.',
        images: [cookieAtelier.scaleBefore, cookieAtelier.scaleAfter],
        imageLayout: 'comparison',
      },
      {
        title: 'Geometry and Validation',
        chapter: { id: 'technical-design', label: 'Technical design' },
        text: 'The Three.js prototype uses reusable GLB assets and instanced layouts. A historical same-view shelf comparison went from 4,032 to 2,052 rendered triangles at four draw calls in both views. Violet’s runtime export went from 147,042 to 22,056 raw triangles. Archived Chromium checks covered movement, drawer targeting, portrait loading and delivery persistence. The delivery smoke test set build state through instrumentation. Physical-device frame rates and independent playtesting remain open.',
        images: [cookieAtelier.geometry],
      },
      {
        title: 'Art Direction: Sweet & Wicked',
        chapter: { id: 'brand-identity', label: 'Art direction' },
        text: 'Icing edges and warm bakery lighting make the workshop inviting. Crooked silhouettes, crescent motifs and violet shadows give it a mischievous side. Dark plum and chocolate ground the palette, with caramel and vanilla for lettering and baked surfaces.',
        colors: ['#302036', '#67412D', '#777D43', '#CB9048', '#F1DCC0', '#9262A2'],
      },
      {
        title: 'Typography',
        typeSamples: [
          { family: 'Berkshire Swash', weight: 400, label: 'Regular · Display headings', sample: 'Sweet & Wicked' },
          { family: 'Nunito', weight: 400, label: 'Regular · Body text', sample: 'Build a gingerbread house from scratch.' },
          { family: 'Nunito', weight: 600, label: 'SemiBold · Captions', sample: 'Vanilla icing and candied windows' },
          { family: 'Nunito', weight: 700, label: 'Bold · Interface labels', sample: 'Choose your house shape' },
          { family: 'Nunito', weight: 800, label: 'ExtraBold · Buttons and numbers', sample: 'Complete order · 250' },
        ],
        text: 'Berkshire Swash Regular gives display headings a storybook character. Nunito Regular supports reading, SemiBold serves captions and annotations, Bold identifies functional labels, and ExtraBold emphasizes buttons and numbers. The logo uses custom hand-drawn lettering.',
      },
      {
        title: 'Logo Exploration',
        subtitle: 'From hand-drawn lettering to a distinctive visual identity.',
        text: 'The visual identity began with hand-drawn lettering and two complementary logo concepts: an expressive wordmark and an ornamental workshop sign. Irregular letterforms, pointed details and organic curves reflect the handcrafted and mischievous nature of the game.',
        images: [cookieSketches.logo],
        annotations: [
          { title: 'Concept A — Expressive Wordmark', text: 'The upper sketch lets the irregular lettering carry the identity.' },
          { title: 'Concept B — Workshop Sign', text: 'The lower sketch frames the lettering within an ornamental hanging sign.' },
        ],
      },
      {
        title: 'Logo Development',
        text: 'The identity board compares hanging signs, cottages and decorative frames. The developed system includes a detailed sign for larger placements, a one-color version for simpler applications and a cottage symbol for small formats.',
        images: [cookieBrand.exploration, cookieBrand.variants, cookieBrand.logo],
        imageLayout: 'bento',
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
        title: 'Facial Proportion Study',
        text: 'An earlier character study used annotated feedback on the skull, eye sockets, cheeks and jaw. A browser preview tested transfer of a Blender-derived head mesh.',
        images: [cookieAtelier.faceMarkup, cookieAtelier.headSculpt],
        imageLayout: 'comparison',
      },
      {
        title: 'Character Look Development',
        text: 'The presentation board explores how the exaggerated silhouettes and expressions carry into color and rendered treatments. Warm edge lighting and frosting-like curves connect the characters to the workshop materials.',
        images: [{ ...cookieBrand.illustration, caption: 'AI-assisted Visual Development · Character treatments and customer lineup' }],
      },
      {
        title: 'Architectural Exploration',
        text: 'I explored rooflines and house shapes from a pencil sketch through a silhouette study. Distinct outlines and recognizable components give the player meaningful choices during design and assembly.',
        images: [{ ...projectImages.witch_game[7], caption: 'Original Hand-drawn Sketch · Gingerbread house' }, projectImages.witch_game[3]],
        imageLayout: 'comparison',
      },
      {
        title: 'Environment Design',
        chapter: { id: 'environment-design', label: 'Environment' },
        text: 'The original workshop sketch establishes the worktable, window and shelving. A second sketch explores the witch at the counter. The development board follows the layout through a spatial blockout to the illuminated workshop, with the worktable as the focal point.',
        images: [
          { ...projectImages.witch_game[0], caption: 'Original Hand-drawn Sketch · Workshop interior' },
          { ...projectImages.witch_game[1], caption: 'Original Hand-drawn Sketch · Witch at the workshop counter' },
          { ...cookieBrand.environment, caption: 'Spatial blockout, environment concept and AI-assisted 3D Visualization' },
        ],
        imageLayout: 'bento',
      },
      {
        title: 'Game Assets',
        text: 'Baking tools, roof parts and rewards use distinct silhouettes so they read as interface choices and as pieces of the same world. The cottage and crescent also carry the identity at icon size.',
        images: [cookieBrand.icons, cookieBrand.appIcon],
        imageLayout: 'comparison',
      },
      {
        title: 'Early Interface Concepts',
        chapter: { id: 'interface-and-outcome', label: 'Interface concepts' },
        text: 'These early interface concepts explore piece selection, assembly and the finished order reveal.',
        images: [
          { ...projectImages.witch_game[6], caption: 'Design studio concept · House and material choices' },
          { ...projectImages.witch_game[5], caption: 'Assembly concept · Component tray and work surface' },
          { ...projectImages.witch_game[2], caption: 'Delivery concept · Finished candy house' },
        ],
      },
      {
        title: 'UI Design System',
        text: 'The interface carries the workshop’s palette and ornamental edges into buttons, navigation icons, counters and order cards. The full identity and presentation boards show how those components fit the wider visual system.',
        images: [cookieBrand.ui, projectImages.witch_game[4], projectImages.witch_game[8]],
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
    sections: [
      { title: 'Invitation first, logistics in reach', layout: 'feature', text: 'The guest experience brings event information, directions and the RSVP into one mobile-friendly flow. The form supports yes, no and maybe, along with guest counts when the invitation allows them.', flow: ['Open invitation', 'Review details', 'Choose attendance', 'Confirm response'], images: [weddingMobile, { src: 'images/wedding-demo/attendance-form.png', alt: 'Mobile RSVP form with attendance choices, party counts and optional notes', width: 452, height: 605, caption: 'Mobile attendance form from the local demo.' }], imageLayout: 'comparison' },
      { title: 'An illustrated identity', layout: 'full', text: 'The green landscape, painted clouds and small icons tie the invitation design to its digital version. The couple animation went through an expression study with gaze and smile changes. That version was reverted in favor of the original blink, keeping the movement brief on a page where guests need to read details and respond.', images: [projectImages.wedding[4], projectImages.wedding[3], projectImages.wedding[7]], imageLayout: 'bento', animation: 'wedding-blink' },
      { title: 'The host’s view', layout: 'technical', text: 'The dashboard separates invitation status from confirmed headcounts, so a tentative reply doesn’t inflate the total. As host tools expanded to include bulk actions, the table was revised so the rows scroll within it. The guest form and host tools use separate access controls.', images: [weddingDashboard, projectImages.wedding[8], projectImages.wedding[11]] },
    ],
  },
  {
    id: 'instructor-onboarding', slug: 'instructor-onboarding', order: 0, featured: true,
    title: 'Instructor Onboarding & Training Redesign',
    type: 'Professional · MindPlay', status: 'published', accent: '#dce6d3',
    disciplines: [learningFilter], categories: ['Instructional Design', 'Technical Training'],
    description: 'Helping new instructors explain technical concepts to children through recorded demonstrations, visual lesson plans and teaching practice.',
    role: 'Needs analysis, instructional strategy, content and visual design, training delivery and evaluation',
    deliverables: 'Explanation framework, recorded demonstrations, lesson plans and readiness tasks',
    metadata: { Audience: 'New technical instructors' },
    sections: [
      { title: 'The gap between knowing and teaching', text: 'New instructors could look up what a lesson covered. What they needed to see was how to explain it to a child. Recurring questions exposed two gaps in onboarding — too few teaching demonstrations and no shared structure for explanations.' },
      { title: 'Make the teaching visible', text: 'I developed a reusable explanation framework and recorded demonstrations so instructors could hear how a technical idea unfolds in a lesson. I paired practical examples with visual lesson plans that instructors could scan while teaching.', flow: ['Watch a demonstration', 'Review the lesson plan', 'Practice explaining', 'Check readiness'] },
      { title: 'Check readiness through practice', text: 'I used practical tasks to assess how prepared instructors were to teach. After delivery, I revisited the guidance whenever several instructors asked the same question. Those questions helped me decide where an example would be more useful than another paragraph.' },
      { title: 'What changed', text: 'Instructors gave positive feedback, lessons ran more smoothly and teaching resources became more consistent. Internal data also showed encouraging student retention trends. The data could not isolate the effect of onboarding on retention.' },
    ],
  },
  {
    id: 'teen-software-development', slug: 'teen-software-development', order: 1.1,
    title: 'From Code to Learning Experience',
    type: 'Professional · MindPlay', status: 'published', accent: '#dce5f0', featured: true,
    disciplines: [learningFilter, 'Creative Development', 'UI/UX & Product Design'],
    categories: ['Curriculum Development', 'Software Engineering', 'Learning Experience Design'],
    description: 'I independently built five applications and a year of project-based learning for approximately 70–80 students aged 12–16, supported by 10 instructors.',
    subtitle: 'End-to-end development of an advanced technology curriculum',
    role: 'Sole curriculum designer and full-stack developer',
    metadata: { Duration: 'One academic year', Reach: 'Approximately 70–80 students aged 12–16', Delivery: '10 instructors · 5 software projects' },
    cover: {src:'curriculum/3.png',width:1280,height:850,alt:'Weather App city and forecast selector'},
    coverLayers: [1,3,5].map(i => ({src:`curriculum/${i}.png`,width:1280,height:i===5?1030:850,alt:''})),
    overview: 'How can a teenager who has just learned to write a condition understand a machine learning model? I designed the third year at MindPlay around five working applications. Students start by writing rules for movie recommendations and finish by exploring how a classifier learns rules from examples.',
  },
  {
    id: 'interactive-coding-exercises', slug: 'interactive-coding-exercises', order: 1.2,
    title: 'Interactive Coding Learning Experiences',
    type: 'Professional · MindPlay', status: 'published', accent: '#ffe4bd',
    description: 'Self-paced programming practice with difficulty levels, immediate feedback and a record of each attempt.',
    categories: ['Learning Technologies', 'UX/UI', 'AI-Assisted Development'],
    disciplines: [learningFilter, 'Creative Development', 'UI/UX & Product Design'],
    liveUrl: 'https://www.mindplay.co.il/programming-python/practiceinpython',
    role: 'Learning design, interaction design and AI-assisted development',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Google Forms'],
    metadata: { Audience: 'Students practicing programming independently' },
    sections: [
      { title: 'Practice without waiting for help', text: 'When students work at different speeds, a single exercise can leave some stuck and others ready to move on. I organized practice by difficulty and placed feedback directly after each attempt so learners can adjust their approach independently.', flow: ['Choose a level', 'Try a task', 'Check feedback', 'Revise', 'Review progress'] },
      { title: 'How feedback works', text: 'In the English practice section, predefined rules check responses and give immediate feedback. I used AI to assist development. No language model generates the feedback learners see.' },
      { title: 'Inside the movie recommendation lab', text: 'I designed seven questions around a browser simulation of a Flask application. Learners match concepts, complete code, inspect JSON and choose movies that satisfy a filter. They must answer correctly to advance, while only a correct first attempt earns a point.', items: ['Architecture', 'HTML forms', 'POST', 'request.form', 'JSON', 'Python filtering', 'Debugging'] },
      { title: 'What the score leaves out', text: 'The review shows correct and incorrect attempts alongside expected answers. A learner who retries successfully can see where their reasoning changed. Progress stays in the browser, and students can review and submit their results to the instructor through Google Forms.', link: { url: 'https://github.com/talr0704/web-mindplay-learn-code', label: 'Explore the source on GitHub' } },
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

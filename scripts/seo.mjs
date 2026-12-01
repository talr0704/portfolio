import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { profile } from '../src/data/profile.ts'
import { publishedProjects } from '../src/data/projects.ts'
import { visualCollections, visualHighlights, visualIntroduction } from '../src/data/visualPlayground.ts'

const output = resolve('dist')
const shell = await readFile(resolve(output, 'index.html'), 'utf8')
const site = process.env.SITE_URL?.replace(/\/+$/, '')
const routes = [
  ['', `${profile.name} — ${profile.title}`, profile.introduction],
  ['work', 'Work — Tal Rozen', 'Selected product design, learning experience design and creative development work by Tal Rozen.'],
  ['visual-playground', 'Visual Playground — Tal Rozen', visualIntroduction, visualHighlights[0].image.src],
  ['about', 'About — Tal Rozen', profile.introduction],
  ['contact', 'Contact — Tal Rozen', 'Get in touch with Tal Rozen about product design, creative development and learning experiences.'],
  ...publishedProjects.map(project => [`work/${project.slug}`, `${project.title} — ${profile.name}`, project.description, project.cover?.src]),
]

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function pageMarkup(title, description, extra = '') {
  return shell
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]+/, (_, prefix) => prefix + escape(description))
    .replace(/(<meta property="og:title" content=")[^"]+/, (_, prefix) => prefix + escape(title))
    .replace(/(<meta property="og:description" content=")[^"]+/, (_, prefix) => prefix + escape(description))
    .replace('</head>', () => `${extra}\n</head>`)
}

for (const [route, title, description, image] of routes) {
  const directory = resolve(output, route)
  await mkdir(directory, { recursive: true })
  const url = site && `${site}/${route ? route + '/' : ''}`
  const canonical = url ? `<link rel="canonical" href="${escape(url)}">\n<meta property="og:url" content="${escape(url)}">` : ''
  const imageMeta = image && site ? `\n<meta property="og:image" content="${escape(new URL(image.replace(/^\//, ''), site + '/').href)}">` : ''
  await writeFile(resolve(directory, 'index.html'), pageMarkup(title, description, canonical + imageMeta))
}

await writeFile(resolve(output, '404.html'), pageMarkup('Page not found — Tal Rozen', 'The requested page could not be found.', '<meta name="robots" content="noindex">'))

// Keep the uploaded originals in place and stage only the images used by published projects.
const uploadedImages = new Set(visualCollections.flatMap(collection => [
  ...(collection.cover ? [collection.cover.src] : []),
  ...collection.series.flatMap(series => series.works.map(work => work.src)),
]))
const sectionAssets = sections => sections?.flatMap(section => [...(section.images ?? []), section.media?.poster]) ?? []
for (const project of publishedProjects) {
  const items = project.collection?.items ?? []
  const assets = [
    project.cover, project.homepageCover, ...(project.coverLayers ?? []), ...(project.heroImages ?? []), ...(project.gallery ?? []),
    ...sectionAssets(project.sections),
    ...items.flatMap(item => [item.cover, ...(item.images ?? []), ...sectionAssets(item.sections)]),
  ]
  for (const asset of assets) {
    if (asset && /^images\/[^/]+\/[^/]+$/u.test(asset.src)) uploadedImages.add(asset.src)
  }
}
for (const path of uploadedImages) {
  const destination = resolve(output, path)
  await mkdir(dirname(destination), { recursive: true })
  await copyFile(path, destination)
}

const urls = site ? routes.map(([route]) => `  <url><loc>${escape(`${site}/${route ? route + '/' : ''}`)}</loc></url>`).join('\n') : ''
await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)

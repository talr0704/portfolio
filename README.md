# Tal Rozen — Portfolio

An English-language portfolio built with React, TypeScript, Vite, React Router, Framer Motion and Lucide. It includes the homepage, work index, MindPlay Code case study, About and Contact.

## Run locally

Requires Node.js 22.18+ or 24.x (24.x is used in CI).

```sh
npm ci
npm run dev
```

To type-check, build and serve the output locally:

```sh
npm run build
npm run preview
```

## Edit content and add projects

- Edit the profile, education, capabilities and contact links in `src/data/profile.ts`. Set `email` to an address, `linkedIn` to a public profile URL, and `resume` to a working URL. Empty fields hide the corresponding links.
- Add an entry to `src/data/projects.ts` with a unique URL-safe slug, categories, accent colors, copy and optional metadata. Use `status: 'draft'` while collecting real materials. A published entry appears on the home and work pages, gets its own route and is included in the deployment sitemap.
- Put original images in `public/assets/projects/<slug>/`. Assign the cover, hero gallery and section images in the project data. Use source paths such as `assets/projects/<slug>/dashboard.webp`, descriptive alt text, original pixel dimensions and optional captions or annotations. Gallery buttons open the full-size image in a keyboard-accessible viewer. Use `comparison` for variants, `sequence` for ordered animation frames, and `showcase` for screenshots or illustration sets.
- Use the section data for narrative, quotes, lists, flows, swatches and galleries. Extend the section type and renderer for a new kind of content. Theme tokens are in `src/styles/tokens.css`.

## Add a MindPlay collection item

1. Add an item to the matching `collection.items` array in `src/data/projects.ts`. Give it a stable ID, title, description, and approved images. For a coding exercise, also enter its learning objective, target audience, language, difficulty, concepts and, when known, technologies. For visual work, supply its category, context and your contribution.
2. Add optional `sections` for an expanded item story. Supply `liveUrl` only for a verified, public HTTPS demo. For a safe, tested exercise embed, set `embed: { kind: 'embed', src, title }`; the sandboxed frame allows scripts and the external link remains available.
3. Add original assets under `images/<folder>/` and record filenames, alt text and dimensions in `src/data/projectImages.ts`. Local video and caption assets can go in `public/assets/`. Set the collection project to `published` once it contains reviewed, publishable items. Empty collections are always kept off the public site.

## Asset inventory

The uploaded originals live under `images/`. The build stages only images referenced by published projects, sections, or collection items. Five case studies are published and the two MindPlay collections are drafts.

Wedding originals that show private event or guest details are excluded from the build. The original Dream Job CV Builder capture is replaced by a capture using fictional data. Only add anonymized wedding screenshots or fictional demonstration data. Keep content review notes in the ignored workspace-only `PORTFOLIO_CONTENT_REVIEW.md`.

## Deploy

The build emits route-specific HTML documents with page titles, descriptions and Open Graph metadata, plus a 404 page. Set `SITE_URL` to the public site URL including its base path to populate canonical URLs and the sitemap. A project cover also populates its Open Graph image.

### GitHub Pages

In the repository’s **Settings → Pages**, choose **GitHub Actions** as the source. After changing the source, run **Deploy portfolio to GitHub Pages** once from the **Actions** tab. Subsequent pushes to `main` deploy automatically. The workflow reads the site URL and base path from Pages and deploys `dist/`.

To reproduce a project-site build locally:

```sh
SITE_URL=https://talr0704.github.io/portfolio VITE_BASE_PATH=/portfolio/ npm run build
```

### Firebase Hosting

Select a Firebase project with the Firebase CLI. Build for the root domain and deploy using the included `firebase.json`:

```sh
SITE_URL=https://YOUR-SITE.web.app npm run build
firebase deploy --only hosting --project YOUR_PROJECT_ID
```

Use your custom public domain as `SITE_URL` if applicable.

## Structure

```text
.github/workflows/pages.yml   GitHub Pages deployment
public/                      Favicon and original asset locations
scripts/seo.mjs               Route HTML, sitemap and robots generation
src/
  components/                 Site layout and reusable case-study components
  data/                       Profile, projects and draft status
  pages/                      Home, Work, ProjectPage, About and Contact
  styles/                     Design tokens and responsive styles
  main.tsx                    Router and application entry point
firebase.json                 Firebase Hosting configuration
```

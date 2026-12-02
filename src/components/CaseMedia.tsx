import type { CaseSection } from '../data/projects'
import { assetUrl } from './Projects'

export default function CaseMedia({ media }: { media: NonNullable<CaseSection['media']> }) {
  if (media.kind === 'embed') {
    if (!media.src.startsWith('https://')) return null
    return <iframe className="case-media" title={media.title} src={media.src} loading="lazy" sandbox="allow-scripts" referrerPolicy="no-referrer" />
  }

  const base = import.meta.env.BASE_URL
  return <video className="case-media" controls aria-label={media.title} preload="none" playsInline poster={media.poster && assetUrl(media.poster.src)} src={media.src.startsWith('https://') ? media.src : base + media.src}>
    {media.captions && <track kind="captions" label="English" srcLang="en" src={base + media.captions} default />}
  </video>
}

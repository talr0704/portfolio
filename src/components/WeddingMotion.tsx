import { useState } from 'react'
import { Play } from 'lucide-react'
import { assetUrl } from './Projects'

const art = 'assets/projects/wedding-rsvp/'

export default function WeddingMotion() {
  const [playing, setPlaying] = useState(false)
  return <figure className="wedding-motion">
    <div className={playing ? 'wedding-portrait is-playing' : 'wedding-portrait'}>
      <img src={assetUrl(art + 'couple.webp')} alt="Gouache illustration of the couple" width={900} height={791} loading="lazy" />
      <img className="wedding-eyes wedding-eyes-open" src={assetUrl(art + 'couple-eyes-open.webp')} alt="" width={320} height={180} loading="lazy" />
      <img className="wedding-eyes wedding-eyes-half" src={assetUrl(art + 'couple-eyes-half.webp')} alt="" width={320} height={180} loading="lazy" onAnimationEnd={() => setPlaying(false)} />
    </div>
    <figcaption><button type="button" className="button button-dark" disabled={playing} onClick={() => setPlaying(true)}><Play size={16} aria-hidden /> Play illustration motion</button></figcaption>
  </figure>
}

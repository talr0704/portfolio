import type { ImageAsset } from './projects'
import { projectImages } from './projectImages.ts'

function cookieDetail(file: string, alt: string, width: number, height: number): ImageAsset {
  return { src: `images/cookie-brand-details/${file}.webp`, alt, width, height }
}

export const cookieBrand = {
  logo: cookieDetail('wordmark', 'The Cookie Atelier illustrated wordmark on a hanging wooden bakery sign', 763, 654),
  exploration: cookieDetail('logo-exploration', 'Four logo sketches exploring bakery, cottage and witch motifs', 511, 399),
  variants: cookieDetail('logo-variants', 'Full-color bakery sign, one-color wordmark and small house symbol', 641, 301),
  type: cookieDetail('palette-and-type', 'Original brand board detail with labeled colors and serif lettering', 530, 245),
  appIcon: cookieDetail('app-icon', 'Square app icon with an illuminated gingerbread house and crescent moon', 268, 293),
  illustration: cookieDetail('illustration-treatment', 'Witch character sketches beside the finished treatment and a lineup of customers', 879, 260),
  environment: cookieDetail('environment-process', 'Workshop environment from initial sketch to blockout and final lighting', 822, 280),
  icons: cookieDetail('game-assets', 'Gingerbread parts, icing shapes, rewards and bakery tool assets', 461, 398),
  ui: cookieDetail('ui-kit', 'Selected interface kit with buttons, navigation icons, counters and an order card', 456, 398),
}

export const popaRoomMotion = {
  kind: 'video',
  src: 'assets/projects/popas-world/room-movement.webm',
  title: 'Popa walks through the illustrated room',
  poster: projectImages.popa[16],
} as const

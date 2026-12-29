import type { ImageAsset } from './projects.ts'

function frame(name: string, alt: string, caption: string): ImageAsset {
  return { src: `images/witchcraft/${name}.webp`, width: 1682, height: 900, alt, caption }
}

export const game = {
  bakery: frame('bakery', 'Witch beside a wooden counter, glowing cauldron and bookcase', 'The bakery doubles as a map. Walk up to an object to start an activity.'),
  order: { src: 'atelier/frost-letter.webp', width: 808, height: 432, alt: 'Blue portrait of the Frost Witch beside her illustrated commission for a sugar palace', caption: 'The Frost Witch asks for the sharp crunch of sugar glass.' },
  base: frame('base', 'Pale square foundation on the wooden workbench', '01 / Set the footprint on the workbench.'),
  walls: frame('walls', 'Stepped turquoise walls with a glowing construction target', '02 / Raise the walls and locate the next tower.'),
  roofs: frame('roofs', 'Three pointed roofs edged with white icing above a terrace', '03 / The roofline gives the house its silhouette.'),
  target: frame('target', 'Golden diamond and sparkles on a blank turquoise wall beside the window drawer', 'A small glow marks the exact spot where a window will fit.'),
  windows: frame('windows', 'Tall yellow arch and angular blue diamond window side by side', 'An arch echoes the towers. A diamond breaks up the straight edge of the terrace.'),
  top: frame('top', 'Overhead view of tower roofs and the rectangular terrace', 'From above, the space between towers becomes visible.'),
  roofDetail: frame('detail', 'Angled view of the icy roof with a biscuit resting on top', 'A small biscuit adds a warm accent to the icy roof.'),
  note: frame('note', 'Parchment note open beside the model and construction controls', 'Reopen the brief without leaving the workbench.'),
  finished: frame('finished', 'Finished blue candy castle with frosted towers and checked construction stages', 'The finished commission, ready to send back to the bakery.'),
  feedback: frame('feedback', 'Miniature castle on the bakery counter below the customer portrait and reply', 'The witch responds to the finished design back at the counter.'),
  shop: frame('shop', 'Illustrated ingredient shelves with crystals, jars and a merchant', 'The shelves double as a catalogue. Select a jar to inspect it.'),
  price: frame('price', 'Selected shop item with a purchase panel above the counter', 'Check the price and the quantity already in the bag before buying.'),
  pot: frame('pot', 'Purple cauldron surrounded by ingredient shelves and mixing slots', 'The cauldron opens a dedicated mixing station.'),
  mixing: frame('mixing', 'Ingredients arranged above the cauldron with supplies on both sides', 'Try a combination from the same bag you filled at the shop.'),
}

const screen = (name: string, alt: string, caption: string): ImageAsset => ({
  src: `atelier/${name}.webp`, width: 1440, height: 900, alt, caption,
})

export const scenes = {
  grandma: screen('grandma', 'Gingerbread cottage with golden roof tiles beside a parchment construction panel', 'The cottage translates the pencil study into rows of biscuit tiles.'),
  frost: screen('frost', 'Ice-blue palace with a split staircase and tall crystalline spires', 'The palace replaces a broad roof with a cluster of slender spires.'),
  orders: screen('orders', 'Illustrated grandmother portrait beside her Hebrew commission in the open order book', 'A portrait and letter introduce the Grandmother Witch.'),
  intro: screen('intro', 'Children and a witch in a gilded purple storybook', 'The illustrated prologue'),
  market: screen('market', 'Merchant surrounded by glowing crystals and potion bottles on wooden shelves', 'The ingredient shop'),
  alchemy: screen('alchemy', 'Star-studded purple cauldron between two ingredient shelves', 'The alchemy workbench'),
}

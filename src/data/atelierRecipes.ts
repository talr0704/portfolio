// IDs follow the ingredient order in public/atelier/demo.html. Shop labels use its ingredientMap.
export const ingredients = [
  { name: 'Moon Sugar', jar: 'סוכר ירח', shop: 'סוכר ירח' },
  { name: 'Fairy Dust', jar: 'אבקת פיות', shop: 'קמח פיות' },
  { name: 'Enchanted Cocoa', jar: 'קקאו מכושף', shop: 'קקאו מכושף' },
  { name: 'Fire Cinnamon', jar: 'קינמון אש', shop: 'קינמון אש' },
  { name: 'Mint Crystals', jar: 'גבישי מנטה', shop: 'גבישי כפור' },
  { name: 'Rose Petals', jar: 'עלי ורדים', shop: 'עלי ורדים' },
  { name: 'Golden Honey', jar: 'דבש זהוב', shop: 'דבש זהוב' },
  { name: 'Marshmallow Clouds', jar: 'ענני מרשמלו', shop: 'מרשמלו עננים' },
  { name: 'Enchanted Blueberries', jar: 'אוכמניות מכושפות', shop: 'גרגרי יער' },
  { name: 'Candied Lavender', jar: 'לבנדר מסוכר', shop: 'לבנדר' },
  { name: 'Candied Blossoms', jar: 'פרחים מסוכרים', shop: 'פרחי אביב' },
  { name: 'Stardust', jar: 'אבקת כוכבים', shop: 'כוכבי סוכר' },
  { name: 'Rainbow Pearls', jar: 'פניני קשת', shop: 'שיקוי אור כוכבים' },
  { name: 'Dragon Seeds', jar: 'זרעי דרקון', shop: null },
  { name: 'Caramel Crystals', jar: 'גבישי קרמל', shop: 'אבני קרמל' },
  { name: 'Glowing Vanilla', jar: 'וניל זוהר', shop: 'קמח ירח' },
  { name: 'Magic Mushrooms', jar: 'פטריות קסומות', shop: 'פטריות קסומות' },
  { name: 'Midnight Chocolate', jar: 'שוקולד חצות', shop: 'שיקוי שוקולד' },
  { name: 'Strawberry Gems', jar: 'אבני תות', shop: 'גרגרי יער מסוכרים' },
  { name: 'Silver Flakes', jar: 'פתיתי כסף', shop: null },
  { name: 'Magic Pistachios', jar: 'פיסטוקים קסומים', shop: 'שורש מנדרגורה' },
  { name: 'Butterfly Wings', jar: 'כנפי פרפר', shop: null },
  { name: 'Candied Lemon', jar: 'לימון מסוכר', shop: 'שיקוי שמש' },
  { name: 'Moon Pearls', jar: 'פניני ירח', shop: 'ביצי פיות' },
]

export const recipes = [
  {
    name: 'Moonlight Window',
    ids: [0, 4],
    hint: 'Sweeten the moonlight, then add a crystal that tastes cool.',
  },
  {
    name: 'Caramel Rose Window',
    ids: [6, 14],
    hint: 'Pair the bees’ golden gift with a crystal made of burnt sugar.',
  },
  {
    name: 'Cookie Door',
    ids: [2, 6],
    hint: 'Start with dark baking powder from the cocoa bean. Let the bees supply the glue.',
  },
  {
    name: 'Pastel Candy Tiles',
    ids: [1, 12],
    hint: 'Fairies leave a fine dust. Add pearls in every colour.',
  },
  {
    name: 'Marshmallow Roof',
    ids: [7, 15],
    hint: 'Give a fluffy white cloud the glow of a vanilla bean.',
  },
  {
    name: 'Biscuit Chimney',
    ids: [2, 3],
    hint: 'Mix the base of hot chocolate with a spice that burns like fire.',
  },
  {
    name: 'Twisted Sugar Column',
    ids: [0, 5],
    hint: 'Twist moonlit sweetness around petals from a rose.',
  },
  {
    name: 'Cookie Railing',
    ids: [2, 14],
    hint: 'Bind enchanted cocoa with the amber crunch of caramel.',
  },
  {
    name: 'Stardust Icing',
    ids: [11, 15],
    hint: 'Catch a falling star and stir it into glowing vanilla.',
  },
  {
    name: 'Cloud Frosting',
    ids: [1, 7],
    hint: 'Let a fairy dust a cloud of marshmallow.',
  },
  {
    name: 'Pink Crystal Icing',
    ids: [18, 19],
    hint: 'Look for a red berry cut like a jewel and flakes of precious metal.',
  },
  {
    name: 'Moon Frosting',
    ids: [0, 8],
    hint: 'Pair lunar sugar with a handful of enchanted blue berries.',
  },
  {
    name: 'Floral Frosting',
    ids: [9, 10],
    hint: 'Combine two candied flowers. One grows in fragrant purple spikes.',
  },
  {
    name: 'Caramel Glaze',
    ids: [6, 15],
    hint: 'Warm a caramel crystal with a little luminous vanilla.',
  },
  {
    name: 'Climbing Vine',
    ids: [5, 20],
    hint: 'Start with rose petals and add a green nut in a shell.',
  },
  {
    name: 'Rose Garland',
    ids: [5, 9, 10],
    hint: 'Gather three flowers. Look for roses, fragrant purple spikes and candied blooms.',
  },
  {
    name: 'Star Chain',
    ids: [11, 14],
    hint: 'Fasten a pinch of starlight to a caramel crystal.',
  },
  {
    name: 'Sugar Curtains',
    ids: [5, 7],
    hint: 'Fold rose petals into something as soft as a cloud.',
  },
  {
    name: 'Candy Lantern',
    ids: [6, 17],
    hint: 'Let golden honey shine against the darkest chocolate of the night.',
  },
  {
    name: 'Crystal Mobile',
    ids: [0, 4, 19],
    hint: 'Hang a cool mint crystal between moonlit sugar and silver flakes.',
  },
  {
    name: 'Chocolate Butterflies',
    ids: [17, 21],
    hint: 'Give midnight chocolate a pair of delicate wings.',
  },
  {
    name: 'Marshmallow Mushrooms',
    ids: [7, 16],
    hint: 'Set a fluffy marshmallow cap on a magical forest mushroom.',
  },
  {
    name: 'Candy Gemstones',
    ids: [4, 14, 18],
    hint: 'Find three jewel-like sweets in cool mint, caramel and strawberry.',
  },
  {
    name: 'Sugar Stars',
    ids: [6, 11],
    hint: 'Bind a pinch of stardust with something from a honeycomb.',
  },
  {
    name: 'Edible Roses',
    ids: [5, 18],
    hint: 'Match the petals of a rose with a strawberry jewel.',
  },
  {
    name: 'Sugar Bows',
    ids: [5, 12],
    hint: 'Thread rainbow pearls through rose petals.',
  },
  {
    name: 'Moon Ornament',
    ids: [0, 6],
    hint: 'Drizzle honey over a spoonful of lunar sugar.',
  },
  {
    name: 'Rainbow Icicles',
    ids: [1, 4],
    hint: 'Freeze a pinch of fairy dust with a mint crystal.',
  },
  {
    name: 'Golden Bells',
    ids: [14, 19],
    hint: 'Strike a caramel crystal with a flake of silver.',
  },
  {
    name: 'Pearl Garland',
    ids: [12, 23],
    hint: 'String two kinds of pearls together. One follows rain, the other lights the night.',
  },
]

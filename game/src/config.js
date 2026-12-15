// Scene catalogue for Kembar Pasar. Each difference is designed, not
// generated: a named mutation at a fixed place in the painting, with a
// generous-but-fair click radius. Difficulty rises scene by scene —
// more differences, smaller tells, less time per find.

export const VIEW = { width: 1280, height: 720 };
export const PANEL = { width: 600, height: 500, top: 104, leftX: 24, rightX: 656 };

function diff(id, x, y, radius, label) {
  return { id, x, y, radius, label };
}

export const SCENES = [
  {
    id: 'market',
    name: 'Morning Market',
    place: 'Pasar Pagi',
    seconds: 180,
    hints: 3,
    intro: 'The stalls are opening. Something in the twin market is off.',
    differences: [
      diff('cloud', 148, 66, 44, 'a cloud drifted away'),
      diff('bird-roof', 76, 116, 34, 'the roof bird vanished'),
      diff('lamp-string', 424, 126, 34, 'one hanging lamp changed colour'),
      diff('awning', 300, 182, 52, 'the middle awning was re-dyed'),
      diff('sign', 104, 262, 44, 'the coffee sign now sells tea'),
      diff('hat', 364, 302, 36, 'a shopper swapped hats'),
      diff('fruit', 188, 350, 46, 'oranges became limes'),
      diff('cat-crate', 482, 398, 40, 'the crate cat slipped away'),
    ],
  },
  {
    id: 'harbor',
    name: 'Harbor at Dawn',
    place: 'Pelabuhan Fajar',
    seconds: 190,
    hints: 3,
    intro: 'Boats, gulls and one lighthouse that cannot agree with itself.',
    differences: [
      diff('gull', 492, 74, 36, 'a gull left the dawn patrol'),
      diff('lighthouse', 92, 176, 46, 'the lighthouse band changed colour'),
      diff('sail-mark', 331, 257, 42, 'the sail emblem changed'),
      diff('flag', 408, 150, 34, 'the harbour flag changed colour'),
      diff('pier-number', 548, 286, 36, 'the pier number was repainted'),
      diff('window-lit', 168, 268, 34, 'a harbour window went dark'),
      diff('buoy', 486, 372, 38, 'the buoy was repainted'),
      diff('fish-crate', 214, 408, 46, 'the fish crate lost its catch'),
      diff('rope-coil', 356, 440, 40, 'a rope coil appeared on the pier'),
    ],
  },
  {
    id: 'terraces',
    name: 'Rice Terraces',
    place: 'Teras Sawah',
    seconds: 200,
    hints: 3,
    intro: 'Green steps, still water, and a scarecrow with secrets.',
    differences: [
      diff('kite', 452, 84, 42, 'the kite changed colour'),
      diff('cloud', 150, 62, 42, 'a cloud drifted away'),
      diff('coconuts', 540, 168, 36, 'the palm lost its coconuts'),
      diff('hut-window', 118, 214, 36, 'the hut window changed'),
      diff('scarecrow-hat', 300, 238, 38, 'the scarecrow swapped hats'),
      diff('umbrella', 420, 292, 42, 'the field umbrella changed colour'),
      diff('duck', 196, 356, 38, 'a duck paddled away'),
      diff('flowers', 492, 392, 42, 'the flower patch changed colour'),
      diff('basket', 96, 424, 40, 'the harvest basket emptied'),
      diff('sign', 330, 448, 40, 'the terrace sign was repainted'),
    ],
  },
  {
    id: 'bookstreet',
    name: 'Old Book Street',
    place: 'Jalan Buku Tua',
    seconds: 200,
    hints: 2,
    intro: 'Dust, ink and lamplight. Read both streets carefully.',
    differences: [
      diff('clock', 300, 92, 40, 'the street clock tells another time'),
      diff('pigeon', 92, 128, 34, 'a pigeon left the gutter'),
      diff('poster', 508, 196, 40, 'the poster changed its picture'),
      diff('sign', 132, 222, 44, 'the bookshop sign changed'),
      diff('curtain', 420, 238, 40, 'a curtain changed colour'),
      diff('lamp', 556, 300, 36, 'a street lamp went out'),
      diff('cat-window', 228, 316, 38, 'the window cat slipped away'),
      diff('book-spine', 447, 332, 38, 'one book spine changed colour'),
      diff('bicycle-flowers', 118, 420, 44, 'the bicycle basket lost its flowers'),
      diff('awning', 452, 398, 44, 'the small awning lost its stripes'),
    ],
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse',
    place: 'Rumah Kaca',
    seconds: 210,
    hints: 2,
    intro: 'Orchids, mist and glass. The plants are not telling.',
    differences: [
      diff('hanging-basket', 140, 120, 40, 'a hanging basket changed flowers'),
      diff('butterfly', 452, 132, 36, 'a butterfly fluttered away'),
      diff('orchid', 262, 208, 42, 'the orchid changed colour'),
      diff('label', 520, 252, 36, 'a plant label was rewritten'),
      diff('fountain', 330, 322, 44, 'the fountain statue changed'),
      diff('watering-can', 142, 404, 40, 'the watering can changed colour'),
      diff('pot-pattern', 478, 386, 40, 'a plant pot lost its pattern'),
      diff('snail', 196, 436, 34, 'a snail moved on'),
      diff('leaf', 392, 408, 40, 'a monstera leaf vanished'),
      diff('bench-book', 292, 452, 38, 'the bench book changed colour'),
      diff('sunbeam-pot', 556, 452, 36, 'the sunbeam pot emptied'),
    ],
  },
  {
    id: 'nightfair',
    name: 'Night Fair',
    place: 'Pasar Malam',
    seconds: 220,
    hints: 2,
    intro: 'Ferris lights and carousel horses, twice — almost.',
    differences: [
      diff('moon', 84, 70, 40, 'the moon changed its phase'),
      diff('star', 500, 66, 32, 'a bright star went out'),
      diff('ferris-cabin', 346, 98, 42, 'a ferris cabin changed colour'),
      diff('balloon', 128, 196, 40, 'a balloon changed colour'),
      diff('flag', 468, 188, 36, 'the fair flag changed colour'),
      diff('tent', 168, 306, 50, 'the tent stripes changed'),
      diff('sign', 330, 282, 42, 'the fair sign changed'),
      diff('bulb', 552, 258, 34, 'one string bulb changed colour'),
      diff('carousel-horse', 462, 380, 40, 'a carousel saddle changed colour'),
      diff('popcorn', 104, 424, 40, 'the popcorn cart stripes changed'),
      diff('ticket-number', 252, 440, 36, 'the ticket number was repainted'),
      diff('cat', 520, 452, 36, 'the fair cat slipped away'),
    ],
  },
];

export const SCORE = {
  findBase: 100,
  streakBonus: 25,
  missPenaltySeconds: 5,
  hintPenalty: 40,
  timeBonusPerSecond: 2,
};

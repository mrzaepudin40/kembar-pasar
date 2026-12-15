// The six twin paintings. Each painter draws the same scene twice; the
// right-hand twin applies that scene's designed mutations (see config.js).
// Decorative scatter is reseeded identically for both panels. v2: every
// scene is densely layered — textured ground, crowded stalls/shelves,
// foreground clutter — and the differences hide inside the crowd (one
// stripe, one price, one hat band) instead of repainting whole blocks.

import {
  awning, basket, bird, bottle, breadPile, brickWall, bunting, bush, cat,
  circle, cloud, cobbleGround, crate, eggTray, ellipse, fillRR, finish,
  fruitPile, glow, gradRect, grassTufts, groundShadow, gull, hangingString,
  jar, lampPost, lantern, laundryLine, line, palm, person, plankBand, poly,
  pottedPlant, priceTag, roofTiles, rr, sack, scatter, signBoard,
  skyGradient, stringLights, sunDisc, text, tree, umbrella, vine,
  waveLines, windowUnit,
} from './paint.js';

function volcano(ctx, x, baseY, w, h, body, cap) {
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  g.addColorStop(0, 'rgba(255,255,255,.22)');
  g.addColorStop(0.5, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(20,12,44,.3)');
  poly(ctx, [[x - w / 2, baseY], [x - w * 0.12, baseY - h], [x + w * 0.12, baseY - h], [x + w / 2, baseY]], body);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - w / 2, baseY);
  ctx.lineTo(x - w * 0.12, baseY - h);
  ctx.lineTo(x + w * 0.12, baseY - h);
  ctx.lineTo(x + w / 2, baseY);
  ctx.closePath();
  ctx.fill();
  poly(ctx, [[x - w * 0.12, baseY - h], [x + w * 0.12, baseY - h], [x + w * 0.2, baseY - h * 0.78],
    [x + w * 0.06, baseY - h * 0.84], [x - w * 0.05, baseY - h * 0.76], [x - w * 0.2, baseY - h * 0.8]], cap);
  for (const [t, alpha] of [[0.3, 0.2], [0.18, 0.14], [0.42, 0.12]]) {
    line(ctx, x - w * t, baseY - h * 0.3, x - w * 0.04, baseY - h * 0.74, `rgba(255,255,255,${alpha})`, 6);
    line(ctx, x + w * (t + 0.04), baseY - h * 0.28, x + w * 0.07, baseY - h * 0.72, `rgba(20,12,44,${alpha})`, 6);
  }
  // tree speckle on the lower slopes
  scatter(ctx, 6101, 46, { x: x - w * 0.42, y: baseY - h * 0.42, w: w * 0.84, h: h * 0.36 },
    ['rgba(40,70,60,.4)', 'rgba(255,255,255,.18)'], 2.4, 5, 'leaf');
}

function houseRow(ctx, y, palette) {
  const houses = [[-12, 152, 96], [128, 130, 80], [246, 170, 104], [404, 134, 86], [526, 122, 98]];
  houses.forEach(([x, w, h], i) => {
    const g = ctx.createLinearGradient(0, y - h, 0, y);
    g.addColorStop(0, palette[i % palette.length]);
    g.addColorStop(1, 'rgba(90,50,30,.45)');
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(x, y - h, w, h);
    ctx.fillStyle = g;
    ctx.fillRect(x, y - h, w, h);
    brickWall(ctx, x + 2, y - h + 4, w - 4, h - 6, 'rgba(110,64,38,.16)');
    poly(ctx, [[x - 9, y - h], [x + w / 2, y - h - 36], [x + w + 9, y - h]], i % 2 ? '#8a4a3a' : '#74402f');
    roofTiles(ctx, x + 4, y - h - 13, w - 8, i % 2 ? '#a55a44' : '#8a4a3a');
    // chimney with a curl of smoke on two houses
    if (i === 1 || i === 3) {
      fillRR(ctx, x + w - 30, y - h - 40, 15, 30, 2, '#9a6a52');
      fillRR(ctx, x + w - 33, y - h - 44, 21, 7, 2, '#7c5240');
      for (let s = 0; s < 3; s++) {
        circle(ctx, x + w - 20 + s * 7, y - h - 54 - s * 13, 6 + s * 3.4, `rgba(255,250,240,${0.5 - s * 0.13})`);
      }
    }
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        windowUnit(ctx, x + 13 + c * (w / 3), y - h + 15 + r * 36, 21, 25,
          (r + c + i) % 3 !== 0, '#7c4f2a',
          r === 1 && c === 1 ? ['#ff8fa3', '#ffd166', '#ff5d8f'] : null);
      }
    }
    // door with step and a potted plant
    fillRR(ctx, x + w / 2 - 12, y - 34, 24, 34, 8, '#5b3a24');
    circle(ctx, x + w / 2 + 7, y - 17, 2.4, '#ffd166');
  });
}

function stall(ctx, cx, awningA, awningB, counter, changedStripe = -1) {
  groundShadow(ctx, cx, 398, 102, 0.22);
  line(ctx, cx - 84, 192, cx - 84, 394, '#6b4426', 8.5);
  line(ctx, cx + 84, 192, cx + 84, 394, '#6b4426', 8.5);
  line(ctx, cx - 86, 200, cx - 86, 390, 'rgba(255,230,190,.4)', 2.4);
  line(ctx, cx + 82, 200, cx + 82, 390, 'rgba(0,0,0,.25)', 2.4);
  // back wall of hanging goods behind the counter
  fillRR(ctx, cx - 80, 206, 160, 112, 4, 'rgba(70,40,24,.34)');
  plankBand(ctx, cx - 80, 206, 160, 112, 'rgba(120,78,44,.5)', cx * 3);
  fillRR(ctx, cx - 90, 320, 180, 74, 5, counter);
  plankBand(ctx, cx - 90, 320, 180, 74, counter, cx * 5 + 1);
  fillRR(ctx, cx - 96, 310, 192, 17, 6, '#7c4f2a');
  fillRR(ctx, cx - 96, 310, 192, 6, 3, 'rgba(255,230,190,.5)');
  for (let i = 0; i < 6; i++) line(ctx, cx - 72 + i * 29, 332, cx - 72 + i * 29, 388, 'rgba(60,34,16,.4)', 3);
  awning(ctx, cx - 98, 156, 188, 42, awningA, awningB, 7, changedStripe, '#7c4dbd');
}

function chicken(ctx, x, y, flip, body = '#fff6e8') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ellipse(ctx, 0, 13, 18, 4.5, 'rgba(40,24,14,.28)');
  ellipse(ctx, 0, 0, 17, 12, body);
  ellipse(ctx, -3, 1, 10, 7, 'rgba(190,150,100,.35)', -0.3);
  circle(ctx, 14, -11, 8, body);
  poly(ctx, [[21, -12], [31, -8], [21, -5]], '#f2a541');
  circle(ctx, 11, -19, 4.6, '#d94f3d');
  circle(ctx, 16, -20, 4.2, '#d94f3d');
  poly(ctx, [[-15, -4], [-28, -17], [-24, -2], [-27, 5]], '#e9c46a');
  circle(ctx, 16, -12, 1.8, '#241733');
  line(ctx, -3, 11, -3, 19, '#f2a541', 2.5);
  line(ctx, 5, 11, 5, 19, '#f2a541', 2.5);
  ctx.restore();
}

function drawMarket(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#ffe9bb'], [0.38, '#ffd09a'], [0.72, '#f7b47c'], [1, '#e8905e']]);
  sunDisc(ctx, 530, 56, 26, '#fff0b8', 'rgba(255,214,130,.4)');
  // the cloud that shrank (was full, now missing its crown)
  if (right) cloud(ctx, 150, 74, 0.66, 'rgba(255,250,238,.92)', 3);
  else cloud(ctx, 148, 64, 1.02, 'rgba(255,250,238,.96)');
  cloud(ctx, 368, 42, 0.74, 'rgba(255,244,224,.88)');
  cloud(ctx, 508, 116, 0.56, 'rgba(255,240,218,.72)');
  cloud(ctx, 58, 128, 0.5, 'rgba(255,240,218,.6)');
  volcano(ctx, 302, 222, 440, 152, '#7d6a9e', '#f4e8f2');
  houseRow(ctx, 240, ['#e8b07d', '#d98e6a', '#eac493', '#cf8663', '#e2a878']);
  laundryLine(ctx, 18, 150, 150, 140, ['#ff8fa3', '#fff1d6', '#7fd1c0', '#ffd166']);
  laundryLine(ctx, 452, 138, 588, 150, ['#7fd1c0', '#ffd166', '#fff1d6']);
  if (!right) bird(ctx, 76, 114, 0.95, '#3d6e8f');
  bird(ctx, 548, 152, 0.7, '#8f4a6e', -1);
  bird(ctx, 262, 96, 0.55, '#5e7d9e');
  stringLights(ctx, 36, 94, 564, 94, 48, ['#ffd166', '#ff8fa3', '#7fd1c0', '#fff3cf'],
    right ? 8 : -1, '#8b5cf6');
  lantern(ctx, 196, 128, 0.72, '#ff8fa3');
  lantern(ctx, 404, 128, 0.72, '#ffd166');
  // cobbled market square, full to the bottom edge
  cobbleGround(ctx, 388, 112, '#cf9663', '#dda06e', 7101);
  fillRR(ctx, 0, 384, 600, 10, 0, 'rgba(120,70,40,.35)');
  stall(ctx, 110, '#d94f3d', '#fff1d6', '#a9713f');
  stall(ctx, 300, '#1f8a80', '#fff6e0', '#96683a', right ? 3 : -1);
  stall(ctx, 490, '#e9a13b', '#fff1d6', '#a9713f');
  // left stall: coffee sign + creeping price, jars, bottles, eggs, bread
  signBoard(ctx, 104, 256, 96, 44, '#5b3a24', 'KOPI', '#ffe9bd', 25);
  priceTag(ctx, 104, 292, right ? '6rb' : '5rb', '#7c3f21', right ? '#ffb3c1' : '#fff6e0');
  hangingString(ctx, 34, 206, 92, '#d94f3d', 'chili');
  hangingString(ctx, 186, 206, 84, '#f7ead0', 'garlic');
  jar(ctx, 48, 296, 0.88, '#b5533c', '#7c3423');
  jar(ctx, 78, 300, 0.72, '#2e7d74', '#1c554e');
  bottle(ctx, 148, 312, 0.92, '#4361ee');
  bottle(ctx, 166, 312, 0.8, '#2a9d8f');
  eggTray(ctx, 118, 330, 70);
  breadPile(ctx, 56, 348);
  priceTag(ctx, 160, 262, '8rb');
  basket(ctx, 52, 404, 74, true, '#d94f3d');
  basket(ctx, 140, 412, 68, true, '#7fb069');
  sack(ctx, 196, 420, 0.82, '#c9a35f', '#e9c46a');
  // middle stall: fruit mountains, bananas, scales, vendor behind counter
  person(ctx, 300, 268, 0.78, '#8a5a3b', '#c94f6d', '#5e4a72', '#e9a13b', { band: '#2a9d8f', bag: false });
  fruitPile(ctx, 240, 308, '#e4572e', '#3e7d44');
  fruitPile(ctx, 300, 302, '#f2c14e', '#3e7d44');
  fruitPile(ctx, 358, 308, '#9b5de5', '#3e7d44');
  fruitPile(ctx, 172, 354, '#f28c28', '#3e7d44', 3, right ? '#8ac926' : null);
  crate(ctx, 122, 366, 96, 42);
  priceTag(ctx, 240, 258, '12rb');
  priceTag(ctx, 358, 258, '15rb');
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = i % 2 ? '#f2c14e' : '#e9a13b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(440, 212);
    ctx.quadraticCurveTo(424 + i * 8, 244, 436 + i * 7, 264);
    ctx.stroke();
  }
  line(ctx, 300, 214, 300, 246, '#5b4326', 4);
  line(ctx, 270, 230, 330, 230, '#5b4326', 4);
  poly(ctx, [[256, 230], [284, 230], [270, 249]], '#c98a3d');
  poly(ctx, [[316, 230], [344, 230], [330, 249]], '#c98a3d');
  circle(ctx, 270, 240, 6, '#f2c14e');
  circle(ctx, 330, 240, 5, '#8d84ad');
  hangingString(ctx, 216, 208, 78, '#d94f3d', 'chili');
  hangingString(ctx, 386, 208, 78, '#f7ead0', 'garlic');
  // right stall: cloth bolts with patterns, pots, bottles, flowers
  ['#3a86ff', '#ff5d8f', '#06d6a0', '#ffd166'].forEach((color, i) => {
    fillRR(ctx, 436 + i * 27, 246, 20, 64, 8, color);
    fillRR(ctx, 436 + i * 27, 246, 20, 12, 6, 'rgba(255,255,255,.38)');
    for (let d = 0; d < 3; d++) circle(ctx, 446 + i * 27, 270 + d * 14, 2.6, 'rgba(255,255,255,.75)');
    line(ctx, 440 + i * 27, 252, 440 + i * 27, 306, 'rgba(0,0,0,.18)', 2.4);
  });
  jar(ctx, 550, 298, 0.8, '#4361ee', '#2b3a8f');
  bottle(ctx, 420, 312, 0.85, '#c94f6d');
  pottedPlant(ctx, 566, 322, 0.72, '#c96f4a', '#ff5d8f');
  priceTag(ctx, 492, 228, '20rb');
  // shoppers in the square (hat band is the tell on the middle one)
  groundShadow(ctx, 364, 402, 34, 0.26);
  person(ctx, 364, 350, 1, '#b07a52', '#2a9d8f', '#e76f51', '#f2c14e',
    { band: right ? '#7c4dbd' : '#d94f3d', bagColor: '#4361ee' });
  person(ctx, 228, 386, 0.72, '#8a5a3b', '#ffd166', '#2a7d8f', '#d94f3d', { band: '#fff1d6' });
  // woven rug, sacks, crates and foreground clutter to the bottom edge
  poly(ctx, [[188, 500], [412, 500], [374, 444], [226, 444]], '#b5533c');
  poly(ctx, [[208, 500], [392, 500], [362, 456], [238, 456]], '#e9a13b');
  poly(ctx, [[236, 500], [364, 500], [344, 468], [256, 468]], '#2a7d8f');
  for (let i = 0; i < 7; i++) {
    poly(ctx, [[252 + i * 16, 496], [260 + i * 16, 484], [268 + i * 16, 496]], 'rgba(255,246,224,.7)');
  }
  sack(ctx, 250, 442, 0.9, '#c9a35f', '#d94f3d');
  sack(ctx, 352, 440, 0.85, '#a9713f', '#7fb069');
  basket(ctx, 300, 462, 82, true, '#ff8fa3');
  chicken(ctx, 92, 474, 1);
  chicken(ctx, 128, 486, -1, '#f2d8a8');
  chicken(ctx, 512, 480, -1);
  groundShadow(ctx, 166, 496, 30, 0.26);
  person(ctx, 166, 446, 0.92, '#8a5a3b', '#e9c46a', '#264653', '#d94f3d', { band: '#ffd166' });
  crate(ctx, 424, 404, 108, 50);
  crate(ctx, 436, 368, 84, 38, '#8a5f3a');
  fruitPile(ctx, 478, 362, '#ff5d8f', '#3e7d44', 2);
  if (!right) cat(ctx, 482, 382, 0.95, '#e08a3c', '#fff1d6');
  basket(ctx, 556, 416, 66, true, '#f2c14e');
  pottedPlant(ctx, 24, 452, 0.95, '#b5533c', '#ffd166');
  pottedPlant(ctx, 578, 462, 0.85, '#2e7d74', '#ff8fa3');
  eggTray(ctx, 420, 472, 78);
  breadPile(ctx, 486, 478);
  bunting(ctx, 14, 210, 198, 192, 28, ['#d94f3d', '#ffd166', '#2a9d8f', '#ff8fa3'], 8);
  bunting(ctx, 402, 192, 590, 212, 28, ['#2a9d8f', '#ff8fa3', '#ffd166', '#3a86ff'], 8);
  finish(ctx);
}

function boat(ctx, x, y, scale, hull, sail, emblem) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 2, 34, 76, 9, 'rgba(20,50,70,.35)');
  waveLines(ctx, x * 3, 7, { x: -78, y: 34, w: 156, h: 12 }, 'rgba(255,255,255,.5)');
  line(ctx, 0, 0, 0, -120, '#5b4326', 6);
  line(ctx, 0, -116, 64, -14, 'rgba(70,50,40,.55)', 2);
  line(ctx, 0, -108, -50, -14, 'rgba(70,50,40,.55)', 2);
  poly(ctx, [[6, -114], [6, -18], [68, -18]], sail);
  poly(ctx, [[6, -114], [6, -18], [30, -18]], 'rgba(190,140,90,.25)');
  for (const t of [0.3, 0.55, 0.8]) line(ctx, 7, -114 + t * 96, 7 + t * 56, -114 + t * 96, 'rgba(160,120,80,.4)', 2);
  poly(ctx, [[-6, -106], [-6, -18], [-54, -18]], 'rgba(255,248,232,.94)');
  poly(ctx, [[-6, -106], [-6, -18], [-26, -18]], 'rgba(190,140,90,.22)');
  if (emblem === 'sun') {
    circle(ctx, 29, -58, 13, '#f2a541');
    circle(ctx, 29, -58, 7, '#ffd166');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, 29 + Math.cos(a) * 16, -58 + Math.sin(a) * 16,
        29 + Math.cos(a) * 23, -58 + Math.sin(a) * 23, '#f2a541', 3.5);
    }
  } else if (emblem === 'moon') {
    circle(ctx, 29, -58, 14, '#4361ee');
    circle(ctx, 37, -64, 12, sail);
    circle(ctx, 44, -44, 3, '#4361ee');
  }
  poly(ctx, [[-74, 0], [80, 0], [56, 31], [-48, 31]], hull);
  poly(ctx, [[-74, 0], [80, 0], [72, 12], [-64, 12]], 'rgba(255,240,210,.4)');
  for (let i = 0; i < 5; i++) line(ctx, -56 + i * 27, 14, -50 + i * 25, 28, 'rgba(40,24,14,.35)', 2.6);
  fillRR(ctx, -74, -9, 154, 12, 5, '#7c4f2a');
  crate(ctx, -38, -26, 40, 20, '#9a6636');
  jar(ctx, 38, -22, 0.62, '#2a7d8f', '#1c554e');
  poly(ctx, [[0, -120], [26, -113], [0, -105]], '#d94f3d');
  ctx.restore();
}

function drawHarbor(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#ffe0c4'], [0.34, '#ffb59e'], [0.58, '#f28c7a'], [0.72, '#c97e8a'], [1, '#7fb3c8']]);
  sunDisc(ctx, 300, 254, 33, '#fff0b8', 'rgba(255,190,120,.45)');
  cloud(ctx, 148, 56, 0.82, 'rgba(255,240,228,.92)');
  cloud(ctx, 450, 98, 0.62, 'rgba(255,236,220,.82)');
  cloud(ctx, 320, 130, 0.5, 'rgba(255,226,210,.6)');
  if (!right) gull(ctx, 492, 74, 1.15, '#4a3a5e');
  gull(ctx, 392, 54, 0.9, '#5e4a72');
  gull(ctx, 208, 94, 0.8, '#5e4a72');
  gull(ctx, 548, 142, 0.75, '#6b557f');
  gull(ctx, 96, 150, 0.65, '#6b557f');
  volcano(ctx, 518, 288, 310, 106, '#6d5b8f', '#e9d8ec');
  volcano(ctx, 60, 282, 220, 72, '#7d6a9e', '#f0e2f2');
  // sea with layered waves and the sun path
  const sea = ctx.createLinearGradient(0, 270, 0, 500);
  sea.addColorStop(0, '#6fa8c0');
  sea.addColorStop(0.5, '#417d9c');
  sea.addColorStop(1, '#274f6e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 270, 600, 230);
  waveLines(ctx, 7202, 64, { x: 4, y: 280, w: 592, h: 150 }, 'rgba(255,240,210,.42)');
  waveLines(ctx, 7203, 44, { x: 4, y: 300, w: 592, h: 130 }, 'rgba(190,226,245,.35)');
  scatter(ctx, 7204, 70, { x: 6, y: 282, w: 588, h: 140 },
    ['rgba(255,235,200,.6)', 'rgba(255,255,255,.45)'], 1.6, 4.4, 'sparkle');
  for (let i = 0; i < 8; i++) {
    fillRR(ctx, 262 + (i % 3) * 24 - i * 3, 288 + i * 21, 70 - i * 4, 6.5, 3, 'rgba(255,205,130,.55)');
  }
  // distant sailboats on the horizon
  for (const [bx, by, s] of [[196, 282, 0.34], [392, 276, 0.28], [556, 286, 0.38]]) {
    poly(ctx, [[bx, by - 34 * s * 2], [bx, by], [bx + 26 * s * 2, by]], 'rgba(255,248,232,.9)');
    poly(ctx, [[bx - 20 * s * 2, by + 2], [bx + 28 * s * 2, by + 2], [bx + 18 * s * 2, by + 10], [bx - 12 * s * 2, by + 10]], '#5e4a72');
  }
  // lighthouse on its rock (only the lower band was repainted)
  poly(ctx, [[24, 334], [160, 334], [134, 270], [52, 270]], '#5e4a72');
  poly(ctx, [[52, 270], [134, 270], [120, 306], [66, 306]], 'rgba(255,255,255,.14)');
  scatter(ctx, 7210, 26, { x: 36, y: 282, w: 112, h: 44 }, ['rgba(255,240,220,.35)', 'rgba(20,14,34,.35)'], 2, 5);
  poly(ctx, [[70, 284], [114, 284], [106, 148], [78, 148]], '#fff6e8');
  poly(ctx, [[92, 284], [114, 284], [106, 148], [92, 148]], 'rgba(160,120,110,.28)');
  poly(ctx, [[73, 240], [111, 240], [108, 198], [76, 198]], right ? '#2a9d8f' : '#d94f3d');
  poly(ctx, [[77, 176], [107, 176], [106, 148], [78, 148]], '#d94f3d');
  windowUnit(ctx, 85, 206, 14, 20, true, '#5b4326');
  glow(ctx, 92, 132, 44, 'rgba(255,220,140,.55)');
  fillRR(ctx, 79, 116, 26, 34, 4, '#ffd98a');
  line(ctx, 92, 116, 92, 150, 'rgba(90,60,30,.6)', 3);
  poly(ctx, [[70, 116], [114, 116], [92, 90]], '#3d2c50');
  circle(ctx, 92, 132, 7.5, '#fff3cf');
  fillRR(ctx, 83, 250, 17, 34, 8, '#3d2c50');
  circle(ctx, 96, 267, 2.2, '#ffd166');
  // harbour building with windows, awning and crates
  fillRR(ctx, 128, 238, 118, 98, 4, '#e8b07d');
  brickWall(ctx, 130, 240, 114, 94, 'rgba(120,70,40,.18)');
  poly(ctx, [[118, 240], [187, 202], [256, 240]], '#8a4a3a');
  roofTiles(ctx, 136, 224, 104, '#a55a44');
  [[196, 254], [222, 254], [140, 292], [196, 292], [222, 292]].forEach(([x, y]) => {
    windowUnit(ctx, x, y, 20, 24, true, '#7c4f2a');
  });
  windowUnit(ctx, 156, 254, 24, 28, !right, '#7c4f2a');
  signBoard(ctx, 187, 226, 64, 30, '#5b3a24', 'IKAN', '#ffe9bd', 17);
  awning(ctx, 132, 286, 44, 18, '#2a7d8f', '#fff1d6', 5);
  // boats
  boat(ctx, 300, 324, 1.12, '#b5533c', '#fff3d9', right ? 'moon' : 'sun');
  boat(ctx, 456, 340, 0.78, '#2a7d8f', '#ffe9c9', 'none');
  boat(ctx, 148, 356, 0.55, '#4361ee', '#fff3d9', 'none');
  // flag pole on the point, with bunting to the pier post
  line(ctx, 408, 254, 408, 130, '#4a3423', 5.5);
  poly(ctx, [[408, 132], [448, 145], [408, 159]], right ? '#2a9d8f' : '#d94f3d');
  circle(ctx, 408, 128, 5.5, '#ffd166');
  bunting(ctx, 408, 168, 548, 268, 30, ['#ffd166', '#ff8fa3', '#7fd1c0'], 6);
  // buoy (only its stripe changed)
  ellipse(ctx, 486, 394, 32, 8, 'rgba(255,255,255,.4)');
  waveLines(ctx, 7220, 5, { x: 448, y: 392, w: 76, h: 10 }, 'rgba(255,255,255,.55)');
  poly(ctx, [[465, 386], [507, 386], [497, 350], [475, 350]], '#e4572e');
  poly(ctx, [[486, 350], [497, 350], [507, 386], [486, 386]], 'rgba(90,30,16,.3)');
  fillRR(ctx, 471, 363, 30, 10, 3, right ? '#7c4dbd' : '#fff6e8');
  circle(ctx, 486, 344, 7.5, '#ffd166');
  glow(ctx, 486, 344, 20, 'rgba(255,220,140,.5)');
  // pier foreground: planks, posts, rope rail, clutter to the edge
  poly(ctx, [[0, 500], [0, 426], [600, 402], [600, 500]], '#8a5f3a');
  for (let i = 0; i < 10; i++) line(ctx, i * 66, 500, i * 66 + 24, 406, 'rgba(70,42,20,.45)', 4);
  for (const t of [0.22, 0.48, 0.74]) {
    line(ctx, 0, 426 + t * 74, 600, 402 + t * 98, 'rgba(70,42,20,.42)', 3.6);
  }
  scatter(ctx, 7230, 60, { x: 4, y: 420, w: 592, h: 74 },
    ['rgba(60,36,18,.4)', 'rgba(255,230,190,.3)'], 1.6, 3.6);
  for (const px of [24, 150, 300, 450, 578]) {
    const py = 424 - px * 0.04;
    line(ctx, px, py + 26, px, py - 26, '#5b4326', 7);
    circle(ctx, px, py - 28, 5, '#7c4f2a');
  }
  ctx.strokeStyle = 'rgba(201,163,95,.9)';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(24, 398);
  for (const px of [150, 300, 450, 578]) {
    ctx.quadraticCurveTo(px - 63, 424 - px * 0.04, px, 398 - px * 0.04);
  }
  ctx.stroke();
  // pier number post
  line(ctx, 548, 406, 548, 316, '#5b4326', 7.5);
  lantern(ctx, 548, 240, 0.66, '#ffd166');
  fillRR(ctx, 520, 260, 56, 52, 7, '#fff6e8');
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 4;
  rr(ctx, 520, 260, 56, 52, 7);
  ctx.stroke();
  text(ctx, right ? '9' : '5', 548, 287, 35, '#8a4a3a');
  // fish crate, barrels, rope, nets, fisher
  crate(ctx, 154, 400, 116, 50);
  if (!right) {
    for (const [dx, dy, flip] of [[-32, -8, 1], [0, -15, -1], [33, -6, 1], [-14, -20, -1]]) {
      ctx.save();
      ctx.translate(212 + dx, 406 + dy);
      ctx.scale(flip, 1);
      ellipse(ctx, 0, 0, 24, 10, '#9fc6d8');
      ellipse(ctx, -4, -3, 13, 5, 'rgba(255,255,255,.55)');
      poly(ctx, [[20, 0], [36, -11], [36, 11]], '#6fa3ba');
      circle(ctx, -14, -3, 3, '#20303c');
      ctx.restore();
    }
  }
  for (const [x, y] of [[72, 440], [110, 447], [40, 452]]) {
    ellipse(ctx, x, y + 30, 23, 6, 'rgba(40,24,14,.3)');
    fillRR(ctx, x - 20, y - 30, 40, 58, 12, '#9a6636');
    plankBand(ctx, x - 20, y - 30, 40, 58, 'rgba(154,102,54,.55)', x);
    line(ctx, x - 20, y - 12, x + 20, y - 12, '#5b4326', 4.5);
    line(ctx, x - 20, y + 12, x + 20, y + 12, '#5b4326', 4.5);
    ellipse(ctx, x, y - 30, 20, 6, '#c08a4a');
  }
  if (right) {
    for (const r of [31, 22, 13]) {
      ctx.strokeStyle = '#c9a35f';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.ellipse(356, 442, r, r * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(90,64,30,.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(356, 440, r, r * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // draped fishing net with floats
  ctx.strokeStyle = 'rgba(240,230,200,.55)';
  ctx.lineWidth = 1.7;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(282 + i * 13, 404);
    ctx.quadraticCurveTo(288 + i * 13, 436, 282 + i * 13, 462);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(280, 408 + i * 10);
    ctx.quadraticCurveTo(318, 416 + i * 10, 352, 406 + i * 10);
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) circle(ctx, 286 + i * 15, 402, 4.5, i % 2 ? '#ffd166' : '#ff8fa3');
  basket(ctx, 452, 444, 72, true, '#e4572e');
  basket(ctx, 512, 462, 60, true, '#7fb069');
  sack(ctx, 404, 458, 0.8, '#a9713f', '#9fc6d8');
  person(ctx, 196, 452, 0.8, '#8a5a3b', '#2a7d8f', '#3d3454', '#e9a13b', { band: '#d94f3d' });
  cat(ctx, 316, 474, 0.8, '#5e4a72', '#e8dcff');
  lampPost(ctx, 38, 454, 0.82, true);
  finish(ctx, 'rgba(255,190,150,.12)');
}

function terraceBand(ctx, y, h, color, water, wave, seed) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(16,52,26,.5)');
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, y + wave);
  for (let x = 0; x <= 600; x += 60) ctx.quadraticCurveTo(x + 30, y - wave, x + 60, y + wave);
  ctx.lineTo(600, y + h);
  ctx.lineTo(0, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, y + wave);
  for (let x = 0; x <= 600; x += 60) ctx.quadraticCurveTo(x + 30, y - wave, x + 60, y + wave);
  ctx.lineTo(600, y + h);
  ctx.lineTo(0, y + h);
  ctx.closePath();
  ctx.fill();
  // flooded mirror strip along the top edge
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.moveTo(0, y + wave + 3);
  for (let x = 0; x <= 600; x += 60) ctx.quadraticCurveTo(x + 30, y - wave + 3, x + 60, y + wave + 3);
  ctx.lineTo(600, y + 19);
  ctx.lineTo(0, y + 19);
  ctx.closePath();
  ctx.fill();
  waveLines(ctx, seed, 16, { x: 6, y: y + 2, w: 588, h: 12 }, 'rgba(255,255,255,.55)');
  // seedling rows
  const rngSeed = seed * 7;
  scatter(ctx, rngSeed, 70, { x: 4, y: y + 16, w: 592, h: h - 20 },
    ['rgba(220,255,190,.55)', 'rgba(24,80,36,.5)'], 2.6, 5.4, 'leaf');
  line(ctx, 0, y + h - 2, 600, y + h - 2, 'rgba(90,64,36,.55)', 4);
}

function drawTerraces(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#a8dcf2'], [0.45, '#d8f2dc'], [1, '#fdf3c9']]);
  sunDisc(ctx, 64, 54, 24, '#fff3b0', 'rgba(255,230,150,.45)');
  if (right) cloud(ctx, 152, 70, 0.62, 'rgba(255,255,255,.92)', 3);
  else cloud(ctx, 150, 60, 0.92, 'rgba(255,255,255,.96)');
  cloud(ctx, 332, 42, 0.68, 'rgba(255,255,255,.88)');
  cloud(ctx, 520, 96, 0.52, 'rgba(255,255,255,.75)');
  volcano(ctx, 172, 254, 410, 170, '#5e8f6e', '#eef7e8');
  volcano(ctx, 490, 264, 340, 130, '#4c7d5e', '#e2f0dc');
  // distant village on the ridge
  for (const [vx, vy, s] of [[238, 196, 1], [272, 188, 0.8], [306, 198, 0.9], [96, 214, 0.75]]) {
    fillRR(ctx, vx - 14 * s, vy, 28 * s, 20 * s, 2, '#e8d8b8');
    poly(ctx, [[vx - 18 * s, vy], [vx, vy - 15 * s], [vx + 18 * s, vy]], '#8a5a2b');
    fillRR(ctx, vx - 4 * s, vy + 7 * s, 8 * s, 9 * s, 1.5, '#ffd98a');
  }
  tree(ctx, 356, 232, 0.5, '#5b4326', '#37955f');
  tree(ctx, 44, 246, 0.44, '#5b4326', '#2e7d4f');
  // kite — only one panel changed colour
  line(ctx, 452, 118, 396, 254, 'rgba(70,60,80,.6)', 1.8);
  poly(ctx, [[452, 48], [486, 84], [452, 122], [418, 84]], '#e4572e');
  poly(ctx, [[452, 48], [486, 84], [452, 84]], right ? '#7c4dbd' : '#f2a541');
  poly(ctx, [[452, 122], [418, 84], [452, 84]], '#c73e2e');
  line(ctx, 452, 48, 452, 122, 'rgba(90,40,20,.5)', 2.4);
  line(ctx, 418, 84, 486, 84, 'rgba(90,40,20,.5)', 2.4);
  for (let i = 0; i < 5; i++) {
    const t = i / 5;
    poly(ctx, [[452 - t * 34 - 8, 124 + t * 70], [452 - t * 34 + 8, 124 + t * 70],
      [452 - t * 34, 139 + t * 70]], ['#ffd166', '#2a9d8f', '#ff8fa3', '#3a86ff', '#ffd166'][i]);
  }
  terraceBand(ctx, 238, 52, '#7fb069', 'rgba(190,232,245,.85)', 7, 7301);
  terraceBand(ctx, 286, 54, '#5da85c', 'rgba(170,224,240,.85)', 8, 7302);
  terraceBand(ctx, 336, 56, '#4c9950', 'rgba(190,232,245,.8)', 7, 7303);
  terraceBand(ctx, 388, 58, '#3e8a44', 'rgba(160,218,238,.75)', 8, 7304);
  terraceBand(ctx, 442, 58, '#33753a', 'rgba(190,232,245,.7)', 7, 7305);
  scatter(ctx, 7310, 110, { x: 4, y: 252, w: 592, h: 238 },
    ['rgba(255,255,255,.5)', 'rgba(220,255,200,.45)'], 1.4, 3.6, 'sparkle');
  // stone path winding down the terraces
  for (const [px, py, s] of [[352, 262, 0.7], [338, 300, 0.85], [356, 342, 1], [340, 390, 1.15], [360, 444, 1.3], [344, 486, 1.45]]) {
    ellipse(ctx, px, py, 17 * s, 7 * s, '#c9bda6');
    ellipse(ctx, px - 3 * s, py - 2 * s, 10 * s, 4 * s, 'rgba(255,250,235,.6)');
  }
  // hut with thatch, window tell, firewood and pots
  groundShadow(ctx, 118, 266, 62, 0.25);
  fillRR(ctx, 66, 196, 104, 66, 4, '#c9a35f');
  plankBand(ctx, 66, 196, 104, 66, 'rgba(201,163,95,.6)', 7311);
  poly(ctx, [[50, 198], [118, 150], [186, 198]], '#8a5a2b');
  poly(ctx, [[64, 198], [118, 162], [172, 198]], '#a9713f');
  for (let i = 0; i < 7; i++) line(ctx, 66 + i * 17, 196, 104 + i * 5, 160, 'rgba(90,58,30,.5)', 2.6);
  windowUnit(ctx, 100, 202, 36, 34, right, '#7c4f2a', ['#ff8fa3', '#ffd166']);
  fillRR(ctx, 142, 220, 24, 42, 3, '#7c4f2a');
  circle(ctx, 161, 242, 2.2, '#ffd166');
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, 40, 238 - i * 9, 30, 8, 4, i % 2 ? '#8a5f3a' : '#a9713f');
    circle(ctx, 42, 242 - i * 9, 3.6, '#e0cda4');
  }
  jar(ctx, 186, 248, 0.72, '#b5533c', '#7c3423');
  pottedPlant(ctx, 58, 262, 0.66, '#c96f4a', '#ffd166');
  laundryLine(ctx, 196, 176, 300, 168, ['#fff1d6', '#ff8fa3', '#7fd1c0']);
  // scarecrow — only the hat band swapped
  groundShadow(ctx, 300, 322, 40, 0.25);
  line(ctx, 300, 320, 300, 236, '#7c4f2a', 7);
  line(ctx, 256, 270, 344, 258, '#7c4f2a', 6);
  poly(ctx, [[275, 318], [325, 318], [314, 252], [286, 252]], '#3a86ff');
  for (const [dx, dy] of [[-8, 276], [6, 288], [-2, 302]]) circle(ctx, 300 + dx, dy, 3, 'rgba(255,246,224,.8)');
  poly(ctx, [[286, 252], [314, 252], [310, 284], [290, 284]], '#ffcf56');
  circle(ctx, 300, 240, 15.5, '#e8c98a');
  ellipse(ctx, 300, 232, 28, 7.5, '#e9a13b');
  fillRR(ctx, 285, 211, 30, 21, 6, '#e9a13b');
  fillRR(ctx, 285, 226, 30, 7, 3, right ? '#7c4dbd' : '#d94f3d');
  circle(ctx, 295, 240, 2.1, '#40301c');
  circle(ctx, 305, 240, 2.1, '#40301c');
  ctx.strokeStyle = '#8a5a2b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(300, 244, 6, 0.3, Math.PI - 0.3);
  ctx.stroke();
  for (const dx of [-44, 44]) {
    for (let i = 0; i < 5; i++) line(ctx, 300 + dx, 264, 300 + dx + (i - 2) * 7, 286, '#e9c46a', 3.5);
  }
  bird(ctx, 338, 252, 0.62, '#3d6e8f');
  palm(ctx, 509, 298, 0.92, !right);
  palm(ctx, 42, 334, 0.7, true);
  tree(ctx, 566, 376, 0.72, '#6b4426', '#3e8a44');
  bush(ctx, 556, 452, 0.95, '#2e7d4f', '#ffd166', 7312);
  bush(ctx, 36, 470, 0.85, '#33753a', '#ff8fa3', 7313);
  umbrella(ctx, 420, 330, 0.95, '#e4572e', '#fff1d6', right ? 2 : -1, '#7c4dbd');
  person(ctx, 402, 394, 0.9, '#8a5a3b', '#ffd166', '#2a6f4e', '#e9a13b', { band: '#2a9d8f' });
  person(ctx, 512, 410, 0.78, '#b07a52', '#ff8fa3', '#5e4a72', '#fff1d6', { band: '#d94f3d' });
  // ducks in the pond band
  const duck = (x, y, flip) => {
    ellipse(ctx, x, y + 14, 32, 5.5, 'rgba(255,255,255,.5)');
    waveLines(ctx, x, 3, { x: x - 34, y: y + 12, w: 68, h: 6 }, 'rgba(255,255,255,.6)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ellipse(ctx, 0, 0, 24, 13, '#fffaf0');
    ellipse(ctx, -4, -3, 13, 7, '#e8dcc4', -0.3);
    circle(ctx, 18, -13, 10, '#fffaf0');
    poly(ctx, [[26, -14], [41, -10], [26, -6]], '#f2a541');
    circle(ctx, 20, -15, 2.2, '#241733');
    poly(ctx, [[-22, -4], [-34, -12], [-30, 3]], '#e8dcc4');
    ctx.restore();
  };
  if (!right) duck(196, 356, 1);
  duck(268, 374, -1);
  duck(118, 388, 1);
  duck(452, 366, -1);
  // flower patch (some blooms turned purple), basket, sign, foreground
  scatter(ctx, 7505, 52, { x: 448, y: 368, w: 92, h: 46 },
    right ? ['#9b5de5', '#c77dff', '#ff8fa3', '#ffd166'] : ['#ff8fa3', '#ffd166', '#fff1d6', '#ff5d8f'], 3.2, 6.2);
  grassTufts(ctx, 7320, 40, { x: 6, y: 330, w: 588, h: 160 });
  basket(ctx, 96, 426, 78, !right, '#f2c14e');
  basket(ctx, 176, 462, 66, true, '#ff8fa3');
  sack(ctx, 250, 470, 0.85, '#c9a35f', '#f2c14e');
  signBoard(ctx, 330, 448, 96, 40, '#7c4f2a', right ? 'PADI' : 'SAWAH', '#fff6e0', 21);
  chicken(ctx, 470, 466, -1, '#f2d8a8');
  chicken(ctx, 420, 482, 1);
  pottedPlant(ctx, 574, 404, 0.7, '#b5533c', '#ff5d8f');
  bird(ctx, 224, 148, 0.75, '#3d6e8f');
  bird(ctx, 566, 106, 0.65, '#8f4a6e', -1);
  bird(ctx, 120, 118, 0.55, '#5e7d9e');
  finish(ctx, 'rgba(255,246,200,.10)');
}

function bookRow(ctx, x, y, widths, colors, changedIndex = -1, changedColor = '#06d6a0') {
  let cx = x;
  widths.forEach((w, i) => {
    const h = 44 + (i % 3) * 5;
    const lean = i === widths.length - 1 ? 3 : 0;
    const c = i === changedIndex ? changedColor : colors[i % colors.length];
    poly(ctx, [[cx, y], [cx + w, y], [cx + w + lean, y - h], [cx + lean, y - h]], c);
    fillRR(ctx, cx + 2 + lean * 0.7, y - h + 6, w - 4, 5, 2, 'rgba(255,240,210,.8)');
    fillRR(ctx, cx + 2 + lean * 0.4, y - 13, w - 4, 4, 2, 'rgba(255,240,210,.55)');
    circle(ctx, cx + w / 2 + lean * 0.5, y - h / 2, 2.6, 'rgba(255,217,138,.85)');
    cx += w + 3;
  });
  fillRR(ctx, x - 6, y, cx - x + 10, 8, 3, '#6b4426');
  fillRR(ctx, x - 6, y, cx - x + 10, 3, 1.5, 'rgba(255,230,190,.45)');
}

function drawBookStreet(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#241f4a'], [0.5, '#4a3566'], [1, '#7a4a66']]);
  scatter(ctx, 7606, 90, { x: 6, y: 8, w: 588, h: 150 }, ['rgba(255,240,200,.9)', 'rgba(190,210,255,.8)'], 1, 2.6, 'sparkle');
  glow(ctx, 544, 52, 52, 'rgba(247,234,208,.4)');
  circle(ctx, 544, 52, 20, '#f7ead0');
  circle(ctx, 536, 46, 17, '#322a58');
  circle(ctx, 550, 60, 3.4, 'rgba(190,170,140,.6)');
  // buildings with brick, tiled roofs, chimneys, ivy
  const buildings = [[0, 168, '#6e4a5e'], [160, 190, '#7a5638'], [342, 150, '#5e4a72'], [484, 116, '#6e4a5e']];
  buildings.forEach(([x, w, color], bi) => {
    const g = ctx.createLinearGradient(0, 84, 0, 414);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(16,10,30,.55)');
    ctx.fillStyle = color;
    ctx.fillRect(x, 84, w, 330);
    ctx.fillStyle = g;
    ctx.fillRect(x, 84, w, 330);
    brickWall(ctx, x + 2, 88, w - 4, 322, 'rgba(20,12,34,.3)');
    poly(ctx, [[x - 7, 88], [x + w / 2, 44], [x + w + 7, 88]], '#3d2c50');
    roofTiles(ctx, x + 8, 70, w - 16, '#54406e');
    if (bi === 0 || bi === 2) {
      fillRR(ctx, x + w - 34, 34, 16, 34, 2, '#5e4a5e');
      for (let s = 0; s < 3; s++) {
        circle(ctx, x + w - 24 + s * 8, 26 - s * 12, 6 + s * 3.6, `rgba(230,220,240,${0.42 - s * 0.11})`);
      }
    }
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const wx = x + 18 + c * (w / 3);
        const wy = 108 + r * 62;
        if (bi === 1 && r === 0 && c === 1) continue;
        if (wy > 250 && bi !== 2) continue;
        windowUnit(ctx, wx, wy, 30, 40, (r + c + bi) % 3 !== 0, '#3d2c50',
          r === 1 && c === 0 ? ['#ff8fa3', '#c77dff'] : null);
      }
    }
  });
  vine(ctx, 158, 96, 210, 7610, '#c77dff');
  vine(ctx, 488, 110, 170, 7611, '#ff8fa3');
  vine(ctx, 16, 130, 190, 7612, '#ffd166');
  // street clock with glow
  glow(ctx, 300, 92, 62, 'rgba(255,233,189,.4)');
  line(ctx, 300, 42, 300, 60, '#2c2440', 6);
  circle(ctx, 300, 92, 35, '#fff6e0');
  ctx.strokeStyle = '#2c2440';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(300, 92, 35, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(ctx, 300 + Math.cos(a) * 27, 92 + Math.sin(a) * 27,
      300 + Math.cos(a) * 31.5, 92 + Math.sin(a) * 31.5, '#2c2440', i % 3 ? 2.2 : 3.6);
  }
  const hourA = right ? -0.5 : -2.2;
  const minA = right ? 2.4 : 0.6;
  line(ctx, 300, 92, 300 + Math.cos(hourA) * 17, 92 + Math.sin(hourA) * 17, '#2c2440', 5.5);
  line(ctx, 300, 92, 300 + Math.cos(minA) * 25, 92 + Math.sin(minA) * 25, '#b5533c', 4);
  circle(ctx, 300, 92, 4.4, '#2c2440');
  if (!right) bird(ctx, 92, 128, 0.85, '#9aa3b8');
  bird(ctx, 470, 118, 0.7, '#7d87a0', -1);
  bird(ctx, 196, 84, 0.55, '#8d84ad');
  // poster on the right building + small posters
  fillRR(ctx, 478, 158, 60, 76, 4, '#fff1d6');
  if (right) {
    poly(ctx, [[508, 172], [528, 208], [488, 208]], '#2a9d8f');
    circle(ctx, 508, 196, 9, '#ffd166');
  } else {
    circle(ctx, 508, 190, 19, '#e4572e');
    circle(ctx, 508, 190, 11, '#f2a541');
    circle(ctx, 508, 190, 5, '#fff1d6');
  }
  fillRR(ctx, 488, 216, 40, 6, 3, '#8a7a9e');
  fillRR(ctx, 494, 226, 28, 4, 2, '#b8a8cc');
  fillRR(ctx, 36, 168, 40, 52, 3, '#e8dcff');
  circle(ctx, 56, 188, 11, '#7c4dbd');
  fillRR(ctx, 44, 206, 24, 5, 2, '#8a7a9e');
  // bookshop front (left-centre), warm window, stacked books outside
  fillRR(ctx, 24, 268, 300, 146, 6, '#4a3428');
  const shopGlow = ctx.createLinearGradient(0, 286, 0, 398);
  shopGlow.addColorStop(0, '#ffeec4');
  shopGlow.addColorStop(1, '#f2c98a');
  ctx.fillStyle = shopGlow;
  rr(ctx, 40, 286, 268, 112, 5);
  ctx.fill();
  glow(ctx, 174, 342, 150, 'rgba(255,220,150,.35)');
  bookRow(ctx, 56, 344, [16, 13, 18, 12, 16, 14, 17, 13], ['#b5533c', '#2a7d8f', '#e9a13b', '#5e4a72', '#3e7d44']);
  bookRow(ctx, 56, 396, [14, 17, 12, 16, 13, 18, 14, 15], ['#4361ee', '#c94f6d', '#2a9d8f', '#e76f51', '#7fb069']);
  bookRow(ctx, 196, 344, [13, 16, 12, 15, 13], ['#7fb069', '#c94f6d', '#4361ee', '#e9a13b']);
  bookRow(ctx, 196, 396, [15, 12, 16, 13, 14], ['#2a9d8f', '#b5533c', '#5e4a72', '#e76f51']);
  lantern(ctx, 70, 316, 0.55, '#ffd166');
  lantern(ctx, 282, 316, 0.55, '#ff8fa3');
  if (!right) cat(ctx, 228, 318, 0.82, '#3d3454', '#8d84ad');
  signBoard(ctx, 132, 222, 156, 44, '#2c2440', right ? 'BUKU & TEH' : 'BUKU TUA', '#ffd98a', 22);
  awning(ctx, 30, 240, 290, 30, '#7a2e3f', '#fff1d6', 9);
  stringLights(ctx, 36, 282, 312, 282, 18, ['#ffd166', '#ff8fa3', '#7fd1c0'], -1);
  // right shopfront: curtain window (one curtain changed), books, globe
  fillRR(ctx, 356, 268, 220, 146, 6, '#54406e');
  brickWall(ctx, 358, 270, 216, 142, 'rgba(20,12,34,.3)');
  windowUnit(ctx, 380, 196, 84, 88, true, '#3d2c50', ['#ff8fa3', '#ffd166', '#c77dff']);
  poly(ctx, [[382, 198], [418, 198], [406, 282], [382, 282]], right ? '#2a9d8f' : '#c94f6d');
  poly(ctx, [[462, 198], [426, 198], [438, 282], [462, 282]], '#c94f6d');
  for (const cx of [392, 402, 442, 452]) line(ctx, cx, 202, cx - 4, 278, 'rgba(90,20,40,.35)', 2.4);
  fillRR(ctx, 372, 300, 180, 98, 5, '#ffe9bd');
  glow(ctx, 462, 349, 110, 'rgba(255,220,150,.3)');
  bookRow(ctx, 388, 352, [15, 12, 17, 13, 16, 12], ['#b5533c', '#2a7d8f', '#e9a13b', '#5e4a72'],
    right ? 3 : -1, '#06d6a0');
  bookRow(ctx, 388, 396, [13, 16, 12, 15, 14, 17], ['#4361ee', '#c94f6d', '#2a9d8f', '#e76f51']);
  circle(ctx, 518, 336, 21, '#7fb3c8');
  ellipse(ctx, 510, 328, 10, 7, '#4c9950', 0.5);
  ellipse(ctx, 526, 344, 8, 6, '#37955f', -0.4);
  ctx.strokeStyle = 'rgba(60,90,110,.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(518, 336, 21, 8, 0.4, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 518, 357, 518, 374, '#7c4f2a', 5);
  line(ctx, 502, 374, 534, 374, '#7c4f2a', 5);
  line(ctx, 494, 398, 520, 308, '#96683a', 6);
  line(ctx, 518, 398, 544, 308, '#96683a', 6);
  for (let i = 0; i < 4; i++) line(ctx, 501 + i * 6.5, 376 - i * 23, 525 + i * 6.5, 376 - i * 23, '#96683a', 5);
  // small awning: one stripe re-dyed
  awning(ctx, 384, 370, 162, 30, '#7a2e3f', '#fff1d6', 7, right ? 3 : -1, '#2a9d8f');
  // cobbled street with puddle reflections and clutter
  cobbleGround(ctx, 414, 86, '#55436e', '#6a5688', 7707);
  ellipse(ctx, 196, 468, 62, 10, 'rgba(160,190,230,.4)');
  ellipse(ctx, 196, 466, 40, 6, 'rgba(255,217,138,.45)');
  ellipse(ctx, 478, 452, 46, 8, 'rgba(160,190,230,.35)');
  lampPost(ctx, 556, 452, 1, !right);
  lampPost(ctx, 338, 458, 0.92, true);
  // book stacks and crates on the pavement
  for (const [sx, sy] of [[44, 446], [300, 452], [520, 470]]) {
    const cols = ['#b5533c', '#2a7d8f', '#e9a13b', '#5e4a72'];
    for (let i = 0; i < 4; i++) {
      fillRR(ctx, sx - 24 + (i % 2) * 5, sy - i * 11, 48 - i * 4, 10, 2.5, cols[(i + sx) % 4]);
      fillRR(ctx, sx - 20 + (i % 2) * 5, sy - i * 11 + 2.5, 40 - i * 4, 4, 2, 'rgba(255,248,232,.85)');
    }
  }
  crate(ctx, 392, 438, 78, 40, '#7a5638');
  pottedPlant(ctx, 584, 420, 0.78, '#54406e', '#c77dff');
  pottedPlant(ctx, 20, 424, 0.72, '#7a2e3f', '#ff8fa3');
  // bicycle with flower basket
  ellipse(ctx, 120, 482, 58, 7, 'rgba(16,10,30,.45)');
  ctx.strokeStyle = '#241c3c';
  ctx.lineWidth = 5;
  for (const wx of [78, 162]) {
    ctx.beginPath();
    ctx.arc(wx, 452, 27, 0, Math.PI * 2);
    ctx.stroke();
    for (let s = 0; s < 6; s++) {
      const a = (s * Math.PI) / 3;
      line(ctx, wx, 452, wx + Math.cos(a) * 25, 452 + Math.sin(a) * 25, 'rgba(201,206,221,.55)', 1.8);
    }
    circle(ctx, wx, 452, 4, '#c9cedd');
  }
  line(ctx, 78, 452, 112, 410, '#b5533c', 5.5);
  line(ctx, 112, 410, 150, 414, '#b5533c', 5.5);
  line(ctx, 150, 414, 162, 452, '#b5533c', 5.5);
  line(ctx, 112, 410, 120, 452, '#b5533c', 5.5);
  line(ctx, 120, 452, 78, 452, '#b5533c', 5.5);
  line(ctx, 104, 406, 122, 406, '#2c2440', 6.5);
  line(ctx, 150, 414, 146, 398, '#2c2440', 5);
  basket(ctx, 118, 398, 58, !right, '#ff8fa3');
  person(ctx, 262, 426, 0.88, '#b07a52', '#2a7d8f', '#3d3454', '#e9a13b', { band: '#7a2e3f' });
  person(ctx, 448, 442, 0.76, '#8a5a3b', '#c94f6d', '#2c2440', '#ffd166', { band: '#2a7d8f' });
  finish(ctx, 'rgba(190,170,255,.08)');
}

function monstera(ctx, x, y, scale, leaves) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (let i = 0; i < leaves; i++) {
    const a = -2.4 + i * (2.6 / Math.max(1, leaves - 1));
    const lx = Math.cos(a) * 46;
    const ly = -54 + Math.sin(a) * 35;
    ctx.strokeStyle = '#2e6b34';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(lx * 0.5, ly * 0.6, lx, ly);
    ctx.stroke();
    ellipse(ctx, lx, ly, 25, 15.5, i % 2 ? '#37955f' : '#2e7d4f', a + 0.5);
    ellipse(ctx, lx - 5, ly - 4, 10.5, 6, 'rgba(255,255,255,.24)', a + 0.5);
    line(ctx, lx - 14, ly + 4, lx + 14, ly - 5, 'rgba(16,60,30,.45)', 2.2);
    for (const t of [-0.5, 0, 0.5]) {
      circle(ctx, lx + t * 22, ly - t * 8, 2.6, 'rgba(223,243,228,.55)');
    }
  }
  ctx.restore();
}

function butterflySmall(ctx, x, y, color = '#7fd1c0') {
  ellipse(ctx, x - 10, y - 6, 11, 8, color, -0.7);
  ellipse(ctx, x + 10, y - 6, 11, 8, color, 0.7);
  ellipse(ctx, x - 8, y + 5, 8, 6, color, 0.6);
  ellipse(ctx, x + 8, y + 5, 8, 6, color, -0.6);
  circle(ctx, x - 10, y - 7, 2.6, 'rgba(255,255,255,.85)');
  circle(ctx, x + 10, y - 7, 2.6, 'rgba(255,255,255,.85)');
  ellipse(ctx, x, y, 3.5, 10, '#3d2c50');
}

function orchid(ctx, x, y, color, altBloom = null) {
  poly(ctx, [[x - 20, y], [x + 20, y], [x + 14, y + 30], [x - 14, y + 30]], '#b5533c');
  fillRR(ctx, x - 22, y - 6, 44, 10, 4, '#8a3f2a');
  line(ctx, x - 16, y + 14, x + 16, y + 14, 'rgba(255,246,224,.6)', 2.6);
  ctx.strokeStyle = '#2e7d4f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y - 4);
  ctx.quadraticCurveTo(x - 6, y - 42, x + 8, y - 66);
  ctx.stroke();
  const blooms = [[-16, -34, 0.8], [14, -48, 0.95], [2, -70, 1.1], [-20, -56, 0.7]];
  blooms.forEach(([dx, dy, s], bi) => {
    const c = altBloom && bi === 2 ? altBloom : color;
    for (let p = 0; p < 5; p++) {
      const a = (p * Math.PI * 2) / 5 - 0.5;
      ellipse(ctx, x + dx + Math.cos(a) * 10 * s, y + dy + Math.sin(a) * 10 * s,
        10 * s, 6.5 * s, c, a);
      ellipse(ctx, x + dx + Math.cos(a) * 7 * s, y + dy + Math.sin(a) * 7 * s,
        5 * s, 3 * s, 'rgba(255,255,255,.4)', a);
    }
    circle(ctx, x + dx, y + dy, 4.5 * s, '#fff3cf');
    circle(ctx, x + dx, y + dy, 2 * s, '#e9a13b');
  });
  ellipse(ctx, x - 18, y - 12, 17, 7, '#37955f', -0.5);
  ellipse(ctx, x + 18, y - 10, 17, 7, '#2e7d4f', 0.5);
}

function wateringCan(ctx, x, y, color, stripe) {
  ellipse(ctx, x, y + 26, 34, 6, 'rgba(30,50,36,.3)');
  const g = ctx.createLinearGradient(x - 26, 0, x + 26, 0);
  g.addColorStop(0, 'rgba(0,0,0,.25)');
  g.addColorStop(0.4, color);
  g.addColorStop(1, 'rgba(0,0,0,.28)');
  ctx.fillStyle = color;
  rr(ctx, x - 26, y - 22, 52, 46, 9);
  ctx.fill();
  ctx.fillStyle = g;
  rr(ctx, x - 26, y - 22, 52, 46, 9);
  ctx.fill();
  fillRR(ctx, x - 26, y - 4, 52, 11, 3, stripe);
  for (let i = 0; i < 4; i++) circle(ctx, x - 16 + i * 11, y + 1.5, 2.6, 'rgba(255,246,224,.9)');
  poly(ctx, [[x - 24, y - 8], [x - 52, y - 30], [x - 44, y - 38], [x - 18, y - 20]], color);
  ellipse(ctx, x - 49, y - 36, 9.5, 6.5, color, -0.6);
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 30, y - 2, 17, -1.2, 1.2);
  ctx.stroke();
  fillRR(ctx, x - 12, y - 34, 24, 14, 5, color);
  ellipse(ctx, x, y - 34, 12, 4.5, 'rgba(140,200,230,.85)');
  for (let i = 0; i < 5; i++) {
    line(ctx, x - 54 - i * 3, y - 28 + i * 2, x - 64 - i * 4, y - 6 + i * 3, 'rgba(120,190,220,.85)', 2.5);
  }
}

function patternedPot(ctx, x, y, patterned) {
  ellipse(ctx, x, y + 56, 36, 7, 'rgba(30,50,36,.3)');
  const g = ctx.createLinearGradient(x - 34, 0, x + 34, 0);
  g.addColorStop(0, 'rgba(0,0,0,.24)');
  g.addColorStop(0.4, '#c96f4a');
  g.addColorStop(1, 'rgba(0,0,0,.26)');
  ctx.fillStyle = '#c96f4a';
  ctx.beginPath();
  ctx.moveTo(x - 34, y);
  ctx.lineTo(x + 34, y);
  ctx.lineTo(x + 25, y + 52);
  ctx.lineTo(x - 25, y + 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 34, y);
  ctx.lineTo(x + 34, y);
  ctx.lineTo(x + 25, y + 52);
  ctx.lineTo(x - 25, y + 52);
  ctx.closePath();
  ctx.fill();
  fillRR(ctx, x - 38, y - 10, 76, 14, 5, '#a85638');
  fillRR(ctx, x - 38, y - 10, 76, 5, 2, 'rgba(255,230,200,.5)');
  if (patterned) {
    for (let i = 0; i < 5; i++) {
      poly(ctx, [[x - 26 + i * 13, y + 30], [x - 19 + i * 13, y + 14], [x - 12 + i * 13, y + 30]], '#fff1d6');
    }
    line(ctx, x - 28, y + 38, x + 28, y + 38, '#fff1d6', 4);
    for (let i = 0; i < 5; i++) circle(ctx, x - 20 + i * 10, y + 45, 2.4, '#fff1d6');
  }
}

function drawGlasshouse(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#e6f5e6'], [0.55, '#bfe6cf'], [1, '#7fb894']]);
  // distant garden through the glass
  tree(ctx, 96, 300, 0.9, '#5b7a52', '#6fae7e');
  tree(ctx, 512, 310, 0.8, '#5b7a52', '#5da873');
  bush(ctx, 300, 330, 1.15, '#6fae7e', '#ffd166', 7801);
  // glass arch panes with reflections
  ctx.strokeStyle = 'rgba(255,255,255,.8)';
  ctx.lineWidth = 5;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 100, 500);
    ctx.quadraticCurveTo(300, -190 + Math.abs(i - 3) * 26, 600 - i * 100, 500);
    ctx.stroke();
  }
  for (const y of [84, 168, 262, 366]) {
    ctx.beginPath();
    ctx.moveTo(0, y + 26);
    ctx.quadraticCurveTo(300, y - 42, 600, y + 26);
    ctx.stroke();
  }
  poly(ctx, [[120, 30], [190, 30], [60, 420], [0, 420]], 'rgba(255,255,255,.14)');
  poly(ctx, [[430, 20], [500, 20], [380, 500], [300, 500]], 'rgba(255,246,200,.16)');
  sunDisc(ctx, 516, 60, 23, '#fff3b0', 'rgba(255,240,170,.5)');
  // stone floor with mossy joints and a stepping path
  cobbleGround(ctx, 448, 52, '#8aa88a', '#a4c2a0', 7808);
  for (const [px, py, s] of [[300, 462, 1], [296, 484, 1.2]]) {
    ellipse(ctx, px, py, 34 * s, 10 * s, '#c9c2a6');
    ellipse(ctx, px - 6, py - 3, 20 * s, 6 * s, 'rgba(255,250,235,.55)');
  }
  vine(ctx, 34, 30, 250, 7810, '#ff8fa3');
  vine(ctx, 566, 24, 270, 7811, '#ffd166');
  vine(ctx, 196, 8, 150, 7812, '#c77dff');
  // hanging baskets (some blooms turned purple)
  for (const [x, y] of [[140, 120], [300, 84], [452, 112]]) {
    line(ctx, x, 0, x, y - 24, 'rgba(60,90,60,.7)', 3);
    const fill = x === 140 && right ? '#c77dff' : '#ff8fa3';
    basket(ctx, x, y, 66, true, fill);
    if (x === 140 && right) {
      circle(ctx, x - 18, y - 14, 10, '#ff8fa3');
      circle(ctx, x + 16, y - 12, 10, '#ff8fa3');
    }
    scatter(ctx, x * 3, 14, { x: x - 32, y: y - 36, w: 64, h: 28 },
      ['#37955f', '#43a866', '#ffd166'], 3, 5.5, 'leaf');
  }
  if (!right) {
    ellipse(ctx, 440, 124, 15, 10, '#f2a541', -0.7);
    ellipse(ctx, 464, 124, 15, 10, '#f2a541', 0.7);
    ellipse(ctx, 443, 140, 11, 8, '#e4572e', 0.6);
    ellipse(ctx, 461, 140, 11, 8, '#e4572e', -0.6);
    circle(ctx, 440, 122, 3, 'rgba(255,255,255,.9)');
    circle(ctx, 464, 122, 3, 'rgba(255,255,255,.9)');
    ellipse(ctx, 452, 132, 4, 13, '#3d2c50');
  }
  butterflySmall(ctx, 210, 150);
  butterflySmall(ctx, 96, 196, '#c77dff');
  butterflySmall(ctx, 512, 186, '#ff8fa3');
  // orchid table with tools and seed packets
  fillRR(ctx, 172, 268, 184, 14, 5, '#7c4f2a');
  plankBand(ctx, 172, 268, 184, 14, 'rgba(124,79,42,.6)', 7813);
  line(ctx, 194, 282, 188, 350, '#6b4426', 7);
  line(ctx, 334, 282, 340, 350, '#6b4426', 7);
  line(ctx, 192, 322, 338, 322, '#6b4426', 5);
  orchid(ctx, 262, 262, '#ff5d8f', right ? '#4361ee' : null);
  orchid(ctx, 204, 266, '#ffd166');
  orchid(ctx, 320, 266, '#c77dff');
  for (const [px, c] of [[232, '#2a9d8f'], [292, '#e4572e']]) {
    fillRR(ctx, px, 248, 17, 22, 2.5, c);
    circle(ctx, px + 8.5, 257, 4.4, '#fff3cf');
  }
  signBoard(ctx, 520, 252, 78, 36, '#fff6e0', right ? 'MAWAR' : 'ANGGREK', '#2e6b34', 14.5);
  line(ctx, 520, 270, 520, 332, '#7c4f2a', 5);
  // fountain with ripples and lily pads
  ellipse(ctx, 330, 404, 100, 27, '#7fa8ba');
  ellipse(ctx, 330, 398, 100, 25, '#c4e2ee');
  waveLines(ctx, 7820, 12, { x: 246, y: 384, w: 168, h: 26 }, 'rgba(255,255,255,.65)');
  poly(ctx, [[250, 398], [410, 398], [388, 434], [272, 434]], '#7fa8ba');
  for (let i = 0; i < 6; i++) line(ctx, 268 + i * 26, 402, 280 + i * 22, 430, 'rgba(50,80,96,.4)', 3);
  ellipse(ctx, 272, 396, 17, 7, '#37955f', -0.2);
  circle(ctx, 272, 392, 5.5, '#ff8fa3');
  ellipse(ctx, 388, 400, 14, 6, '#2e7d4f', 0.25);
  fillRR(ctx, 318, 330, 24, 64, 8, '#8fb4c4');
  ellipse(ctx, 330, 332, 46, 13.5, '#a8cbd8');
  ellipse(ctx, 330, 330, 34, 9, '#cfe8f2');
  if (right) {
    ellipse(ctx, 330, 316, 21, 15, '#4c9950');
    circle(ctx, 317, 303, 8.5, '#4c9950');
    circle(ctx, 343, 303, 8.5, '#4c9950');
    circle(ctx, 317, 302, 3.2, '#20301c');
    circle(ctx, 343, 302, 3.2, '#20301c');
    ellipse(ctx, 330, 323, 12, 8, '#cdeac0');
    circle(ctx, 322, 312, 2.6, '#2e6b34');
    circle(ctx, 338, 310, 2.6, '#2e6b34');
  } else {
    ellipse(ctx, 330, 314, 15, 20, '#eef4f2', 0.25);
    ellipse(ctx, 326, 318, 9, 13, '#cfe0dc', 0.25);
    ctx.strokeStyle = '#dfe9e6';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(338, 300);
    ctx.quadraticCurveTo(354, 284, 345, 271);
    ctx.stroke();
    circle(ctx, 345, 269, 8, '#eef4f2');
    poly(ctx, [[351, 267], [370, 273], [351, 277]], '#f2a541');
    circle(ctx, 347, 268, 1.9, '#241733');
    line(ctx, 326, 332, 326, 348, '#8a7a5e', 3.5);
    line(ctx, 336, 332, 336, 348, '#8a7a5e', 3.5);
  }
  for (const dx of [-54, -27, 27, 54]) {
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(330, 336);
    ctx.quadraticCurveTo(330 + dx * 0.7, 358, 330 + dx, 396);
    ctx.stroke();
    circle(ctx, 330 + dx, 398, 3, 'rgba(255,255,255,.8)');
  }
  // watering can (stripe changed), patterned pot, snail, monstera, bench
  wateringCan(ctx, 142, 404, '#2a9d8f', right ? '#e4572e' : '#ffd166');
  patternedPot(ctx, 478, 386, !right);
  monstera(ctx, 478, 368, 0.85, 6);
  monstera(ctx, 64, 450, 1, 7);
  monstera(ctx, 392, 454, 0.9, right ? 4 : 7);
  if (!right) {
    ellipse(ctx, 196, 444, 18, 9.5, '#e8c98a');
    circle(ctx, 188, 436, 12.5, '#c94f6d');
    ctx.strokeStyle = '#8a3350';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(188, 436, 7.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(188, 436, 3.6, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, 209, 438, 215, 425, '#e8c98a', 3.5);
    line(ctx, 203, 436, 205, 423, '#e8c98a', 3.5);
    circle(ctx, 215, 424, 3, '#40301c');
    circle(ctx, 205, 422, 3, '#40301c');
  }
  fillRR(ctx, 222, 448, 140, 13, 5, '#7c4f2a');
  plankBand(ctx, 222, 448, 140, 13, 'rgba(124,79,42,.55)', 7821);
  fillRR(ctx, 222, 424, 140, 10, 5, '#96683a');
  fillRR(ctx, 222, 408, 140, 9, 4, '#96683a');
  line(ctx, 238, 461, 238, 484, '#6b4426', 7);
  line(ctx, 346, 461, 346, 484, '#6b4426', 7);
  fillRR(ctx, 270, 431, 44, 16, 3, right ? '#4361ee' : '#c94f6d');
  fillRR(ctx, 270, 431, 44, 5.5, 2, 'rgba(255,240,210,.85)');
  line(ctx, 292, 431, 292, 447, 'rgba(255,240,210,.7)', 2.4);
  basket(ctx, 556, 452, 64, !right, '#ffd166');
  tree(ctx, 96, 332, 0.62, '#6b4426', '#37955f');
  tree(ctx, 548, 350, 0.55, '#6b4426', '#2e7d4f');
  // side shelves of seedlings, jars and tools fill the glass walls
  for (const shelfX of [14, 482]) {
    for (const shelfY of [298, 356, 414]) {
      fillRR(ctx, shelfX, shelfY, 104, 9, 4, '#7c4f2a');
      fillRR(ctx, shelfX, shelfY, 104, 3.5, 2, 'rgba(255,230,200,.45)');
      for (let i = 0; i < 3; i++) {
        const px = shelfX + 19 + i * 34;
        poly(ctx, [[px - 11, shelfY], [px + 11, shelfY], [px + 8, shelfY - 18], [px - 8, shelfY - 18]],
          ['#c96f4a', '#2e7d74', '#b5533c'][i]);
        ellipse(ctx, px - 7, shelfY - 26, 10, 6, '#37955f', -0.6);
        ellipse(ctx, px + 7, shelfY - 28, 10, 6, '#2e7d4f', 0.6);
        ellipse(ctx, px, shelfY - 33, 8, 5, '#43a866', 0.1);
        circle(ctx, px, shelfY - 36, 4.6, ['#ff8fa3', '#ffd166', '#c77dff'][i]);
      }
    }
  }
  pottedPlant(ctx, 150, 462, 0.8, '#b5533c', '#ff5d8f');
  pottedPlant(ctx, 452, 466, 0.75, '#2e7d74', '#ffd166');
  grassTufts(ctx, 7830, 26, { x: 8, y: 452, w: 584, h: 42 }, ['#37955f', '#4c9950']);
  scatter(ctx, 7831, 40, { x: 8, y: 120, w: 584, h: 300 },
    ['rgba(255,255,255,.5)'], 1.2, 2.6, 'sparkle');
  finish(ctx, 'rgba(255,250,210,.12)');
}

function carouselHorse(ctx, x, y, body, saddle, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ellipse(ctx, 0, 38, 34, 6, 'rgba(16,10,30,.4)');
  line(ctx, 0, -68, 0, 32, '#c9b8e8', 5);
  circle(ctx, 0, -68, 4.5, '#ffd166');
  ellipse(ctx, 0, 0, 30, 15.5, body, -0.12);
  ellipse(ctx, -4, 4, 19, 9, 'rgba(190,150,110,.3)', -0.12);
  poly(ctx, [[22, -8], [38, -31], [49, -24], [34, 2]], body);
  poly(ctx, [[36, -31], [45, -44], [49, -29]], body);
  ellipse(ctx, 29, -21, 8.5, 17, '#e9a13b', 0.5);
  for (let i = 0; i < 3; i++) line(ctx, 24 + i * 5, -34 + i * 8, 18 + i * 5, -20 + i * 8, '#c97e2e', 2.6);
  circle(ctx, 43, -27, 2.5, '#241733');
  poly(ctx, [[44, -20], [52, -16], [44, -12]], 'rgba(190,150,110,.5)');
  fillRR(ctx, -15, -19, 30, 17, 6, saddle);
  fillRR(ctx, -15, -19, 30, 6, 3, 'rgba(255,246,224,.55)');
  circle(ctx, 0, -10, 3.4, '#ffd166');
  line(ctx, -20, 10, -31, 31, body, 7.5);
  line(ctx, -8, 13, -4, 33, body, 7.5);
  line(ctx, 16, 11, 29, 29, body, 7.5);
  line(ctx, 24, 6, 37, 21, body, 7.5);
  for (const [hx, hy] of [[-31, 32], [-4, 34], [29, 30], [37, 22]]) {
    ellipse(ctx, hx, hy, 5.5, 3.4, '#5e4a72');
  }
  ctx.strokeStyle = '#e9a13b';
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -6);
  ctx.quadraticCurveTo(-46, 4, -39, 26);
  ctx.stroke();
  ctx.restore();
}

function drawNightFair(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#120e2e'], [0.5, '#2c1e52'], [1, '#4a2c5e']]);
  scatter(ctx, 7909, 130, { x: 6, y: 6, w: 588, h: 220 },
    ['rgba(255,240,200,.95)', 'rgba(190,210,255,.85)'], 1, 2.8, 'sparkle');
  // small fireworks in the corners
  for (const [fx, fy, c] of [[168, 62, '#ff8fa3'], [428, 44, '#7fd1c0']]) {
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      line(ctx, fx + Math.cos(a) * 7, fy + Math.sin(a) * 7,
        fx + Math.cos(a) * 21, fy + Math.sin(a) * 21, c, 2.4);
      circle(ctx, fx + Math.cos(a) * 24, fy + Math.sin(a) * 24, 2.2, c);
    }
    glow(ctx, fx, fy, 34, 'rgba(255,220,170,.35)');
  }
  glow(ctx, 84, 70, 64, 'rgba(247,234,208,.42)');
  circle(ctx, 84, 70, 27, '#f7ead0');
  if (!right) circle(ctx, 99, 62, 23, '#1a1440');
  else {
    circle(ctx, 74, 62, 5, 'rgba(190,170,140,.55)');
    circle(ctx, 92, 80, 4, 'rgba(190,170,140,.5)');
    circle(ctx, 84, 54, 3, 'rgba(190,170,140,.5)');
  }
  if (!right) {
    const sx = 500;
    const sy = 66;
    glow(ctx, sx, sy, 36, 'rgba(255,233,168,.55)');
    poly(ctx, [[sx, sy - 18], [sx + 5, sy - 5], [sx + 18, sy - 4], [sx + 7, sy + 3],
      [sx + 11, sy + 16], [sx, sy + 8], [sx - 11, sy + 16], [sx - 7, sy + 3],
      [sx - 18, sy - 4], [sx - 5, sy - 5]], '#ffe9a8');
  }
  // ferris wheel with lit rim and detailed cabins
  const fx = 300;
  const fy = 196;
  const fr = 118;
  glow(ctx, fx, fy, 150, 'rgba(160,130,230,.28)');
  line(ctx, fx - 64, 422, fx, fy, '#8d84ad', 9.5);
  line(ctx, fx + 64, 422, fx, fy, '#8d84ad', 9.5);
  line(ctx, fx - 44, 356, fx + 44, 356, '#8d84ad', 6);
  ctx.strokeStyle = '#c9b8e8';
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.arc(fx, fy, fr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(fx, fy, fr - 27, 0, Math.PI * 2);
  ctx.stroke();
  const cabinColors = ['#ff5d8f', '#ffd166', '#06d6a0', '#3a86ff', '#ff8fa3', '#f2a541', '#7fd1c0', '#c77dff'];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.4;
    const cx = fx + Math.cos(a) * fr;
    const cy = fy + Math.sin(a) * fr;
    line(ctx, fx, fy, cx, cy, 'rgba(201,184,232,.65)', 3.5);
    const isTop = i === 6;
    const c = isTop && right ? '#ff5d8f' : cabinColors[i];
    line(ctx, cx, cy, cx, cy + 8, '#8d84ad', 4);
    glow(ctx, cx, cy + 22, 26, 'rgba(255,220,150,.3)');
    fillRR(ctx, cx - 20, cy + 6, 40, 31, 9, c);
    fillRR(ctx, cx - 20, cy + 6, 40, 10, 5, 'rgba(255,255,255,.42)');
    fillRR(ctx, cx - 13, cy + 18, 26, 13, 4, 'rgba(255,243,207,.92)');
    circle(ctx, cx - 6, cy + 24, 3.6, '#8a5a3b');
    circle(ctx, cx + 6, cy + 24, 3.6, '#5e4a72');
  }
  circle(ctx, fx, fy, 18, '#ffd166');
  circle(ctx, fx, fy, 10, '#fff3cf');
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16;
    const bx = fx + Math.cos(a) * fr;
    const by = fy + Math.sin(a) * fr;
    glow(ctx, bx, by, 11, 'rgba(255,220,150,.4)');
    circle(ctx, bx, by, 4, ['#ffd166', '#ff8fa3', '#7fd1c0'][i % 3]);
  }
  // flag pole + balloons
  line(ctx, 468, 302, 468, 162, '#8d84ad', 6);
  poly(ctx, [[468, 164], [510, 179], [468, 195]], right ? '#06d6a0' : '#ff5d8f');
  circle(ctx, 468, 160, 6, '#ffd166');
  for (const [bx, by, color] of [[100, 166, '#3a86ff'], [126, 196, right ? '#06d6a0' : '#ff5d8f'], [154, 162, '#ffd166'], [76, 206, '#c77dff']]) {
    line(ctx, bx, by + 30, 126, 270, 'rgba(255,240,220,.55)', 1.8);
    glow(ctx, bx, by, 34, 'rgba(255,220,170,.25)');
    ellipse(ctx, bx, by, 24, 30, color);
    ellipse(ctx, bx - 8, by - 10, 7, 12, 'rgba(255,255,255,.5)', 0.4);
    poly(ctx, [[bx - 5, by + 30], [bx + 5, by + 30], [bx, by + 39]], color);
  }
  // fairground: confetti path, stalls and crowd to the bottom edge
  gradRect(ctx, 0, 416, 600, 84, '#3d2660', '#241739');
  ctx.fillStyle = '#3d2660';
  ctx.fillRect(0, 416, 600, 84);
  poly(ctx, [[212, 500], [388, 500], [348, 420], [252, 420]], '#54406e');
  for (let i = 0; i < 4; i++) {
    line(ctx, 238 + i * 8, 492 - i * 20, 362 - i * 8, 492 - i * 20, 'rgba(255,217,138,.35)', 3);
  }
  scatter(ctx, 8001, 110, { x: 6, y: 422, w: 588, h: 72 },
    ['rgba(255,214,150,.5)', 'rgba(255,143,163,.5)', 'rgba(127,209,192,.5)', 'rgba(199,125,255,.45)'], 1.8, 4);
  // striped tent (two stripes re-dyed)
  groundShadow(ctx, 168, 402, 92, 0.35);
  poly(ctx, [[82, 400], [168, 250], [254, 400]], '#fff1d6');
  for (let i = 0; i < 5; i++) {
    const t0 = i / 5;
    const t1 = (i + 0.5) / 5;
    const c = right && (i === 1 || i === 3) ? '#2a9d8f' : '#d94f3d';
    poly(ctx, [[82 + 172 * t0, 400], [168, 250], [82 + 172 * t1, 400]], c);
  }
  for (let i = 0; i < 9; i++) circle(ctx, 92 + i * 19, 398, 5, i % 2 ? '#ffd166' : '#ff8fa3');
  poly(ctx, [[145, 400], [168, 328], [191, 400]], '#3d2c50');
  glow(ctx, 168, 372, 34, 'rgba(255,220,140,.4)');
  line(ctx, 168, 250, 168, 222, '#8d84ad', 5);
  poly(ctx, [[168, 222], [200, 232], [168, 243]], '#ffd166');
  stringLights(ctx, 16, 236, 584, 236, 42, ['#ffd166', '#ff8fa3', '#7fd1c0', '#fff3cf'],
    right ? 10 : -1, '#ff5d8f');
  stringLights(ctx, 60, 300, 540, 300, 34, ['#ff8fa3', '#7fd1c0', '#ffd166'], -1);
  glow(ctx, 330, 282, 86, 'rgba(255,220,140,.30)');
  signBoard(ctx, 330, 282, 128, 44, '#54406e', right ? 'PASAR SENJA' : 'PASAR MALAM', '#ffd98a', 18.5);
  // carousel with canopy trim and prize plush shelf
  groundShadow(ctx, 430, 436, 84, 0.35);
  poly(ctx, [[354, 324], [430, 260], [506, 324]], '#7a2e5e');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[354 + i * 25.3, 324], [430, 260], [367 + i * 25.3, 324]], i % 2 ? '#ffd166' : '#ff5d8f');
  }
  for (let i = 0; i < 8; i++) {
    glow(ctx, 366 + i * 18.5, 326, 12, 'rgba(255,220,150,.45)');
    circle(ctx, 366 + i * 18.5, 326, 4.4, ['#ffd166', '#7fd1c0'][i % 2]);
  }
  line(ctx, 430, 260, 430, 430, '#c9b8e8', 8.5);
  fillRR(ctx, 358, 420, 144, 15, 6, '#5e35a0');
  fillRR(ctx, 358, 420, 144, 5, 2, 'rgba(255,217,138,.6)');
  carouselHorse(ctx, 392, 392, '#fff6e8', '#3a86ff', 1);
  carouselHorse(ctx, 464, 392, '#ffe9c9', right ? '#06d6a0' : '#d94f3d', -1);
  // popcorn cart (one stripe re-dyed) + candy jars
  groundShadow(ctx, 104, 480, 58, 0.35);
  fillRR(ctx, 54, 404, 100, 60, 7, '#fff6e8');
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, 54 + i * 25, 404, 12.5, 60, 3, right && i === 2 ? '#2a9d8f' : '#d94f3d');
  }
  fillRR(ctx, 48, 388, 112, 18, 7, '#8a4a3a');
  for (let i = 0; i < 9; i++) {
    circle(ctx, 64 + i * 11, 386 - (i % 3) * 6, 9.5, '#fff3cf');
    circle(ctx, 61 + i * 11, 382 - (i % 3) * 6, 3.4, '#ffffff');
  }
  jar(ctx, 168, 440, 0.72, '#ff5d8f', '#a83a5e');
  jar(ctx, 196, 444, 0.62, '#06d6a0', '#048a6e');
  circle(ctx, 76, 470, 13.5, '#2c2440');
  circle(ctx, 134, 470, 13.5, '#2c2440');
  circle(ctx, 76, 470, 5, '#c9b8e8');
  circle(ctx, 134, 470, 5, '#c9b8e8');
  // ticket booth with bunting and prize shelf
  groundShadow(ctx, 252, 482, 48, 0.35);
  fillRR(ctx, 214, 404, 78, 76, 7, '#54406e');
  brickWall(ctx, 216, 406, 74, 72, 'rgba(20,12,34,.35)');
  poly(ctx, [[205, 406], [253, 370], [301, 406]], '#ffd166');
  for (let i = 0; i < 5; i++) circle(ctx, 222 + i * 16, 402 - Math.abs(i - 2) * -4, 3.6, '#ff5d8f');
  fillRR(ctx, 230, 420, 46, 42, 5, '#ffe9bd');
  glow(ctx, 253, 441, 36, 'rgba(255,220,140,.4)');
  text(ctx, right ? '8' : '3', 253, 442, 31, '#7a2e5e');
  bunting(ctx, 214, 414, 292, 414, 12, ['#ff5d8f', '#ffd166', '#06d6a0'], 5);
  // game stall prizes on the right edge
  fillRR(ctx, 516, 386, 76, 62, 6, '#3d2660');
  awning(ctx, 512, 362, 84, 24, '#7c4dbd', '#fff1d6', 5);
  for (const [px, c] of [[534, '#ff8fa3'], [556, '#7fd1c0'], [576, '#ffd166']]) {
    circle(ctx, px, 402, 11, c);
    circle(ctx, px - 8, 392, 5.5, c);
    circle(ctx, px + 8, 392, 5.5, c);
    circle(ctx, px - 3.5, 400, 1.9, '#241733');
    circle(ctx, px + 3.5, 400, 1.9, '#241733');
    ellipse(ctx, px, 408, 5, 3.6, 'rgba(255,248,232,.85)');
  }
  basket(ctx, 552, 462, 58, true, '#ff5d8f');
  if (!right) cat(ctx, 520, 452, 0.85, '#8d7ab0', '#e8dcff');
  person(ctx, 322, 448, 0.82, '#b07a52', '#ff8fa3', '#2c1e52', '#ffd166', { band: '#ff5d8f' });
  person(ctx, 368, 462, 0.68, '#8a5a3b', '#7fd1c0', '#3d2660', '#fff1d6', { band: '#06d6a0' });
  lantern(ctx, 36, 330, 0.8, '#ff5d8f');
  lantern(ctx, 572, 322, 0.8, '#ffd166');
  finish(ctx, 'rgba(160,130,255,.08)');
}

const PAINTERS = {
  market: drawMarket,
  harbor: drawHarbor,
  terraces: drawTerraces,
  bookstreet: drawBookStreet,
  glasshouse: drawGlasshouse,
  nightfair: drawNightFair,
};

export function drawScene(ctx, sceneId, variant) {
  const painter = PAINTERS[sceneId] || drawMarket;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 600, 500);
  ctx.clip();
  painter(ctx, variant === 'right');
  ctx.restore();
}

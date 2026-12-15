// The six twin paintings. Each painter draws the same scene twice; the
// right-hand twin applies that scene's designed mutations (see config.js).
// Decorative scatter is reseeded identically for both panels.

import {
  awning, basket, bird, bunting, cat, circle, cloud, crate, ellipse,
  fillRR, fruitPile, groundShadow, gull, jar, lampPost, line, palm,
  person, poly, rr, scatter, signBoard, skyGradient, stringLights,
  sunDisc, text, tree, umbrella,
} from './paint.js';

function volcano(ctx, x, baseY, w, h, body, cap) {
  poly(ctx, [[x - w / 2, baseY], [x - w * 0.12, baseY - h], [x + w * 0.12, baseY - h], [x + w / 2, baseY]], body);
  poly(ctx, [[x - w * 0.12, baseY - h], [x + w * 0.12, baseY - h], [x + w * 0.2, baseY - h * 0.78],
    [x + w * 0.06, baseY - h * 0.84], [x - w * 0.05, baseY - h * 0.76], [x - w * 0.2, baseY - h * 0.8]], cap);
  line(ctx, x - w * 0.3, baseY - h * 0.35, x - w * 0.05, baseY - h * 0.72, 'rgba(255,255,255,.18)', 5);
  line(ctx, x + w * 0.34, baseY - h * 0.3, x + w * 0.08, baseY - h * 0.7, 'rgba(0,0,0,.14)', 5);
}

function houseRow(ctx, y, palette) {
  const houses = [[-10, 150, 92], [128, 128, 76], [244, 168, 100], [400, 132, 82], [520, 120, 94]];
  houses.forEach(([x, w, h], i) => {
    fillRR(ctx, x, y - h, w, h, 3, palette[i % palette.length]);
    poly(ctx, [[x - 8, y - h], [x + w / 2, y - h - 34], [x + w + 8, y - h]], i % 2 ? '#8a4a3a' : '#74402f');
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        fillRR(ctx, x + 14 + c * (w / 3), y - h + 16 + r * 34, 20, 24, 3,
          (r + c + i) % 3 ? 'rgba(255,226,160,.9)' : 'rgba(70,54,92,.85)');
      }
    }
  });
}

function stall(ctx, cx, awningA, awningB, counter) {
  line(ctx, cx - 82, 196, cx - 82, 392, '#6b4426', 8);
  line(ctx, cx + 82, 196, cx + 82, 392, '#6b4426', 8);
  fillRR(ctx, cx - 88, 322, 176, 70, 5, counter);
  fillRR(ctx, cx - 94, 312, 188, 16, 6, '#7c4f2a');
  for (let i = 0; i < 5; i++) line(ctx, cx - 70 + i * 35, 330, cx - 70 + i * 35, 386, 'rgba(60,34,16,.4)', 3);
  awning(ctx, cx - 96, 158, 184, 40, awningA, awningB);
}

function drawMarket(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#ffe3ae'], [0.45, '#ffc98f'], [1, '#f7a56b']]);
  sunDisc(ctx, 528, 58, 27, '#fff0b8', 'rgba(255,214,130,.4)');
  if (!right) cloud(ctx, 148, 66, 1, 'rgba(255,250,238,.95)');
  cloud(ctx, 372, 44, 0.72, 'rgba(255,244,224,.85)');
  cloud(ctx, 512, 112, 0.55, 'rgba(255,240,218,.7)');
  volcano(ctx, 302, 218, 430, 150, '#7d6a9e', '#f4e8f2');
  houseRow(ctx, 236, ['#e8b07d', '#d98e6a', '#eac493', '#cf8663', '#e2a878']);
  if (!right) bird(ctx, 76, 116, 0.95, '#3d6e8f');
  bird(ctx, 548, 150, 0.7, '#8f4a6e', -1);
  stringLights(ctx, 36, 96, 564, 96, 46, ['#ffd166', '#ff8fa3', '#7fd1c0', '#fff3cf'],
    right ? 8 : -1, '#8b5cf6');
  fillRR(ctx, 0, 388, 600, 112, 0, '#c98a5a');
  fillRR(ctx, 0, 388, 600, 14, 0, '#dda06e');
  scatter(ctx, 7101, 70, { x: 8, y: 404, w: 584, h: 86 }, ['rgba(120,70,40,.35)', 'rgba(255,220,175,.4)'], 2, 5);
  stall(ctx, 110, '#d94f3d', '#fff1d6', '#a9713f');
  stall(ctx, 300, right ? '#7c4dbd' : '#1f8a80', '#fff6e0', '#96683a');
  stall(ctx, 490, '#e9a13b', '#fff1d6', '#a9713f');
  // left stall: coffee sign, jars, sacks
  signBoard(ctx, 104, 262, 92, 42, '#5b3a24', right ? 'TEH' : 'KOPI', '#ffe9bd', 24);
  jar(ctx, 52, 292, 0.9, '#b5533c', '#7c3423');
  jar(ctx, 84, 296, 0.75, '#2e7d74', '#1c554e');
  jar(ctx, 150, 294, 0.85, '#e0a458', '#a9712f');
  basket(ctx, 58, 402, 72, true, '#d94f3d');
  basket(ctx, 140, 408, 66, true, '#7fb069');
  // middle stall: fruit mountain, bananas, scales
  fruitPile(ctx, 246, 306, '#e4572e', '#3e7d44');
  fruitPile(ctx, 300, 300, '#f2c14e', '#3e7d44');
  fruitPile(ctx, 352, 306, '#9b5de5', '#3e7d44');
  fruitPile(ctx, 172, 352, right ? '#8ac926' : '#f28c28', '#3e7d44');
  crate(ctx, 128, 362, 92, 44);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(438, 214);
    ctx.quadraticCurveTo(424 + i * 8, 244, 436 + i * 7, 262);
    ctx.stroke();
  }
  line(ctx, 300, 238, 300, 268, '#5b4326', 4);
  line(ctx, 272, 252, 328, 252, '#5b4326', 4);
  poly(ctx, [[258, 252], [286, 252], [272, 270]], '#c98a3d');
  poly(ctx, [[314, 252], [342, 252], [328, 270]], '#c98a3d');
  // right stall: cloth bolts and pots
  ['#3a86ff', '#ff5d8f', '#06d6a0', '#ffd166'].forEach((color, i) => {
    fillRR(ctx, 438 + i * 27, 248, 20, 62, 8, color);
    fillRR(ctx, 438 + i * 27, 248, 20, 12, 6, 'rgba(255,255,255,.35)');
  });
  jar(ctx, 548, 296, 0.8, '#4361ee', '#2b3a8f');
  // people and cat
  groundShadow(ctx, 364, 398, 34);
  person(ctx, 364, 348, 1, '#b07a52', '#2a9d8f', '#e76f51', right ? '#7c4dbd' : '#f2c14e');
  // woven rug and foreground market clutter
  poly(ctx, [[196, 500], [404, 500], [372, 446], [228, 446]], '#b5533c');
  poly(ctx, [[216, 500], [384, 500], [360, 458], [240, 458]], '#e9a13b');
  poly(ctx, [[244, 500], [356, 500], [342, 470], [258, 470]], '#2a7d8f');
  for (const [sx, sy, sc] of [[252, 440, '#c9a35f'], [348, 438, '#a9713f']]) {
    ellipse(ctx, sx, sy, 24, 20, sc);
    fillRR(ctx, sx - 10, sy - 26, 20, 12, 5, sc);
    ellipse(ctx, sx, sy - 8, 15, 6, 'rgba(255,240,210,.5)');
  }
  for (const [hx, hy, flip] of [[96, 472, 1], [512, 478, -1]]) {
    ctx.save();
    ctx.translate(hx, hy);
    ctx.scale(flip, 1);
    ellipse(ctx, 0, 0, 17, 12, '#fff6e8');
    circle(ctx, 14, -11, 8, '#fff6e8');
    poly(ctx, [[21, -12], [31, -8], [21, -5]], '#f2a541');
    circle(ctx, 12, -19, 5, '#d94f3d');
    poly(ctx, [[-15, -4], [-27, -16], [-22, 4]], '#e9c46a');
    circle(ctx, 16, -12, 1.8, '#241733');
    line(ctx, -3, 11, -3, 19, '#f2a541', 2.5);
    line(ctx, 5, 11, 5, 19, '#f2a541', 2.5);
    ctx.restore();
  }
  groundShadow(ctx, 168, 492, 30);
  person(ctx, 168, 442, 0.92, '#8a5a3b', '#e9c46a', '#264653', '#d94f3d');
  crate(ctx, 430, 402, 106, 50);
  if (!right) cat(ctx, 482, 382, 0.95, '#e08a3c', '#fff1d6');
  basket(ctx, 552, 414, 64, true, '#f2c14e');
  bunting(ctx, 16, 206, 196, 190, 26, ['#d94f3d', '#ffd166', '#2a9d8f', '#ff8fa3'], 7);
  bunting(ctx, 404, 190, 588, 208, 26, ['#2a9d8f', '#ff8fa3', '#ffd166', '#3a86ff'], 7);
}

function boat(ctx, x, y, scale, hull, sail, emblem) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  line(ctx, 0, 0, 0, -118, '#5b4326', 6);
  poly(ctx, [[6, -112], [6, -18], [66, -18]], sail);
  poly(ctx, [[-6, -104], [-6, -18], [-52, -18]], 'rgba(255,248,232,.92)');
  if (emblem === 'sun') {
    circle(ctx, 28, -58, 14, '#f2a541');
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, 28 + Math.cos(a) * 17, -58 + Math.sin(a) * 17,
        28 + Math.cos(a) * 24, -58 + Math.sin(a) * 24, '#f2a541', 3.5);
    }
  } else if (emblem === 'moon') {
    circle(ctx, 28, -58, 15, '#4361ee');
    circle(ctx, 36, -64, 13, sail);
  }
  poly(ctx, [[-72, 0], [78, 0], [54, 30], [-46, 30]], hull);
  fillRR(ctx, -72, -8, 150, 12, 5, 'rgba(255,240,210,.5)');
  ctx.restore();
}

function drawHarbor(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#ffd9c2'], [0.4, '#ffb59e'], [0.62, '#f28c7a'], [1, '#7fb3c8']]);
  sunDisc(ctx, 300, 252, 34, '#fff0b8', 'rgba(255,190,120,.45)');
  cloud(ctx, 150, 58, 0.8, 'rgba(255,240,228,.9)');
  cloud(ctx, 448, 96, 0.62, 'rgba(255,236,220,.8)');
  if (!right) gull(ctx, 492, 74, 1.15, '#4a3a5e');
  gull(ctx, 392, 56, 0.9, '#5e4a72');
  gull(ctx, 210, 96, 0.8, '#5e4a72');
  gull(ctx, 548, 140, 0.75, '#6b557f');
  volcano(ctx, 512, 286, 300, 104, '#6d5b8f', '#e9d8ec');
  // sea
  const sea = ctx.createLinearGradient(0, 272, 0, 500);
  sea.addColorStop(0, '#5e9db8');
  sea.addColorStop(1, '#2c5f7c');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 272, 600, 228);
  scatter(ctx, 7202, 90, { x: 6, y: 282, w: 588, h: 150 },
    ['rgba(255,235,200,.55)', 'rgba(255,255,255,.4)'], 2, 6, 'sparkle');
  for (let i = 0; i < 7; i++) {
    fillRR(ctx, 268 + (i % 3) * 22 - i * 3, 292 + i * 22, 64 - i * 4, 6, 3, 'rgba(255,205,130,.55)');
  }
  // lighthouse on its rock
  poly(ctx, [[28, 330], [156, 330], [132, 272], [54, 272]], '#5e4a72');
  poly(ctx, [[70, 282], [114, 282], [106, 150], [78, 150]], '#fff6e8');
  poly(ctx, [[74, 238], [110, 238], [107, 196], [77, 196]], right ? '#2a9d8f' : '#d94f3d');
  poly(ctx, [[77, 176], [107, 176], [106, 150], [78, 150]], right ? '#2a9d8f' : '#d94f3d');
  fillRR(ctx, 80, 118, 24, 32, 4, '#ffd98a');
  poly(ctx, [[72, 118], [112, 118], [92, 92]], '#3d2c50');
  circle(ctx, 92, 134, 7, '#fff3cf');
  fillRR(ctx, 84, 250, 16, 32, 7, '#3d2c50');
  // harbour building with windows
  fillRR(ctx, 128, 238, 118, 96, 4, '#e8b07d');
  poly(ctx, [[120, 240], [187, 204], [254, 240]], '#8a4a3a');
  [[196, 254], [222, 254], [140, 292], [196, 292], [222, 292]].forEach(([x, y]) => {
    fillRR(ctx, x, y, 20, 24, 3, '#ffd98a');
    line(ctx, x + 10, y, x + 10, y + 24, 'rgba(120,80,40,.55)', 2.5);
  });
  fillRR(ctx, 156, 254, 24, 28, 3, right ? '#4a3a5e' : '#ffe9a8');
  line(ctx, 168, 254, 168, 282, 'rgba(120,80,40,.55)', 2.5);
  text(ctx, 'IKAN', 187, 228, 17, '#ffe9bd');
  // boats
  boat(ctx, 300, 322, 1.12, '#b5533c', '#fff3d9', right ? 'moon' : 'sun');
  boat(ctx, 452, 338, 0.78, '#2a7d8f', '#ffe9c9', 'none');
  boat(ctx, 150, 352, 0.55, '#4361ee', '#fff3d9', 'none');
  // flag pole on the point
  line(ctx, 408, 252, 408, 132, '#4a3423', 5);
  poly(ctx, [[408, 134], [446, 146], [408, 160]], right ? '#2a9d8f' : '#d94f3d');
  circle(ctx, 408, 130, 5, '#ffd166');
  // buoy
  ellipse(ctx, 486, 392, 30, 8, 'rgba(255,255,255,.35)');
  poly(ctx, [[466, 384], [506, 384], [496, 352], [476, 352]], right ? '#7c4dbd' : '#e4572e');
  fillRR(ctx, 472, 364, 28, 9, 3, '#fff6e8');
  circle(ctx, 486, 346, 7, '#ffd166');
  // pier foreground
  poly(ctx, [[0, 500], [0, 428], [600, 404], [600, 500]], '#8a5f3a');
  for (let i = 0; i < 9; i++) line(ctx, i * 72, 500, i * 72 + 26, 410, 'rgba(70,42,20,.45)', 4);
  line(ctx, 0, 448, 600, 426, 'rgba(70,42,20,.4)', 4);
  line(ctx, 0, 476, 600, 458, 'rgba(70,42,20,.4)', 4);
  // pier number post
  line(ctx, 548, 404, 548, 318, '#5b4326', 7);
  fillRR(ctx, 522, 262, 52, 48, 7, '#fff6e8');
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 4;
  rr(ctx, 522, 262, 52, 48, 7);
  ctx.stroke();
  text(ctx, right ? '9' : '5', 548, 287, 34, '#8a4a3a');
  // fish crate, barrels, rope
  crate(ctx, 158, 402, 112, 48);
  if (!right) {
    for (const [dx, dy, flip] of [[-30, -8, 1], [2, -14, -1], [32, -6, 1]]) {
      ctx.save();
      ctx.translate(214 + dx, 408 + dy);
      ctx.scale(flip, 1);
      ellipse(ctx, 0, 0, 24, 10, '#9fc6d8');
      poly(ctx, [[20, 0], [36, -11], [36, 11]], '#6fa3ba');
      circle(ctx, -14, -3, 3, '#20303c');
      ctx.restore();
    }
  }
  for (const [x, y] of [[76, 438], [112, 444]]) {
    fillRR(ctx, x - 20, y - 30, 40, 58, 12, '#9a6636');
    line(ctx, x - 20, y - 12, x + 20, y - 12, '#5b4326', 4);
    line(ctx, x - 20, y + 12, x + 20, y + 12, '#5b4326', 4);
  }
  if (right) {
    for (const r of [30, 21, 12]) {
      ctx.strokeStyle = '#c9a35f';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(356, 440, r, r * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  basket(ctx, 452, 442, 70, true, '#e4572e');
  lampPost(ctx, 40, 452, 0.82, true);
}

function terraceBand(ctx, y, h, color, water, wave) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, y + wave);
  for (let x = 0; x <= 600; x += 60) {
    ctx.quadraticCurveTo(x + 30, y - wave, x + 60, y + wave);
  }
  ctx.lineTo(600, y + h);
  ctx.lineTo(0, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.moveTo(0, y + wave + 4);
  for (let x = 0; x <= 600; x += 60) {
    ctx.quadraticCurveTo(x + 30, y - wave + 4, x + 60, y + wave + 4);
  }
  ctx.lineTo(600, y + 20);
  ctx.lineTo(0, y + 20);
  ctx.closePath();
  ctx.fill();
}

function drawTerraces(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#bfe8f5'], [0.5, '#e6f6d8'], [1, '#fdf3c9']]);
  sunDisc(ctx, 66, 56, 25, '#fff3b0', 'rgba(255,230,150,.45)');
  if (!right) cloud(ctx, 150, 62, 0.9, 'rgba(255,255,255,.95)');
  cloud(ctx, 330, 44, 0.66, 'rgba(255,255,255,.85)');
  volcano(ctx, 176, 252, 400, 168, '#5e8f6e', '#eef7e8');
  volcano(ctx, 486, 262, 330, 128, '#4c7d5e', '#e2f0dc');
  // kite
  line(ctx, 452, 118, 398, 252, 'rgba(70,60,80,.6)', 1.8);
  poly(ctx, [[452, 48], [486, 84], [452, 122], [418, 84]], right ? '#7c4dbd' : '#e4572e');
  poly(ctx, [[452, 48], [486, 84], [452, 84]], right ? '#9d7bd8' : '#f2a541');
  poly(ctx, [[452, 122], [418, 84], [452, 84]], right ? '#5e35a0' : '#c73e2e');
  for (let i = 0; i < 4; i++) {
    const t = i / 4;
    poly(ctx, [[452 - t * 30 - 8, 124 + t * 62], [452 - t * 30 + 8, 124 + t * 62],
      [452 - t * 30, 138 + t * 62]], ['#ffd166', '#2a9d8f', '#ff8fa3', '#3a86ff'][i]);
  }
  terraceBand(ctx, 238, 52, '#7fb069', 'rgba(190,232,245,.8)', 7);
  terraceBand(ctx, 286, 54, '#5da85c', 'rgba(170,224,240,.8)', 8);
  terraceBand(ctx, 336, 56, '#4c9950', 'rgba(190,232,245,.75)', 7);
  terraceBand(ctx, 388, 58, '#3e8a44', 'rgba(160,218,238,.7)', 8);
  terraceBand(ctx, 442, 58, '#33753a', 'rgba(190,232,245,.65)', 7);
  scatter(ctx, 7303, 130, { x: 4, y: 252, w: 592, h: 238 },
    ['rgba(255,255,255,.5)', 'rgba(220,255,200,.45)'], 1.5, 4, 'sparkle');
  scatter(ctx, 7404, 90, { x: 4, y: 300, w: 592, h: 190 },
    ['#2e6b34', '#79c25e', '#a7d97c'], 3, 7, 'leaf');
  // hut
  fillRR(ctx, 66, 196, 104, 66, 4, '#c9a35f');
  poly(ctx, [[52, 198], [118, 152], [184, 198]], '#8a5a2b');
  poly(ctx, [[66, 198], [118, 164], [170, 198]], '#a9713f');
  fillRR(ctx, 100, 202, 36, 34, 3, right ? '#ffd98a' : '#4a5e72');
  line(ctx, 118, 202, 118, 236, '#7c4f2a', 4);
  fillRR(ctx, 142, 222, 24, 40, 3, '#7c4f2a');
  // scarecrow
  line(ctx, 300, 318, 300, 238, '#7c4f2a', 7);
  line(ctx, 258, 268, 342, 258, '#7c4f2a', 6);
  poly(ctx, [[276, 316], [324, 316], [314, 252], [286, 252]], '#3a86ff');
  poly(ctx, [[286, 252], [314, 252], [310, 284], [290, 284]], '#ffcf56');
  circle(ctx, 300, 240, 15, '#e8c98a');
  ellipse(ctx, 300, 232, 27, 7, right ? '#7c4dbd' : '#e9a13b');
  fillRR(ctx, 286, 212, 28, 20, 6, right ? '#7c4dbd' : '#e9a13b');
  circle(ctx, 295, 240, 2, '#40301c');
  circle(ctx, 305, 240, 2, '#40301c');
  for (const dx of [-42, 42]) {
    for (let i = 0; i < 4; i++) line(ctx, 300 + dx, 264, 300 + dx + (i - 1.5) * 7, 284, '#e9c46a', 3.5);
  }
  palm(ctx, 509, 296, 0.92, !right);
  palm(ctx, 44, 330, 0.7, true);
  tree(ctx, 566, 372, 0.72, '#6b4426', '#3e8a44');
  umbrella(ctx, 420, 330, 0.95, right ? '#7c4dbd' : '#e4572e', '#fff1d6');
  person(ctx, 420, 392, 0.9, '#8a5a3b', '#ffd166', '#2a6f4e', '#e9a13b');
  // ducks in the pond band
  const duck = (x, y, flip) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ellipse(ctx, 0, 0, 24, 13, '#fffaf0');
    circle(ctx, 18, -13, 10, '#fffaf0');
    poly(ctx, [[26, -14], [40, -10], [26, -6]], '#f2a541');
    circle(ctx, 20, -15, 2.2, '#241733');
    ellipse(ctx, -4, -3, 13, 7, '#e8dcc4', -0.3);
    ctx.restore();
    ellipse(ctx, x, y + 13, 30, 5, 'rgba(255,255,255,.45)');
  };
  if (!right) duck(196, 356, 1);
  duck(268, 372, -1);
  duck(120, 386, 1);
  // flower patch, basket, sign
  scatter(ctx, 7505, 42, { x: 448, y: 368, w: 92, h: 46 },
    right ? ['#9b5de5', '#c77dff', '#7c4dbd'] : ['#ff8fa3', '#ffd166', '#fff1d6'], 3.5, 6.5);
  basket(ctx, 96, 424, 76, !right, '#f2c14e');
  signBoard(ctx, 330, 448, 96, 40, right ? '#2a6f4e' : '#7c4f2a', right ? 'PADI' : 'SAWAH', '#fff6e0', 21);
  bird(ctx, 224, 150, 0.75, '#3d6e8f');
  bird(ctx, 566, 108, 0.65, '#8f4a6e', -1);
}

function bookRow(ctx, x, y, widths, colors, changedIndex = -1, changedColor = '#7c4dbd') {
  let cx = x;
  widths.forEach((w, i) => {
    fillRR(ctx, cx, y - 44 - (i % 3) * 5, w, 44 + (i % 3) * 5, 2,
      i === changedIndex ? changedColor : colors[i % colors.length]);
    fillRR(ctx, cx + 2, y - 38 - (i % 3) * 5, w - 4, 5, 2, 'rgba(255,240,210,.75)');
    cx += w + 3;
  });
  fillRR(ctx, x - 6, y, cx - x + 8, 8, 3, '#6b4426');
}

function drawBookStreet(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#2e2a55'], [0.55, '#57406e'], [1, '#8a5a6e']]);
  scatter(ctx, 7606, 70, { x: 6, y: 8, w: 588, h: 150 }, ['rgba(255,240,200,.85)'], 1, 2.4, 'sparkle');
  circle(ctx, 544, 52, 20, '#f7ead0');
  circle(ctx, 536, 46, 17, '#3a3462');
  // buildings
  const buildings = [[0, 168, '#6e4a5e'], [160, 190, '#7a5638'], [342, 150, '#5e4a72'], [484, 116, '#6e4a5e']];
  buildings.forEach(([x, w, color], bi) => {
    fillRR(ctx, x, 84, w, 330, 0, color);
    poly(ctx, [[x - 6, 88], [x + w / 2, 46], [x + w + 6, 88]], '#3d2c50');
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const wx = x + 18 + c * (w / 3);
        const wy = 108 + r * 62;
        if (bi === 1 && r === 0 && c === 1) continue; // clock tower window space
        fillRR(ctx, wx, wy, 30, 40, 12, (r + c + bi) % 3 ? '#ffd98a' : '#463a63');
        line(ctx, wx + 15, wy, wx + 15, wy + 40, 'rgba(90,60,40,.6)', 3);
      }
    }
  });
  // street clock
  line(ctx, 300, 46, 300, 62, '#2c2440', 6);
  circle(ctx, 300, 92, 34, '#fff6e0');
  ctx.strokeStyle = '#2c2440';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(300, 92, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(ctx, 300 + Math.cos(a) * 27, 92 + Math.sin(a) * 27,
      300 + Math.cos(a) * 31, 92 + Math.sin(a) * 31, '#2c2440', 2.5);
  }
  const hourA = right ? -0.5 : -2.2;
  const minA = right ? 2.4 : 0.6;
  line(ctx, 300, 92, 300 + Math.cos(hourA) * 17, 92 + Math.sin(hourA) * 17, '#2c2440', 5);
  line(ctx, 300, 92, 300 + Math.cos(minA) * 25, 92 + Math.sin(minA) * 25, '#b5533c', 4);
  circle(ctx, 300, 92, 4, '#2c2440');
  if (!right) bird(ctx, 92, 128, 0.85, '#9aa3b8');
  bird(ctx, 470, 118, 0.7, '#7d87a0', -1);
  // poster on the right building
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
  // bookshop front (left-centre)
  fillRR(ctx, 24, 268, 300, 146, 6, '#4a3428');
  fillRR(ctx, 40, 286, 268, 112, 5, '#ffe9bd');
  bookRow(ctx, 56, 344, [16, 13, 18, 12, 16, 14, 17, 13], ['#b5533c', '#2a7d8f', '#e9a13b', '#5e4a72', '#3e7d44']);
  bookRow(ctx, 56, 396, [14, 17, 12, 16, 13, 18, 14, 15], ['#4361ee', '#c94f6d', '#2a9d8f', '#e76f51', '#7fb069']);
  bookRow(ctx, 196, 344, [13, 16, 12, 15, 13], ['#7fb069', '#c94f6d', '#4361ee', '#e9a13b']);
  bookRow(ctx, 196, 396, [15, 12, 16, 13, 14], ['#2a9d8f', '#b5533c', '#5e4a72', '#e76f51']);
  if (!right) cat(ctx, 228, 318, 0.82, '#3d3454', '#8d84ad');
  signBoard(ctx, 132, 222, 150, 44, '#2c2440', right ? 'BUKU & TEH' : 'BUKU TUA', '#ffd98a', 22);
  awning(ctx, 30, 240, 290, 30, '#7a2e3f', '#fff1d6', 9);
  // right shopfront with curtain window and small awning
  fillRR(ctx, 356, 268, 220, 146, 6, '#54406e');
  fillRR(ctx, 380, 196, 84, 88, 6, '#ffd98a');
  poly(ctx, [[380, 196], [416, 196], [404, 284], [380, 284]], right ? '#2a9d8f' : '#c94f6d');
  poly(ctx, [[464, 196], [428, 196], [440, 284], [464, 284]], right ? '#2a9d8f' : '#c94f6d');
  line(ctx, 422, 196, 422, 284, 'rgba(90,60,40,.6)', 4);
  fillRR(ctx, 372, 300, 180, 98, 5, '#ffe9bd');
  bookRow(ctx, 388, 352, [15, 12, 17, 13, 16, 12], ['#b5533c', '#2a7d8f', '#e9a13b', '#5e4a72'],
    right ? 3 : -1, '#06d6a0');
  bookRow(ctx, 388, 396, [13, 16, 12, 15, 14, 17], ['#4361ee', '#c94f6d', '#2a9d8f', '#e76f51']);
  // a globe and a leaning ladder in the right window
  circle(ctx, 516, 338, 21, '#7fb3c8');
  ellipse(ctx, 508, 330, 10, 7, '#4c9950', 0.5);
  ellipse(ctx, 524, 346, 8, 6, '#37955f', -0.4);
  line(ctx, 516, 359, 516, 374, '#7c4f2a', 5);
  line(ctx, 500, 374, 532, 374, '#7c4f2a', 5);
  line(ctx, 496, 398, 522, 306, '#96683a', 6);
  line(ctx, 520, 398, 546, 306, '#96683a', 6);
  for (let i = 0; i < 4; i++) line(ctx, 503 + i * 6.5, 376 - i * 23, 527 + i * 6.5, 376 - i * 23, '#96683a', 5);
  if (right) {
    fillRR(ctx, 384, 372, 168, 32, 8, '#7a2e3f');
  } else {
    awning(ctx, 384, 372, 160, 30, '#7a2e3f', '#fff1d6', 7);
  }
  // cobbled street
  fillRR(ctx, 0, 414, 600, 86, 0, '#4a3a5e');
  scatter(ctx, 7707, 80, { x: 6, y: 420, w: 588, h: 72 },
    ['rgba(255,220,180,.28)', 'rgba(20,14,34,.4)'], 3, 7);
  lampPost(ctx, 556, 452, 1, !right);
  lampPost(ctx, 338, 458, 0.92, true);
  // bicycle with flower basket
  ctx.strokeStyle = '#2c2440';
  ctx.lineWidth = 5;
  for (const wx of [78, 162]) {
    ctx.beginPath();
    ctx.arc(wx, 452, 27, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, wx, 452, 4, '#c9cedd');
  }
  line(ctx, 78, 452, 112, 410, '#b5533c', 5);
  line(ctx, 112, 410, 150, 414, '#b5533c', 5);
  line(ctx, 150, 414, 162, 452, '#b5533c', 5);
  line(ctx, 112, 410, 120, 452, '#b5533c', 5);
  line(ctx, 120, 452, 78, 452, '#b5533c', 5);
  line(ctx, 104, 406, 122, 406, '#2c2440', 6);
  line(ctx, 150, 414, 146, 398, '#2c2440', 5);
  basket(ctx, 118, 398, 56, !right, '#ff8fa3');
  person(ctx, 262, 424, 0.88, '#b07a52', '#2a7d8f', '#3d3454', '#e9a13b');
}

function monstera(ctx, x, y, scale, leaves) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (let i = 0; i < leaves; i++) {
    const a = -2.4 + i * (2.6 / Math.max(1, leaves - 1));
    const lx = Math.cos(a) * 44;
    const ly = -52 + Math.sin(a) * 34;
    line(ctx, 0, 0, lx, ly, '#2e6b34', 4);
    ellipse(ctx, lx, ly, 24, 15, i % 2 ? '#37955f' : '#2e7d4f', a + 0.5);
    ellipse(ctx, lx - 5, ly - 4, 10, 6, 'rgba(255,255,255,.22)', a + 0.5);
  }
  ctx.restore();
}

function drawGlasshouse(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#dff3e4'], [0.6, '#bfe6cf'], [1, '#8fc7a8']]);
  // glass arch panes
  ctx.strokeStyle = 'rgba(255,255,255,.75)';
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
  sunDisc(ctx, 516, 62, 24, '#fff3b0', 'rgba(255,240,170,.5)');
  poly(ctx, [[470, 40], [560, 40], [420, 500], [300, 500]], 'rgba(255,246,200,.16)');
  fillRR(ctx, 0, 452, 600, 48, 0, '#7a9e7e');
  scatter(ctx, 7808, 60, { x: 6, y: 456, w: 588, h: 38 }, ['rgba(255,255,255,.35)', 'rgba(40,80,50,.3)'], 2, 5);
  // hanging baskets
  for (const [x, y] of [[140, 120], [300, 84], [452, 112]]) {
    line(ctx, x, 0, x, y - 22, 'rgba(60,90,60,.7)', 3);
    basket(ctx, x, y, 64, true, x === 140 && right ? '#9b5de5' : '#ff8fa3');
    scatter(ctx, x * 3, 12, { x: x - 30, y: y - 34, w: 60, h: 26 }, ['#37955f', '#ff8fa3', '#ffd166'], 3, 5.5, 'leaf');
  }
  if (!right) {
    // butterfly
    ellipse(ctx, 440, 124, 15, 10, '#f2a541', -0.7);
    ellipse(ctx, 464, 124, 15, 10, '#f2a541', 0.7);
    ellipse(ctx, 443, 140, 11, 8, '#e4572e', 0.6);
    ellipse(ctx, 461, 140, 11, 8, '#e4572e', -0.6);
    ellipse(ctx, 452, 132, 4, 13, '#3d2c50');
  }
  butterflySmall(ctx, 210, 150);
  // orchid table
  fillRR(ctx, 176, 268, 176, 14, 5, '#7c4f2a');
  line(ctx, 196, 282, 190, 348, '#6b4426', 7);
  line(ctx, 332, 282, 338, 348, '#6b4426', 7);
  orchid(ctx, 262, 262, right ? '#4361ee' : '#ff5d8f');
  orchid(ctx, 206, 266, '#ffd166');
  orchid(ctx, 318, 266, '#c77dff');
  signBoard(ctx, 520, 252, 74, 36, '#fff6e0', right ? 'MAWAR' : 'ANGGREK', '#2e6b34', 15);
  line(ctx, 520, 270, 520, 330, '#7c4f2a', 5);
  // fountain
  ellipse(ctx, 330, 402, 96, 26, '#9fc6d8');
  ellipse(ctx, 330, 396, 96, 24, '#c4e2ee');
  poly(ctx, [[252, 396], [408, 396], [388, 432], [272, 432]], '#7fa8ba');
  fillRR(ctx, 318, 330, 24, 62, 8, '#8fb4c4');
  ellipse(ctx, 330, 332, 44, 13, '#a8cbd8');
  if (right) {
    // frog statue instead of the heron
    ellipse(ctx, 330, 316, 20, 14, '#4c9950');
    circle(ctx, 318, 304, 8, '#4c9950');
    circle(ctx, 342, 304, 8, '#4c9950');
    circle(ctx, 318, 303, 3, '#20301c');
    circle(ctx, 342, 303, 3, '#20301c');
    ellipse(ctx, 330, 322, 12, 8, '#cdeac0');
  } else {
    ellipse(ctx, 330, 314, 15, 20, '#eef4f2', 0.25);
    ctx.strokeStyle = '#dfe9e6';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(338, 300);
    ctx.quadraticCurveTo(352, 284, 344, 272);
    ctx.stroke();
    circle(ctx, 344, 270, 8, '#eef4f2');
    poly(ctx, [[350, 268], [368, 274], [350, 278]], '#f2a541');
    line(ctx, 326, 332, 326, 348, '#8a7a5e', 3.5);
    line(ctx, 336, 332, 336, 348, '#8a7a5e', 3.5);
  }
  for (const dx of [-52, -26, 26, 52]) {
    ctx.strokeStyle = 'rgba(255,255,255,.8)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(330, 336);
    ctx.quadraticCurveTo(330 + dx * 0.7, 356, 330 + dx, 394);
    ctx.stroke();
  }
  // watering can, patterned pot, snail, monstera, bench
  wateringCan(ctx, 142, 404, right ? '#e4572e' : '#2a9d8f');
  patternedPot(ctx, 478, 386, !right);
  monstera(ctx, 478, 368, 0.85, 6);
  monstera(ctx, 66, 448, 1, 7);
  monstera(ctx, 392, 452, 0.9, right ? 4 : 7);
  if (!right) {
    ellipse(ctx, 196, 442, 17, 9, '#e8c98a');
    circle(ctx, 188, 434, 12, '#c94f6d');
    ctx.strokeStyle = '#8a3350';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(188, 434, 7, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, 208, 436, 214, 424, '#e8c98a', 3.5);
    line(ctx, 202, 434, 204, 422, '#e8c98a', 3.5);
    circle(ctx, 214, 423, 3, '#40301c');
    circle(ctx, 204, 421, 3, '#40301c');
  }
  fillRR(ctx, 226, 448, 132, 13, 5, '#7c4f2a');
  fillRR(ctx, 226, 424, 132, 10, 5, '#96683a');
  line(ctx, 240, 461, 240, 482, '#6b4426', 7);
  line(ctx, 344, 461, 344, 482, '#6b4426', 7);
  fillRR(ctx, 272, 432, 42, 15, 3, right ? '#4361ee' : '#c94f6d');
  fillRR(ctx, 272, 432, 42, 5, 2, 'rgba(255,240,210,.8)');
  basket(ctx, 556, 452, 62, !right, '#ffd166');
  tree(ctx, 96, 330, 0.62, '#6b4426', '#37955f');
  tree(ctx, 548, 348, 0.55, '#6b4426', '#2e7d4f');
  // side shelves of seedlings fill the glass walls
  for (const shelfX of [18, 486]) {
    for (const shelfY of [300, 356]) {
      fillRR(ctx, shelfX, shelfY, 96, 9, 4, '#7c4f2a');
      for (let i = 0; i < 3; i++) {
        const px = shelfX + 18 + i * 32;
        poly(ctx, [[px - 11, shelfY], [px + 11, shelfY], [px + 8, shelfY - 18], [px - 8, shelfY - 18]], '#c96f4a');
        ellipse(ctx, px - 7, shelfY - 26, 10, 6, '#37955f', -0.6);
        ellipse(ctx, px + 7, shelfY - 28, 10, 6, '#2e7d4f', 0.6);
        circle(ctx, px, shelfY - 32, 4.5, ['#ff8fa3', '#ffd166', '#c77dff'][i]);
      }
    }
  }
}

function butterflySmall(ctx, x, y) {
  ellipse(ctx, x - 10, y - 6, 11, 8, '#7fd1c0', -0.7);
  ellipse(ctx, x + 10, y - 6, 11, 8, '#7fd1c0', 0.7);
  ellipse(ctx, x, y, 3.5, 10, '#3d2c50');
}

function orchid(ctx, x, y, color) {
  poly(ctx, [[x - 20, y], [x + 20, y], [x + 14, y + 30], [x - 14, y + 30]], '#b5533c');
  fillRR(ctx, x - 22, y - 6, 44, 10, 4, '#8a3f2a');
  ctx.strokeStyle = '#2e7d4f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y - 4);
  ctx.quadraticCurveTo(x - 6, y - 42, x + 8, y - 66);
  ctx.stroke();
  for (const [dx, dy, s] of [[-16, -34, 0.8], [14, -48, 0.95], [2, -70, 1.1], [-20, -56, 0.7]]) {
    for (let p = 0; p < 5; p++) {
      const a = (p * Math.PI * 2) / 5 - 0.5;
      ellipse(ctx, x + dx + Math.cos(a) * 10 * s, y + dy + Math.sin(a) * 10 * s,
        10 * s, 6.5 * s, color, a);
    }
    circle(ctx, x + dx, y + dy, 4.5 * s, '#fff3cf');
  }
  ellipse(ctx, x - 18, y - 12, 17, 7, '#37955f', -0.5);
  ellipse(ctx, x + 18, y - 10, 17, 7, '#2e7d4f', 0.5);
}

function wateringCan(ctx, x, y, color) {
  fillRR(ctx, x - 26, y - 22, 52, 44, 9, color);
  poly(ctx, [[x - 24, y - 8], [x - 52, y - 30], [x - 44, y - 38], [x - 18, y - 20]], color);
  ellipse(ctx, x - 49, y - 36, 9, 6, color, -0.6);
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 30, y - 2, 17, -1.2, 1.2);
  ctx.stroke();
  fillRR(ctx, x - 12, y - 34, 24, 14, 5, color);
  for (let i = 0; i < 4; i++) {
    line(ctx, x - 54 - i * 3, y - 28 + i * 2, x - 62 - i * 4, y - 8 + i * 3, 'rgba(120,190,220,.8)', 2.5);
  }
}

function patternedPot(ctx, x, y, patterned) {
  poly(ctx, [[x - 34, y], [x + 34, y], [x + 25, y + 52], [x - 25, y + 52]], '#c96f4a');
  fillRR(ctx, x - 38, y - 10, 76, 14, 5, '#a85638');
  if (patterned) {
    for (let i = 0; i < 5; i++) {
      poly(ctx, [[x - 26 + i * 13, y + 30], [x - 19 + i * 13, y + 14], [x - 12 + i * 13, y + 30]], '#fff1d6');
    }
    line(ctx, x - 28, y + 38, x + 28, y + 38, '#fff1d6', 4);
  }
}

function drawNightFair(ctx, right) {
  skyGradient(ctx, 600, 500, [[0, '#171233'], [0.55, '#2c1e52'], [1, '#4a2c5e']]);
  scatter(ctx, 7909, 110, { x: 6, y: 6, w: 588, h: 210 }, ['rgba(255,240,200,.9)', 'rgba(190,210,255,.8)'], 1, 2.6, 'sparkle');
  if (right) {
    circle(ctx, 84, 70, 27, '#f7ead0');
  } else {
    circle(ctx, 84, 70, 27, '#f7ead0');
    circle(ctx, 98, 62, 23, '#1d1640');
  }
  if (!right) {
    // the bright star that goes out
    const sx = 500;
    const sy = 66;
    poly(ctx, [[sx, sy - 17], [sx + 5, sy - 5], [sx + 17, sy - 4], [sx + 7, sy + 3],
      [sx + 10, sy + 15], [sx, sy + 8], [sx - 10, sy + 15], [sx - 7, sy + 3],
      [sx - 17, sy - 4], [sx - 5, sy - 5]], '#ffe9a8');
  }
  // ferris wheel
  const fx = 300;
  const fy = 196;
  const fr = 118;
  line(ctx, fx - 62, 420, fx, fy, '#8d84ad', 9);
  line(ctx, fx + 62, 420, fx, fy, '#8d84ad', 9);
  ctx.strokeStyle = '#c9b8e8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(fx, fy, fr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(fx, fy, fr - 26, 0, Math.PI * 2);
  ctx.stroke();
  const cabinColors = ['#ff5d8f', '#ffd166', '#06d6a0', '#3a86ff', '#ff8fa3', '#f2a541', '#7fd1c0', '#c77dff'];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.4;
    const cx = fx + Math.cos(a) * fr;
    const cy = fy + Math.sin(a) * fr;
    line(ctx, fx, fy, cx, cy, 'rgba(201,184,232,.65)', 3.5);
    const isTop = i === 6; // near the top of the wheel
    fillRR(ctx, cx - 19, cy - 4, 38, 30, 9, isTop && right ? '#ff5d8f' : cabinColors[i]);
    fillRR(ctx, cx - 19, cy - 4, 38, 10, 5, 'rgba(255,255,255,.4)');
    circle(ctx, cx, cy + 12, 5, '#fff3cf');
  }
  circle(ctx, fx, fy, 17, '#ffd166');
  circle(ctx, fx, fy, 9, '#fff3cf');
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12;
    circle(ctx, fx + Math.cos(a) * fr, fy + Math.sin(a) * fr, 4,
      ['#ffd166', '#ff8fa3', '#7fd1c0'][i % 3]);
  }
  // flag on the right pole
  line(ctx, 468, 300, 468, 164, '#8d84ad', 6);
  poly(ctx, [[468, 166], [508, 180], [468, 196]], right ? '#06d6a0' : '#ff5d8f');
  circle(ctx, 468, 162, 6, '#ffd166');
  // balloons left
  for (const [bx, by, color] of [[104, 168, '#3a86ff'], [128, 196, right ? '#06d6a0' : '#ff5d8f'], [152, 164, '#ffd166']]) {
    line(ctx, bx, by + 30, 128, 268, 'rgba(255,240,220,.55)', 1.8);
    ellipse(ctx, bx, by, 24, 30, color);
    ellipse(ctx, bx - 8, by - 10, 7, 12, 'rgba(255,255,255,.45)', 0.4);
    poly(ctx, [[bx - 5, by + 30], [bx + 5, by + 30], [bx, by + 38]], color);
  }
  // ground
  fillRR(ctx, 0, 418, 600, 82, 0, '#33204e');
  scatter(ctx, 8001, 70, { x: 6, y: 424, w: 588, h: 68 },
    ['rgba(255,214,150,.3)', 'rgba(255,143,163,.28)', 'rgba(127,209,192,.28)'], 2, 5);
  // striped tent left
  poly(ctx, [[84, 398], [168, 252], [252, 398]], '#fff1d6');
  for (let i = 0; i < 5; i++) {
    const t0 = i / 5;
    const t1 = (i + 0.5) / 5;
    poly(ctx, [[84 + 168 * t0, 398], [168, 252], [84 + 168 * t1, 398]],
      right ? '#2a9d8f' : '#d94f3d');
  }
  poly(ctx, [[146, 398], [168, 330], [190, 398]], '#3d2c50');
  line(ctx, 168, 252, 168, 224, '#8d84ad', 5);
  poly(ctx, [[168, 224], [198, 233], [168, 244]], '#ffd166');
  // fair sign centre
  signBoard(ctx, 330, 282, 124, 44, '#54406e', right ? 'PASAR SENJA' : 'PASAR MALAM', '#ffd98a', 19);
  stringLights(ctx, 20, 238, 580, 238, 40, ['#ffd166', '#ff8fa3', '#7fd1c0', '#fff3cf'],
    right ? 10 : -1, '#ff5d8f');
  // carousel right
  poly(ctx, [[356, 322], [430, 262], [504, 322]], '#7a2e5e');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[356 + i * 24.6, 322], [430, 262], [368 + i * 24.6, 322]], i % 2 ? '#ffd166' : '#ff5d8f');
  }
  line(ctx, 430, 262, 430, 428, '#c9b8e8', 8);
  fillRR(ctx, 360, 420, 140, 14, 6, '#5e35a0');
  carouselHorse(ctx, 392, 392, '#fff6e8', '#3a86ff', 1);
  carouselHorse(ctx, 462, 392, '#ffe9c9', right ? '#06d6a0' : '#d94f3d', -1);
  // popcorn cart
  fillRR(ctx, 56, 404, 96, 58, 7, '#fff6e8');
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, 56 + i * 24, 404, 12, 58, 3, right ? '#2a9d8f' : '#d94f3d');
  }
  fillRR(ctx, 50, 388, 108, 18, 7, '#8a4a3a');
  for (let i = 0; i < 8; i++) circle(ctx, 66 + i * 11, 386 - (i % 3) * 6, 9, '#fff3cf');
  circle(ctx, 76, 468, 13, '#2c2440');
  circle(ctx, 132, 468, 13, '#2c2440');
  // ticket booth number
  fillRR(ctx, 214, 404, 76, 74, 7, '#54406e');
  poly(ctx, [[206, 406], [252, 372], [298, 406]], '#ffd166');
  fillRR(ctx, 230, 420, 44, 40, 5, '#ffe9bd');
  text(ctx, right ? '8' : '3', 252, 441, 30, '#7a2e5e');
  if (!right) cat(ctx, 520, 452, 0.85, '#8d7ab0', '#e8dcff');
  person(ctx, 322, 446, 0.82, '#b07a52', '#ff8fa3', '#2c1e52', '#ffd166');
}

function carouselHorse(ctx, x, y, body, saddle, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  line(ctx, 0, -66, 0, 30, '#c9b8e8', 5);
  ellipse(ctx, 0, 0, 30, 15, body, -0.12);
  poly(ctx, [[22, -8], [38, -30], [48, -24], [34, 2]], body);
  poly(ctx, [[36, -30], [44, -42], [48, -28]], body);
  ellipse(ctx, 30, -20, 8, 16, '#e9a13b', 0.5);
  circle(ctx, 42, -26, 2.4, '#241733');
  fillRR(ctx, -14, -18, 28, 16, 6, saddle);
  line(ctx, -20, 10, -30, 30, body, 7);
  line(ctx, -8, 13, -4, 32, body, 7);
  line(ctx, 16, 11, 28, 28, body, 7);
  line(ctx, 24, 6, 36, 20, body, 7);
  ctx.strokeStyle = '#e9a13b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -6);
  ctx.quadraticCurveTo(-44, 4, -38, 24);
  ctx.stroke();
  ctx.restore();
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

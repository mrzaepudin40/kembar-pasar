// Painting primitives and reusable props. Every scene is drawn in code —
// no images, no fonts, no network — so the twin panels stay identical
// except where a designed difference says otherwise. v2: layered
// gradients, soft shadows, woven/wood/stone textures and small clutter
// props so every corner of a panel rewards a long look.

import { makeRng, range } from './random.js';

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function text(ctx, value, x, y, size, color, align = 'center', weight = '700') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

// Vertical two-stop gradient fill for a rectangle.
export function gradRect(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

// Soft radial glow (lamps, sun, fair lights).
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Layered cloud: shaded belly, bright crown, drifting wisps.
export function cloud(ctx, x, y, scale, color, puffs = 5) {
  const spots = [[-38, 8, 19], [-14, -8, 27], [16, -6, 24], [40, 8, 17], [0, 11, 26]];
  ctx.fillStyle = 'rgba(190,150,170,.35)';
  for (const [dx, dy, r] of spots.slice(0, puffs)) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + (dy + 7) * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = color;
  for (const [dx, dy, r] of spots.slice(0, puffs)) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  fillRR(ctx, x - 50 * scale, y + 1 * scale, 100 * scale, 19 * scale, 9 * scale, color);
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (const [dx, dy, r] of [[-16, -16, 13], [14, -14, 11]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function sunDisc(ctx, x, y, r, core, halo) {
  glow(ctx, x, y, r * 3.1, halo);
  circle(ctx, x, y, r * 1.55, halo);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r);
  g.addColorStop(0, '#fffbe8');
  g.addColorStop(1, core);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function bird(ctx, x, y, scale, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  ellipse(ctx, 0, 1, 15, 9.5, color, -0.25);
  ellipse(ctx, -1, 4, 10, 5.5, 'rgba(255,248,232,.85)', -0.25);
  circle(ctx, 13, -7, 7.5, color);
  poly(ctx, [[19, -8], [30, -5], [19, -1]], '#f2a541');
  poly(ctx, [[-13, -2], [-29, -12], [-26, 2], [-24, 6], [-12, 5]], color);
  ellipse(ctx, -2, -3, 10.5, 5.5, 'rgba(255,255,255,.4)', -0.5);
  line(ctx, -10, 0, 4, -6, 'rgba(20,16,40,.35)', 2);
  line(ctx, -8, 3, 5, -2, 'rgba(20,16,40,.3)', 2);
  circle(ctx, 15, -8, 1.9, '#1d1428');
  circle(ctx, 15.7, -8.7, 0.7, '#ffffff');
  line(ctx, 2, 9, 2, 16, '#5b4326', 2);
  line(ctx, 8, 9, 8, 16, '#5b4326', 2);
  ctx.restore();
}

export function gull(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 18 * scale, y);
  ctx.quadraticCurveTo(x - 7 * scale, y - 11 * scale, x, y);
  ctx.quadraticCurveTo(x + 7 * scale, y - 11 * scale, x + 18 * scale, y);
  ctx.stroke();
  ellipse(ctx, x, y + 2 * scale, 6 * scale, 3.4 * scale, color);
  poly(ctx, [[x + 5 * scale, y], [x + 12 * scale, y + 2 * scale], [x + 5 * scale, y + 4 * scale]], '#f2a541');
}

export function cat(ctx, x, y, scale, fur, patch) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 2, 24, 22, 5, 'rgba(30,18,40,.22)');
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, 14);
  ctx.quadraticCurveTo(36, 16, 31, -4);
  ctx.stroke();
  line(ctx, 32, 2, 27, 4, 'rgba(60,34,16,.45)', 3);
  line(ctx, 34, 9, 29, 10, 'rgba(60,34,16,.45)', 3);
  ellipse(ctx, 0, 8, 17, 15, fur);
  ellipse(ctx, 0, 14, 11, 9, patch);
  for (const dx of [-12, -6, 8]) line(ctx, dx, -2, dx - 2, 8, 'rgba(60,34,16,.35)', 2.6);
  circle(ctx, 0, -12, 13, fur);
  poly(ctx, [[-12, -20], [-9, -33], [-2, -22]], fur);
  poly(ctx, [[12, -20], [9, -33], [2, -22]], fur);
  poly(ctx, [[-10, -21], [-8.5, -29], [-4, -22]], '#f4a7b9');
  poly(ctx, [[10, -21], [8.5, -29], [4, -22]], '#f4a7b9');
  line(ctx, -4, -24, -4, -19, 'rgba(60,34,16,.4)', 2);
  line(ctx, 3, -24, 3, -19, 'rgba(60,34,16,.4)', 2);
  circle(ctx, -5, -13, 2.1, '#20142e');
  circle(ctx, 5, -13, 2.1, '#20142e');
  circle(ctx, -4.3, -13.7, 0.7, '#ffffff');
  circle(ctx, 5.7, -13.7, 0.7, '#ffffff');
  poly(ctx, [[-2, -8], [2, -8], [0, -5]], '#d96a7e');
  line(ctx, -15, -8, -6, -7, 'rgba(255,255,255,.85)', 1.2);
  line(ctx, 15, -8, 6, -7, 'rgba(255,255,255,.85)', 1.2);
  ellipse(ctx, -8, 22, 7, 4, fur);
  ellipse(ctx, 8, 22, 7, 4, fur);
  ctx.restore();
}

// Striped awning with shaded folds, scalloped hem and a cast shadow.
// changedStripe re-dyes a single stripe (a fair, small difference).
export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 7, changedStripe = -1, changedColor = '#7c4dbd') {
  fillRR(ctx, x + 2, y + h + 4, w + 8, 16, 8, 'rgba(70,38,20,.28)');
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const base = i === changedStripe ? changedColor : (i % 2 ? colorB : colorA);
    const g = ctx.createLinearGradient(0, y, 0, y + h + sw / 2);
    g.addColorStop(0, base);
    g.addColorStop(1, 'rgba(70,38,20,.28)');
    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + h);
    ctx.lineTo(x + i * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + h);
    ctx.lineTo(x + i * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
    circle(ctx, x + i * sw + sw / 2, y + h + sw / 2 - 3, 2.6, 'rgba(255,246,224,.8)');
    line(ctx, x + i * sw + 2, y + h - 2, x + i * sw + 9, y + 2, 'rgba(70,38,20,.22)', 2);
  }
  line(ctx, x + 4, y, x + w + 10, y, 'rgba(60,32,20,.5)', 3.5);
  line(ctx, x + 6, y + 3, x + w + 10, y + 3, 'rgba(255,246,224,.45)', 2);
}

export function crate(ctx, x, y, w, h, wood = '#9a6636') {
  ellipse(ctx, x + w / 2, y + h + 3, w * 0.52, 6, 'rgba(40,24,14,.25)');
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, wood);
  g.addColorStop(1, 'rgba(60,34,16,.55)');
  ctx.fillStyle = wood;
  rr(ctx, x, y, w, h, 4);
  ctx.fill();
  ctx.fillStyle = g;
  rr(ctx, x, y, w, h, 4);
  ctx.fill();
  fillRR(ctx, x, y, w, 9, 4, 'rgba(255,230,190,.4)');
  for (let i = 1; i < 4; i++) {
    line(ctx, x + 3, y + (h * i) / 4, x + w - 3, y + (h * i) / 4, 'rgba(70,40,18,.5)', 2.6);
    line(ctx, x + 3, y + (h * i) / 4 + 2.4, x + w - 3, y + (h * i) / 4 + 2.4, 'rgba(255,230,190,.22)', 1.6);
  }
  line(ctx, x + w * 0.14, y + 3, x + w * 0.14, y + h - 3, 'rgba(70,40,18,.4)', 3.4);
  line(ctx, x + w * 0.86, y + 3, x + w * 0.86, y + h - 3, 'rgba(70,40,18,.4)', 3.4);
  line(ctx, x + w * 0.14, y + h - 4, x + w * 0.86, y + 4, 'rgba(70,40,18,.28)', 3);
  for (const [nx, ny] of [[x + 7, y + 7], [x + w - 7, y + 7], [x + 7, y + h - 7], [x + w - 7, y + h - 7]]) {
    circle(ctx, nx, ny, 2, 'rgba(40,24,14,.7)');
  }
}

// Glossy fruit mound. altTop re-colours only the top fruits.
export function fruitPile(ctx, x, y, color, leaf, rows = 3, altTop = null) {
  const spots = [[-32, 10], [-11, 12], [12, 12], [32, 10], [-22, -4], [0, -6], [22, -4], [-11, -18], [11, -18], [0, -30]];
  const count = rows === 3 ? spots.length : 6;
  ellipse(ctx, x, y + 24, 46, 8, 'rgba(60,34,16,.25)');
  for (let i = 0; i < count; i++) {
    const [dx, dy] = spots[i];
    const c = altTop && i >= count - 3 ? altTop : color;
    const g = ctx.createRadialGradient(x + dx - 4, y + dy - 5, 2, x + dx, y + dy, 14);
    g.addColorStop(0, 'rgba(255,255,255,.55)');
    g.addColorStop(0.35, c);
    g.addColorStop(1, 'rgba(60,30,10,.45)');
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 13, 0, Math.PI * 2);
    ctx.fill();
    circle(ctx, x + dx - 4.5, y + dy - 5, 3.4, 'rgba(255,255,255,.75)');
    ellipse(ctx, x + dx + 5, y + dy - 12, 6.5, 3, leaf, -0.6);
    line(ctx, x + dx + 1, y + dy - 11, x + dx + 3, y + dy - 15, '#5b4326', 1.8);
  }
}

export function basket(ctx, x, y, w, filled, fillColor) {
  ellipse(ctx, x, y + 42, w * 0.54, 7, 'rgba(40,24,14,.28)');
  ctx.strokeStyle = 'rgba(122,82,40,.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y - 2, w * 0.36, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  const g = ctx.createLinearGradient(0, y, 0, y + 40);
  g.addColorStop(0, '#c08a4a');
  g.addColorStop(1, '#8a5a2b');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x + w / 2, y);
  ctx.lineTo(x + w / 2 - 10, y + 38);
  ctx.lineTo(x - w / 2 + 10, y + 38);
  ctx.closePath();
  ctx.fill();
  for (let i = -3; i <= 3; i++) line(ctx, x + i * w * 0.135, y + 3, x + i * w * 0.11, y + 35, 'rgba(80,48,20,.55)', 2.6);
  for (const t of [0.3, 0.55, 0.8]) {
    line(ctx, x - w / 2 + 3 + t * 8, y + 38 * t, x + w / 2 - 3 - t * 8, y + 38 * t, 'rgba(80,48,20,.5)', 2.8);
    line(ctx, x - w / 2 + 3 + t * 8, y + 38 * t + 2.6, x + w / 2 - 3 - t * 8, y + 38 * t + 2.6, 'rgba(255,230,190,.3)', 1.6);
  }
  fillRR(ctx, x - w / 2 - 3, y - 7, w + 6, 11, 5, '#8a5a2b');
  fillRR(ctx, x - w / 2 - 3, y - 7, w + 6, 4, 2, 'rgba(255,230,190,.5)');
  if (filled) {
    for (const dx of [-w * 0.3, -w * 0.1, w * 0.1, w * 0.3]) {
      circle(ctx, x + dx, y - 13, 11.5, fillColor);
      circle(ctx, x + dx - 3.5, y - 17, 3.6, 'rgba(255,255,255,.65)');
      ellipse(ctx, x + dx + 5, y - 23, 5.5, 2.8, '#3e7d44', -0.6);
    }
    circle(ctx, x, y - 21, 11, fillColor);
    circle(ctx, x - 3.5, y - 25, 3.4, 'rgba(255,255,255,.65)');
  }
}

export function signBoard(ctx, x, y, w, h, board, label, ink, size = 21) {
  line(ctx, x - w * 0.32, y - 30, x - w * 0.32, y - h / 2, '#5b4326', 3.5);
  line(ctx, x + w * 0.32, y - 30, x + w * 0.32, y - h / 2, '#5b4326', 3.5);
  fillRR(ctx, x - w / 2 + 3, y - h / 2 + 5, w, h, 7, 'rgba(40,24,14,.3)');
  const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
  g.addColorStop(0, board);
  g.addColorStop(1, 'rgba(30,18,10,.5)');
  ctx.fillStyle = board;
  rr(ctx, x - w / 2, y - h / 2, w, h, 7);
  ctx.fill();
  ctx.fillStyle = g;
  rr(ctx, x - w / 2, y - h / 2, w, h, 7);
  ctx.fill();
  line(ctx, x - w / 2 + 5, y, x + w / 2 - 5, y, 'rgba(0,0,0,.18)', 2);
  ctx.strokeStyle = 'rgba(255,233,189,.55)';
  ctx.lineWidth = 2.4;
  rr(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5);
  ctx.stroke();
  for (const dx of [-w / 2 + 9, w / 2 - 9]) circle(ctx, x + dx, y - h / 2 + 9, 2, 'rgba(255,233,189,.8)');
  text(ctx, label, x, y + 1, size, ink);
}

// A shopper with patterned clothes, hair, a bag and a hat band.
// opts: { band, bag, hair, skinShade } — band is a small, fair tell.
export function person(ctx, x, y, scale, skin, shirt, skirt, hatColor, opts = {}) {
  const band = opts.band || '#d94f3d';
  const hair = opts.hair || '#3a2418';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 1, 50, 21, 5, 'rgba(30,18,40,.28)');
  // skirt with woven triangle hem
  poly(ctx, [[-14, 47], [14, 47], [8.5, 8], [-8.5, 8]], skirt);
  poly(ctx, [[-14, 47], [14, 47], [12.5, 36], [-12.5, 36]], 'rgba(0,0,0,.16)');
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[-12 + i * 6, 46], [-9 + i * 6, 38], [-6 + i * 6, 46]], 'rgba(255,246,224,.75)');
  }
  line(ctx, -8.5, 14, 8.5, 14, 'rgba(255,246,224,.5)', 2.4);
  // shoes
  ellipse(ctx, -7, 49, 6.5, 3.4, '#5b3423');
  ellipse(ctx, 8, 49, 6.5, 3.4, '#5b3423');
  // torso: patterned shirt
  fillRR(ctx, -11.5, -16, 23, 28, 8, shirt);
  fillRR(ctx, -11.5, 4, 23, 8, 4, 'rgba(0,0,0,.14)');
  for (const [dx, dy] of [[-6, -9], [1, -11], [7, -7], [-3, -2], [5, 1], [-8, 2]]) {
    circle(ctx, dx, dy, 2.1, 'rgba(255,246,224,.8)');
  }
  poly(ctx, [[-5, -16], [5, -16], [0, -8]], 'rgba(255,246,224,.9)');
  // arms, one carrying a woven bag
  line(ctx, -11, -8, -22, 13, skin, 7);
  line(ctx, 11, -8, 20, 9, skin, 7);
  circle(ctx, -22, 14, 4, skin);
  circle(ctx, 20, 10, 4, skin);
  if (opts.bag !== false) {
    line(ctx, -22, 13, -27, 24, '#7c4f2a', 2.6);
    line(ctx, -22, 13, -16, 24, '#7c4f2a', 2.6);
    poly(ctx, [[-30, 24], [-13, 24], [-15, 40], [-28, 40]], opts.bagColor || '#c96f4a');
    line(ctx, -29, 31, -14, 31, 'rgba(255,246,224,.7)', 2.4);
    circle(ctx, -21.5, 27.5, 2.4, '#ffd166');
  }
  // head, hair, face
  circle(ctx, 0, -28, 12.5, skin);
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -31, 12.5, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fill();
  circle(ctx, 11, -40, 5.5, hair);
  circle(ctx, -7, -24, 3, 'rgba(255,140,140,.5)');
  circle(ctx, 7, -24, 3, 'rgba(255,140,140,.5)');
  circle(ctx, -4.2, -28, 1.8, '#241733');
  circle(ctx, 4.2, -28, 1.8, '#241733');
  line(ctx, -6.5, -32, -2, -32.6, hair, 1.6);
  line(ctx, 2, -32.6, 6.5, -32, hair, 1.6);
  ctx.strokeStyle = '#8a4b3a';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.arc(0, -24.5, 5, 0.3, Math.PI - 0.3);
  ctx.stroke();
  circle(ctx, -12.5, -26, 2.2, '#ffd166');
  circle(ctx, 12.5, -26, 2.2, '#ffd166');
  // hat with a coloured band
  ellipse(ctx, 0, -38, 20, 6.5, hatColor);
  ellipse(ctx, 0, -39.5, 20, 5.5, 'rgba(255,255,255,.25)');
  fillRR(ctx, -11.5, -51, 23, 14, 6, hatColor);
  fillRR(ctx, -11.5, -41, 23, 5.5, 2.5, band);
  circle(ctx, 8, -38.5, 3, band);
  ctx.restore();
}

export function tree(ctx, x, y, scale, trunk, leaves) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 2, 3, 34, 7, 'rgba(30,40,24,.3)');
  poly(ctx, [[-7, 0], [7, 0], [3, -62], [-3, -62]], trunk);
  line(ctx, -2, -8, -1, -56, 'rgba(0,0,0,.25)', 2.4);
  line(ctx, 3, -14, 2, -48, 'rgba(255,230,190,.3)', 2);
  line(ctx, 0, -44, -27, -74, trunk, 7);
  line(ctx, 0, -52, 29, -82, trunk, 7);
  line(ctx, 0, -58, -6, -92, trunk, 5.5);
  const blobs = [[-36, -86, 30], [0, -112, 39], [38, -88, 30], [-15, -72, 28], [19, -70, 27], [-48, -64, 20], [50, -66, 19]];
  for (const [dx, dy, r] of blobs) circle(ctx, dx, dy, r, leaves);
  for (const [dx, dy, r] of [[-24, -100, 17], [14, -120, 18], [32, -80, 14], [-44, -76, 11], [4, -84, 15]]) {
    circle(ctx, dx, dy, r, 'rgba(255,255,255,.17)');
  }
  for (const [dx, dy, r] of [[-8, -64, 13], [26, -58, 11], [-34, -58, 10]]) {
    circle(ctx, dx, dy, r, 'rgba(10,40,20,.22)');
  }
  const rng = makeRng(4242);
  for (let i = 0; i < 26; i++) {
    const a = rng() * Math.PI * 2;
    const rad = 18 + rng() * 52;
    ellipse(ctx, Math.cos(a) * rad, -88 + Math.sin(a) * rad * 0.62, 5.5, 3,
      i % 3 ? 'rgba(255,255,220,.28)' : 'rgba(255,170,90,.75)', a);
  }
  ctx.restore();
}

export function palm(ctx, x, y, scale, coconuts) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 4, 3, 30, 6, 'rgba(30,40,24,.3)');
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(14, -70, 34, -128);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const t = i / 6;
    line(ctx, 2 + t * 26, -12 - t * 104, 10 + t * 26, -18 - t * 104, 'rgba(60,38,18,.55)', 3);
  }
  for (let i = 0; i < 9; i++) {
    const a = -2.85 + i * 0.4;
    ctx.strokeStyle = i % 2 ? '#2e7d4f' : '#3f9e5f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(34, -128);
    ctx.quadraticCurveTo(34 + Math.cos(a) * 54, -128 + Math.sin(a) * 42 - 16,
      34 + Math.cos(a) * 90, -128 + Math.sin(a) * 60 + 26);
    ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(34 + Math.cos(a) * 40, -128 + Math.sin(a) * 30 - 8);
    ctx.lineTo(34 + Math.cos(a) * 78, -128 + Math.sin(a) * 52 + 18);
    ctx.stroke();
  }
  if (coconuts) {
    circle(ctx, 23, -117, 9.5, '#6b8e3e');
    circle(ctx, 41, -113, 9.5, '#7da34a');
    circle(ctx, 32, -105, 8.5, '#5d7f34');
    circle(ctx, 20, -121, 3, 'rgba(255,255,255,.5)');
  }
  ctx.restore();
}

export function lampPost(ctx, x, y, scale, lit, frame = '#2c2440') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 3, 17, 4.5, 'rgba(20,14,34,.35)');
  line(ctx, 0, 0, 0, -104, frame, 6.5);
  line(ctx, -2, -6, -2, -98, 'rgba(255,246,224,.3)', 2);
  fillRR(ctx, -13, -7, 26, 9, 3, frame);
  fillRR(ctx, -9, -58, 18, 7, 3, frame);
  if (lit) glow(ctx, 0, -118, 52, 'rgba(255,205,110,.5)');
  poly(ctx, [[-14, -104], [14, -104], [9, -134], [-9, -134]], lit ? '#ffd98a' : '#8d93a8');
  line(ctx, 0, -104, 0, -134, 'rgba(60,40,20,.5)', 2.6);
  poly(ctx, [[-18, -134], [18, -134], [0, -152]], frame);
  circle(ctx, 0, -118, 6.5, lit ? '#fff3cf' : '#c9cedd');
  if (lit) circle(ctx, -2, -121, 2.2, '#ffffff');
  ctx.restore();
}

export function jar(ctx, x, y, scale, color, band) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 1, 22, 17, 4.5, 'rgba(40,24,14,.3)');
  const g = ctx.createLinearGradient(-17, 0, 17, 0);
  g.addColorStop(0, 'rgba(0,0,0,.28)');
  g.addColorStop(0.35, color);
  g.addColorStop(0.55, 'rgba(255,255,255,.35)');
  g.addColorStop(1, 'rgba(0,0,0,.3)');
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  fillRR(ctx, -9, -27, 18, 10, 3, color);
  fillRR(ctx, -12.5, -31, 25, 6.5, 3, band);
  ctx.fillStyle = band;
  ctx.fillRect(-16.5, -4, 33, 7.5);
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[-13 + i * 6.5, 2.5], [-9.8 + i * 6.5, -3], [-6.5 + i * 6.5, 2.5]], 'rgba(255,246,224,.85)');
  }
  ellipse(ctx, -6.5, -9, 4.6, 11, 'rgba(255,255,255,.5)', 0.3);
  ctx.restore();
}

// Umbrella; changedPanel re-colours a single gore.
export function umbrella(ctx, x, y, scale, colorA, colorB, changedPanel = -1, changedColor = '#7c4dbd') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 2, 62, 30, 6, 'rgba(30,40,24,.3)');
  line(ctx, 0, 58, 0, -6, '#5b4326', 5);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i * Math.PI) / 6;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 6;
    const c = i === changedPanel ? changedColor : (i % 2 ? colorB : colorA);
    poly(ctx, [[0, -8], [Math.cos(a1) * 60, -8 + Math.sin(a1) * 36], [Math.cos(a2) * 60, -8 + Math.sin(a2) * 36]], c);
    line(ctx, 0, -8, Math.cos(a1) * 60, -8 + Math.sin(a1) * 36, 'rgba(70,38,20,.35)', 2);
    circle(ctx, (Math.cos(a1) + Math.cos(a2)) / 2 * 60, -8 + (Math.sin(a1) + Math.sin(a2)) / 2 * 36, 3.4, c);
  }
  circle(ctx, 0, -46, 5, colorB);
  line(ctx, 0, -46, 0, -36, '#5b4326', 3);
  ctx.restore();
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags = 9) {
  ctx.strokeStyle = 'rgba(40,26,50,.65)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const c = colors[i % colors.length];
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 25]], c);
    poly(ctx, [[x - 11, y], [x, y + 25], [x - 4, y]], 'rgba(0,0,0,.14)');
    circle(ctx, x, y + 9, 2.6, 'rgba(255,246,224,.85)');
  }
}

export function stringLights(ctx, x1, y1, x2, y2, sag, bulbColors, changedIndex = -1, changedColor = '#ff5d8f') {
  ctx.strokeStyle = 'rgba(30,20,44,.8)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const bulbs = 11;
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const color = i === changedIndex ? changedColor : bulbColors[i % bulbColors.length];
    line(ctx, x, y, x, y + 7, 'rgba(30,20,44,.8)', 2);
    glow(ctx, x, y + 14, 17, 'rgba(255,220,150,.45)');
    circle(ctx, x, y + 14, 6, color);
    circle(ctx, x - 2, y + 11.5, 2, 'rgba(255,255,255,.9)');
  }
}

export function scatter(ctx, seed, count, box, colors, sizeLow, sizeHigh, shape = 'dot') {
  const rng = makeRng(seed);
  for (let i = 0; i < count; i++) {
    const x = range(rng, box.x, box.x + box.w);
    const y = range(rng, box.y, box.y + box.h);
    const s = range(rng, sizeLow, sizeHigh);
    const color = colors[Math.floor(rng() * colors.length) % colors.length];
    if (shape === 'sparkle') {
      line(ctx, x - s, y, x + s, y, color, 1.6);
      line(ctx, x, y - s, x, y + s, color, 1.6);
    } else if (shape === 'leaf') {
      ellipse(ctx, x, y, s, s * 0.45, color, rng() * Math.PI);
    } else {
      circle(ctx, x, y, s, color);
    }
  }
}

export function groundShadow(ctx, x, y, rx, alpha = 0.18) {
  ellipse(ctx, x, y, rx, rx * 0.22, `rgba(30,18,40,${alpha})`);
}

// --- v2 clutter & texture helpers -------------------------------------

// Perspective cobblestone / packed-earth ground band.
export function cobbleGround(ctx, y, h, base, stone, seed = 9101) {
  gradRect(ctx, 0, y, 600, h, base, 'rgba(60,34,18,.55)');
  ctx.fillStyle = base;
  ctx.fillRect(0, y, 600, h);
  const rng = makeRng(seed);
  const rows = 5;
  for (let r = 0; r < rows; r++) {
    const ry = y + 8 + (r * h) / rows;
    const rh = 7 + r * 2.6;
    let x = -10 + rng() * 18;
    while (x < 610) {
      const w = 30 + rng() * 30 + r * 7;
      ellipse(ctx, x + w / 2, ry + rh / 2, w / 2 - 2.5, rh / 2, stone);
      ellipse(ctx, x + w / 2 - 3, ry + rh / 2 - 1.6, w / 3.4, rh / 3.4, 'rgba(255,240,210,.2)');
      x += w + 3;
    }
  }
  scatter(ctx, seed + 7, 90, { x: 4, y: y + 4, w: 592, h: h - 8 },
    ['rgba(90,54,30,.35)', 'rgba(255,230,190,.4)'], 1.4, 3.6);
}

// Horizontal plank wall / pier decking with grain and nails.
export function plankBand(ctx, x, y, w, h, base, seed = 9202) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rng = makeRng(seed);
  const rows = Math.max(2, Math.round(h / 17));
  for (let r = 0; r <= rows; r++) {
    const ry = y + (r * h) / rows;
    line(ctx, x, ry, x + w, ry, 'rgba(60,36,18,.5)', 2.4);
    line(ctx, x, ry + 2.2, x + w, ry + 2.2, 'rgba(255,230,190,.22)', 1.5);
  }
  for (let i = 0; i < 26; i++) {
    const gx = x + rng() * w;
    const gy = y + rng() * h;
    line(ctx, gx, gy, gx + 18 + rng() * 30, gy + (rng() - 0.5) * 3, 'rgba(70,42,20,.3)', 1.6);
  }
  for (let i = 0; i < 14; i++) {
    circle(ctx, x + 8 + rng() * (w - 16), y + 6 + rng() * (h - 12), 1.9, 'rgba(40,24,14,.65)');
  }
}

// Brick courses for old walls.
export function brickWall(ctx, x, y, w, h, mortar = 'rgba(30,20,40,.28)') {
  const bh = 15;
  const bw = 42;
  for (let r = 0; r * bh < h; r++) {
    const ry = y + r * bh;
    line(ctx, x, ry, x + w, ry, mortar, 2);
    const off = r % 2 ? bw / 2 : 0;
    for (let bx = x - off; bx < x + w; bx += bw) {
      line(ctx, bx, ry, bx, Math.min(y + h, ry + bh), mortar, 2);
    }
  }
}

// Roof tile scallops along a sloped roof band.
export function roofTiles(ctx, x, y, w, color) {
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < w / 17; i++) {
      ctx.fillStyle = r % 2 ? color : 'rgba(0,0,0,.16)';
      ctx.beginPath();
      ctx.arc(x + 9 + i * 17 + (r % 2) * 8, y + r * 11, 9, 0, Math.PI);
      ctx.fill();
    }
  }
}

// A small shuttered window with curtains, sill and flower box.
export function windowUnit(ctx, x, y, w, h, lit, frame = '#6b4426', flowers = null) {
  fillRR(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, lit ? '#ffe9a8' : '#5e6e8f');
  g.addColorStop(1, lit ? '#f2b95e' : '#3d4a68');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  poly(ctx, [[x, y], [x + w * 0.34, y], [x + w * 0.22, y + h], [x, y + h]], 'rgba(255,248,232,.55)');
  poly(ctx, [[x + w, y], [x + w * 0.66, y], [x + w * 0.78, y + h], [x + w, y + h]], 'rgba(255,248,232,.55)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.4);
  fillRR(ctx, x - 6, y + h + 2, w + 12, 6, 3, frame);
  if (flowers) {
    fillRR(ctx, x - 4, y + h + 7, w + 8, 10, 3, '#7c4f2a');
    for (let i = 0; i < 5; i++) {
      const fx = x + 4 + i * (w / 4.4);
      ellipse(ctx, fx, y + h + 6, 7, 4.5, '#37955f', -0.4);
      circle(ctx, fx + 3, y + h + 2, 4, flowers[i % flowers.length]);
    }
  }
}

// Laundry line with patterned cloths.
export function laundryLine(ctx, x1, y1, x2, y2, colors) {
  ctx.strokeStyle = 'rgba(70,50,60,.7)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 20, x2, y2);
  ctx.stroke();
  const n = colors.length;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 20) + t * t * y2;
    const w = 30;
    const h = 34 + (i % 2) * 9;
    fillRR(ctx, x - w / 2, y, w, h, 2, colors[i]);
    fillRR(ctx, x - w / 2, y + h - 8, w, 8, 2, 'rgba(0,0,0,.14)');
    for (let d = 0; d < 3; d++) circle(ctx, x - 8 + d * 8, y + 11 + (i % 2) * 5, 2.4, 'rgba(255,255,255,.75)');
    line(ctx, x - w / 2 + 4, y - 4, x - w / 2 + 4, y + 2, '#8a6a44', 3);
    line(ctx, x + w / 2 - 4, y - 4, x + w / 2 - 4, y + 2, '#8a6a44', 3);
  }
}

export function bottle(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  fillRR(ctx, -7, -26, 14, 30, 5, color);
  fillRR(ctx, -3.5, -38, 7, 14, 3, color);
  fillRR(ctx, -4.5, -42, 9, 6, 2, '#c9a35f');
  fillRR(ctx, -7, -16, 14, 11, 2, 'rgba(255,248,232,.92)');
  circle(ctx, 0, -10.5, 3, color);
  line(ctx, -4, -24, -4, 0, 'rgba(255,255,255,.65)', 2.6);
  ctx.restore();
}

export function eggTray(ctx, x, y, w = 74) {
  ellipse(ctx, x, y + 14, w * 0.54, 6, 'rgba(40,24,14,.28)');
  poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 7, y + 15], [x - w / 2 + 7, y + 15]], '#c9a35f');
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 5; i++) {
      const ex = x - w / 2 + 11 + i * ((w - 20) / 4);
      ellipse(ctx, ex, y - 3 - r * 9, 8, 10, r ? '#f7ead0' : '#e8c98a');
      ellipse(ctx, ex - 2.5, y - 7 - r * 9, 2.8, 4, 'rgba(255,255,255,.7)', 0.3);
    }
  }
}

export function breadPile(ctx, x, y) {
  ellipse(ctx, x, y + 12, 44, 7, 'rgba(40,24,14,.28)');
  for (const [dx, dy, rot] of [[-24, 2, -0.16], [2, 4, 0.1], [26, 1, 0.22], [-10, -11, 0.06], [16, -12, -0.1]]) {
    ellipse(ctx, x + dx, y + dy, 19, 10.5, '#d99a4e', rot);
    ellipse(ctx, x + dx - 3, y + dy - 3.5, 13, 6, '#eebd7c', rot);
    for (let i = 0; i < 3; i++) {
      line(ctx, x + dx - 8 + i * 8, y + dy - 6, x + dx - 4 + i * 8, y + dy - 1, 'rgba(140,88,36,.7)', 2.2);
    }
  }
}

// Hanging string of chillies / garlic / onions.
export function hangingString(ctx, x, y, len, color, kind = 'chili') {
  line(ctx, x, y, x, y + len, 'rgba(90,64,36,.8)', 2.2);
  const n = Math.floor(len / 15);
  for (let i = 0; i < n; i++) {
    const cy = y + 9 + i * 15;
    const side = i % 2 ? 1 : -1;
    if (kind === 'garlic') {
      ellipse(ctx, x + side * 7, cy, 7.5, 9, '#f7ead0');
      poly(ctx, [[x + side * 7 - 3, cy - 8], [x + side * 7 + 3, cy - 8], [x + side * 7, cy - 15]], '#e0cda4');
      line(ctx, x + side * 4, cy - 5, x + side * 4, cy + 6, 'rgba(180,150,100,.6)', 1.6);
    } else {
      ctx.strokeStyle = color;
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + side * 3, cy - 7);
      ctx.quadraticCurveTo(x + side * 13, cy, x + side * 8, cy + 11);
      ctx.stroke();
      ellipse(ctx, x + side * 3, cy - 8, 4.5, 3, '#37955f', side * 0.5);
    }
  }
}

export function priceTag(ctx, x, y, label, ink = '#7c3f21', bg = '#fff6e0') {
  line(ctx, x, y - 16, x, y - 8, 'rgba(90,64,36,.8)', 2);
  fillRR(ctx, x - 23, y - 10, 46, 22, 4, bg);
  ctx.strokeStyle = 'rgba(140,96,52,.7)';
  ctx.lineWidth = 1.8;
  rr(ctx, x - 23, y - 10, 46, 22, 4);
  ctx.stroke();
  circle(ctx, x, y - 5, 2, '#c96f4a');
  text(ctx, label, x, y + 5, 14.5, ink);
}

export function lantern(ctx, x, y, scale, color, lit = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  line(ctx, 0, -34, 0, -16, 'rgba(50,34,50,.8)', 2.4);
  if (lit) glow(ctx, 0, 0, 40, 'rgba(255,205,110,.45)');
  ellipse(ctx, 0, 0, 17, 20, color);
  for (const t of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.strokeStyle = 'rgba(90,40,30,.4)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(2, 17 * Math.cos(t * 1.2)), 20, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRR(ctx, -8, -23, 16, 6, 2, '#8a5a2b');
  fillRR(ctx, -8, 17, 16, 6, 2, '#8a5a2b');
  line(ctx, 0, 23, 0, 34, '#d94f3d', 3);
  circle(ctx, 0, 37, 3.4, '#ffd166');
  ellipse(ctx, -6, -7, 4.5, 9, 'rgba(255,255,255,.5)', 0.3);
  ctx.restore();
}

export function sack(ctx, x, y, scale, color, fill = '#e9c46a') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 1, 24, 25, 6, 'rgba(40,24,14,.3)');
  ellipse(ctx, 0, 4, 24, 21, color);
  fillRR(ctx, -11, -26, 22, 13, 5, color);
  ellipse(ctx, 0, -15, 15, 6.5, fill);
  for (const dx of [-8, -2, 5]) circle(ctx, dx, -17, 3.4, 'rgba(255,248,220,.85)');
  line(ctx, -20, 6, 20, 6, 'rgba(90,58,30,.4)', 2.6);
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[-15 + i * 10, 20], [-10 + i * 10, 12], [-5 + i * 10, 20]], 'rgba(255,246,224,.65)');
  }
  ctx.restore();
}

export function pottedPlant(ctx, x, y, scale, pot = '#c96f4a', flower = '#ff8fa3') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 1, 30, 20, 5, 'rgba(30,40,24,.3)');
  for (let i = 0; i < 7; i++) {
    const a = -2.6 + i * 0.44;
    ellipse(ctx, Math.cos(a) * 20, -22 + Math.sin(a) * 13, 13, 6.5,
      i % 2 ? '#37955f' : '#2e7d4f', a + 0.6);
  }
  for (const [dx, dy] of [[-13, -30], [2, -38], [15, -28]]) {
    circle(ctx, dx, dy, 5.5, flower);
    circle(ctx, dx, dy, 2.2, '#fff3cf');
  }
  poly(ctx, [[-17, 0], [17, 0], [12, 29], [-12, 29]], pot);
  fillRR(ctx, -19, -7, 38, 10, 4, 'rgba(0,0,0,.18)');
  fillRR(ctx, -19, -7, 38, 4, 2, 'rgba(255,230,200,.45)');
  line(ctx, -14, 12, 14, 12, 'rgba(255,246,224,.55)', 2.6);
  ctx.restore();
}

// Leafy bush with berries/flowers for foreground corners.
export function bush(ctx, x, y, scale, base = '#2e7d4f', accent = '#ff8fa3', seed = 9303) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const rng = makeRng(seed);
  for (const [dx, dy, r] of [[-30, 0, 24], [0, -14, 30], [32, 0, 24], [-14, 8, 22], [16, 9, 21]]) {
    circle(ctx, dx, dy, r, base);
  }
  for (let i = 0; i < 34; i++) {
    const a = rng() * Math.PI * 2;
    const rad = rng() * 44;
    ellipse(ctx, Math.cos(a) * rad, -6 + Math.sin(a) * rad * 0.5, 6.5, 3.4,
      i % 4 ? 'rgba(255,255,220,.3)' : accent, a);
  }
  ctx.restore();
}

export function grassTufts(ctx, seed, count, box, colors = ['#37955f', '#4c9950', '#79c25e']) {
  const rng = makeRng(seed);
  for (let i = 0; i < count; i++) {
    const x = range(rng, box.x, box.x + box.w);
    const y = range(rng, box.y, box.y + box.h);
    const h = 10 + rng() * 13;
    const c = colors[Math.floor(rng() * colors.length) % colors.length];
    for (const lean of [-5, 0, 5]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.5, y - h * 0.6, x + lean, y - h);
      ctx.stroke();
    }
  }
}

// Wavy water lines with sparkle.
export function waveLines(ctx, seed, count, box, color = 'rgba(255,255,255,.4)') {
  const rng = makeRng(seed);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = range(rng, box.x, box.x + box.w);
    const y = range(rng, box.y, box.y + box.h);
    const w = 14 + rng() * 30;
    ctx.lineWidth = 2 + rng() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 4.5, x + w, y);
    ctx.stroke();
  }
}

// Trailing vine with leaves and small flowers.
export function vine(ctx, x, y, len, seed = 9404, flower = '#ff8fa3') {
  const rng = makeRng(seed);
  ctx.strokeStyle = 'rgba(46,107,52,.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 14, y + len * 0.5, x - 6, y + len);
  ctx.stroke();
  const n = Math.floor(len / 17);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const vx = x + Math.sin(t * 3.4) * 11;
    const vy = y + t * len;
    ellipse(ctx, vx - 9, vy, 10, 5.5, i % 2 ? '#37955f' : '#2e7d4f', -0.7);
    ellipse(ctx, vx + 9, vy + 5, 10, 5.5, i % 2 ? '#2e7d4f' : '#43a866', 0.7);
    if (rng() > 0.55) circle(ctx, vx + (rng() - 0.5) * 16, vy + 3, 3.6, flower);
  }
}

// Warm light from above + gentle vignette: the "painting" finish.
export function finish(ctx, warm = 'rgba(255,214,150,.10)') {
  const top = ctx.createLinearGradient(0, 0, 0, 500);
  top.addColorStop(0, warm);
  top.addColorStop(0.45, 'rgba(255,255,255,0)');
  top.addColorStop(1, 'rgba(30,16,44,.13)');
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, 600, 500);
  const v = ctx.createRadialGradient(300, 240, 210, 300, 250, 460);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(24,12,36,.20)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 600, 500);
}

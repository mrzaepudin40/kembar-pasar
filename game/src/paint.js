// Painting primitives and reusable props. Every scene is drawn in code —
// no images, no fonts, no network — so the twin panels stay identical
// except where a designed difference says otherwise.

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

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function cloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 27], [16, -4, 24], [38, 7, 18], [2, 10, 26]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  fillRR(ctx, x - 48 * scale, y + 2 * scale, 96 * scale, 18 * scale, 9 * scale, color);
}

export function sunDisc(ctx, x, y, r, core, halo) {
  circle(ctx, x, y, r * 1.9, halo);
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,.55)');
}

export function bird(ctx, x, y, scale, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  ellipse(ctx, 0, 0, 15, 9, color, -0.25);
  circle(ctx, 13, -7, 7, color);
  poly(ctx, [[19, -8], [29, -5], [19, -2]], '#f2a541');
  poly(ctx, [[-13, -2], [-28, -10], [-24, 4], [-12, 5]], color);
  ellipse(ctx, -1, -2, 10, 5.5, 'rgba(255,255,255,.35)', -0.5);
  circle(ctx, 15, -8, 1.8, '#1d1428');
  line(ctx, 2, 8, 2, 15, '#5b4326', 2);
  line(ctx, 8, 8, 8, 15, '#5b4326', 2);
  ctx.restore();
}

export function gull(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 18 * scale, y);
  ctx.quadraticCurveTo(x - 7 * scale, y - 10 * scale, x, y);
  ctx.quadraticCurveTo(x + 7 * scale, y - 10 * scale, x + 18 * scale, y);
  ctx.stroke();
  circle(ctx, x, y + 1, 3.2 * scale, color);
}

export function cat(ctx, x, y, scale, fur, patch) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // tail curled around the paws
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, 14);
  ctx.quadraticCurveTo(34, 16, 30, -2);
  ctx.stroke();
  ellipse(ctx, 0, 8, 17, 15, fur);
  ellipse(ctx, 0, 14, 11, 9, patch);
  circle(ctx, 0, -12, 13, fur);
  poly(ctx, [[-12, -20], [-9, -32], [-2, -22]], fur);
  poly(ctx, [[12, -20], [9, -32], [2, -22]], fur);
  poly(ctx, [[-10, -21], [-8.5, -28], [-4, -22]], '#f4a7b9');
  poly(ctx, [[10, -21], [8.5, -28], [4, -22]], '#f4a7b9');
  circle(ctx, -5, -13, 2, '#20142e');
  circle(ctx, 5, -13, 2, '#20142e');
  poly(ctx, [[-2, -8], [2, -8], [0, -5]], '#d96a7e');
  line(ctx, -14, -8, -6, -7, 'rgba(255,255,255,.8)', 1.2);
  line(ctx, 14, -8, 6, -7, 'rgba(255,255,255,.8)', 1.2);
  ellipse(ctx, -8, 22, 7, 4, fur);
  ellipse(ctx, 8, 22, 7, 4, fur);
  ctx.restore();
}

export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? colorB : colorA;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + h);
    ctx.lineTo(x + i * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  line(ctx, x + 4, y, x + w + 10, y, 'rgba(60,32,20,.45)', 3);
}

export function crate(ctx, x, y, w, h, wood = '#9a6636') {
  fillRR(ctx, x, y, w, h, 4, wood);
  fillRR(ctx, x, y, w, 9, 4, 'rgba(255,230,190,.35)');
  line(ctx, x + 3, y + h * 0.38, x + w - 3, y + h * 0.38, 'rgba(70,40,18,.5)', 3);
  line(ctx, x + 3, y + h * 0.7, x + w - 3, y + h * 0.7, 'rgba(70,40,18,.5)', 3);
  line(ctx, x + w * 0.16, y + 3, x + w * 0.16, y + h - 3, 'rgba(70,40,18,.35)', 3);
  line(ctx, x + w * 0.84, y + 3, x + w * 0.84, y + h - 3, 'rgba(70,40,18,.35)', 3);
}

export function fruitPile(ctx, x, y, color, leaf, rows = 3) {
  const spots = [[-30, 8], [-10, 10], [12, 10], [30, 8], [-20, -6], [2, -8], [22, -6], [-8, -20], [12, -20], [2, -32]];
  const count = rows === 3 ? spots.length : 6;
  for (let i = 0; i < count; i++) {
    const [dx, dy] = spots[i];
    circle(ctx, x + dx, y + dy, 13, color);
    circle(ctx, x + dx - 4, y + dy - 4, 4, 'rgba(255,255,255,.5)');
    ellipse(ctx, x + dx + 5, y + dy - 12, 6, 3, leaf, -0.6);
  }
}

export function basket(ctx, x, y, w, filled, fillColor) {
  poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 10, y + 38], [x - w / 2 + 10, y + 38]], '#b07a3f');
  for (let i = -2; i <= 2; i++) line(ctx, x + i * w * 0.17, y + 3, x + i * w * 0.14, y + 35, 'rgba(80,48,20,.55)', 3);
  line(ctx, x - w / 2 + 4, y + 14, x + w / 2 - 4, y + 14, 'rgba(80,48,20,.5)', 3);
  line(ctx, x - w / 2 + 8, y + 27, x + w / 2 - 8, y + 27, 'rgba(80,48,20,.5)', 3);
  fillRR(ctx, x - w / 2 - 3, y - 6, w + 6, 10, 5, '#8a5a2b');
  if (filled) {
    for (const dx of [-w * 0.28, -w * 0.09, w * 0.1, w * 0.28]) {
      circle(ctx, x + dx, y - 12, 11, fillColor);
      circle(ctx, x + dx - 3, y - 16, 3.5, 'rgba(255,255,255,.5)');
    }
  }
}

export function signBoard(ctx, x, y, w, h, board, label, ink, size = 21) {
  line(ctx, x, y - 26, x, y - h / 2, '#5b4326', 4);
  fillRR(ctx, x - w / 2, y - h / 2, w, h, 7, board);
  ctx.strokeStyle = 'rgba(70,40,18,.6)';
  ctx.lineWidth = 3;
  rr(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5);
  ctx.stroke();
  text(ctx, label, x, y + 1, size, ink);
}

export function person(ctx, x, y, scale, skin, shirt, skirt, hatColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  poly(ctx, [[-13, 46], [13, 46], [8, 8], [-8, 8]], skirt);
  fillRR(ctx, -11, -16, 22, 28, 8, shirt);
  line(ctx, -11, -8, -22, 14, skin, 7);
  line(ctx, 11, -8, 21, 10, skin, 7);
  circle(ctx, 0, -28, 12, skin);
  ellipse(ctx, 0, -38, 19, 6, hatColor);
  fillRR(ctx, -11, -50, 22, 13, 6, hatColor);
  circle(ctx, -4, -28, 1.7, '#241733');
  circle(ctx, 4, -28, 1.7, '#241733');
  ctx.strokeStyle = '#8a4b3a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -24, 5, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.restore();
}

export function tree(ctx, x, y, scale, trunk, leaves) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  poly(ctx, [[-7, 0], [7, 0], [3, -62], [-3, -62]], trunk);
  line(ctx, 0, -44, -26, -72, trunk, 7);
  line(ctx, 0, -52, 28, -80, trunk, 7);
  for (const [dx, dy, r] of [[-34, -84, 30], [0, -108, 38], [36, -86, 30], [-14, -72, 28], [18, -70, 27]]) {
    circle(ctx, dx, dy, r, leaves);
  }
  for (const [dx, dy, r] of [[-22, -98, 17], [14, -116, 18], [30, -78, 14]]) {
    circle(ctx, dx, dy, r, 'rgba(255,255,255,.16)');
  }
  ctx.restore();
}

export function palm(ctx, x, y, scale, coconuts) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(14, -70, 34, -128);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = -2.7 + i * 0.48;
    ctx.strokeStyle = i % 2 ? '#2e7d4f' : '#37955f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(34, -128);
    ctx.quadraticCurveTo(34 + Math.cos(a) * 52, -128 + Math.sin(a) * 40 - 14,
      34 + Math.cos(a) * 86, -128 + Math.sin(a) * 58 + 22);
    ctx.stroke();
  }
  if (coconuts) {
    circle(ctx, 24, -118, 9, '#6b8e3e');
    circle(ctx, 40, -114, 9, '#7da34a');
    circle(ctx, 32, -106, 8, '#5d7f34');
  }
  ctx.restore();
}

export function lampPost(ctx, x, y, scale, lit, frame = '#2c2440') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  line(ctx, 0, 0, 0, -104, frame, 6);
  fillRR(ctx, -13, -6, 26, 8, 3, frame);
  if (lit) circle(ctx, 0, -118, 30, 'rgba(255,205,110,.32)');
  poly(ctx, [[-14, -104], [14, -104], [9, -134], [-9, -134]], lit ? '#ffd98a' : '#8d93a8');
  poly(ctx, [[-17, -134], [17, -134], [0, -150]], frame);
  circle(ctx, 0, -118, 6, lit ? '#fff3cf' : '#c9cedd');
  ctx.restore();
}

export function jar(ctx, x, y, scale, color, band) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 17, 21, color);
  fillRR(ctx, -9, -27, 18, 10, 3, color);
  fillRR(ctx, -12, -31, 24, 6, 3, band);
  ctx.fillStyle = band;
  ctx.fillRect(-16, -4, 32, 7);
  ellipse(ctx, -6, -8, 5, 11, 'rgba(255,255,255,.4)', 0.3);
  ctx.restore();
}

export function umbrella(ctx, x, y, scale, colorA, colorB) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  line(ctx, 0, 58, 0, -6, '#5b4326', 5);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i * Math.PI) / 6;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 6;
    poly(ctx, [[0, -8], [Math.cos(a1) * 58, -8 + Math.sin(a1) * 34], [Math.cos(a2) * 58, -8 + Math.sin(a2) * 34]],
      i % 2 ? colorB : colorA);
  }
  circle(ctx, 0, -44, 5, colorB);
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
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], colors[i % colors.length]);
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
    circle(ctx, x, y + 13, 10, 'rgba(255,220,150,.28)');
    circle(ctx, x, y + 13, 5.5, color);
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

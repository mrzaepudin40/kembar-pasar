// Rendering: cached twin paintings, HUD, markers, the twin cursor, the
// magnifier lens and overlays. The counter of differences still to find
// is the biggest number on screen — it is the heart of the game.

import { PANEL, SCENES, VIEW } from './config.js';
import { circle, fillRR, glow, gradRect, line, rr, text } from './paint.js';
import { drawScene } from './scenes.js';
import { formatTime, remaining } from './world.js';
import { isMuted } from './audio.js';

const panelCache = { sceneId: null, left: null, right: null };

function cachedPanel(sceneId, variant) {
  if (panelCache.sceneId !== sceneId) {
    panelCache.sceneId = sceneId;
    panelCache.left = null;
    panelCache.right = null;
  }
  if (!panelCache[variant]) {
    const canvas = document.createElement('canvas');
    canvas.width = PANEL.width;
    canvas.height = PANEL.height;
    drawScene(canvas.getContext('2d'), sceneId, variant);
    panelCache[variant] = canvas;
  }
  return panelCache[variant];
}

export function buttonRects() {
  const labels = [
    ['hint', 'Hint  H'],
    ['pause', 'Pause  P'],
    ['help', 'Help  ?'],
    ['restart', 'Restart  R'],
    ['next', 'Next  N'],
  ];
  return labels.map(([id, label], i) => ({
    id, label, x: 712 + i * 110, y: 664, w: 102, h: 38,
  }));
}

export function sceneChipRects() {
  return SCENES.map((scene, i) => ({
    index: i, x: 24 + i * 52, y: 664, w: 44, h: 38,
  }));
}

function drawTopBar(ctx, game, now) {
  const state = game.state;
  const scene = state.scene;
  const left = remaining(game);
  gradRect(ctx, 0, 0, VIEW.width, 96, '#33204e', '#1d1233');
  for (let dx = 14; dx < VIEW.width; dx += 34) {
    for (let dy = 12; dy < 96; dy += 26) {
      circle(ctx, dx + (dy % 52 ? 9 : 0), dy, 1.7, 'rgba(255,217,138,.13)');
    }
  }
  fillRR(ctx, 0, 93, VIEW.width, 3, 0, 'rgba(255,209,102,.55)');
  // title block
  glow(ctx, 150, 34, 90, 'rgba(255,190,110,.22)');
  text(ctx, 'KEMBAR PASAR', 24, 30, 28, '#ffd98a', 'left');
  line(ctx, 26, 47, 238, 47, 'rgba(255,209,102,.5)', 2);
  circle(ctx, 246, 47, 3.4, '#ff8fa3');
  circle(ctx, 258, 47, 3.4, '#7fd1c0');
  text(ctx, `${scene.place} · ${scene.name}`, 24, 64, 19, '#e8dcff', 'left', '400');
  text(ctx, `Scene ${game.sceneIndex + 1} of ${SCENES.length}`, 24, 84, 14, '#a794c8', 'left', '400');
  // the counter: huge, central, impossible to miss
  const pulse = 1 + Math.max(0, 1 - (now - game.lastFindAt) / 450) * 0.07;
  ctx.save();
  ctx.translate(640, 48);
  ctx.scale(pulse, pulse);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 5;
  const pill = ctx.createLinearGradient(0, -42, 0, 42);
  if (left === 0) { pill.addColorStop(0, '#3f9e5f'); pill.addColorStop(1, '#256b40'); }
  else { pill.addColorStop(0, '#e85d47'); pill.addColorStop(1, '#b23a2a'); }
  ctx.fillStyle = pill;
  rr(ctx, -124, -42, 248, 84, 42);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 3;
  rr(ctx, -124, -42, 248, 84, 42);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,224,.4)';
  ctx.lineWidth = 1.6;
  rr(ctx, -116, -35, 232, 70, 35);
  ctx.stroke();
  glow(ctx, 0, -16, 74, 'rgba(255,230,170,.28)');
  text(ctx, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 0, -10, 40, '#fff6e0');
  // found pips inside the counter pill, one per difference
  const total = scene.differences.length;
  const pipGap = Math.min(22, 200 / Math.max(1, total - 1));
  const startX = -((total - 1) * pipGap) / 2;
  scene.differences.forEach((d, i) => {
    const found = state.found.has(d.id);
    circle(ctx, startX + i * pipGap, 24, 6.5, found ? '#ffd166' : 'rgba(255,246,224,.35)');
    if (found) text(ctx, '✓', startX + i * pipGap, 25, 10, '#7c4a12');
  });
  ctx.restore();
  // timer, score, hints
  const urgent = state.timeLeft <= 30 && state.phase === 'playing';
  const blink = urgent && Math.floor(now / 400) % 2 === 0;
  text(ctx, 'TIME', 918, 24, 14, '#a794c8');
  text(ctx, formatTime(state.timeLeft), 918, 54, 36, blink ? '#ff8fa3' : '#fff6e0');
  text(ctx, 'SCORE', 1052, 24, 14, '#a794c8');
  text(ctx, String(game.totalScore + (state.phase === 'complete' ? 0 : state.score)), 1052, 54, 32, '#ffd98a');
  text(ctx, 'HINTS', 1176, 24, 14, '#a794c8');
  text(ctx, '✦'.repeat(state.hintsLeft) || '—', 1176, 54, 26, '#7fd1c0');
  if (state.streak >= 2 && state.phase === 'playing') {
    text(ctx, `streak ×${state.streak}`, 1052, 84, 16, '#ff8fa3');
  }
  text(ctx, isMuted() ? 'muted · M' : 'sound · M', 1176, 84, 14, '#a794c8', 'center', '400');
  // time bar
  const frac = Math.max(0, state.timeLeft / scene.seconds);
  fillRR(ctx, 0, 96, VIEW.width, 6, 0, 'rgba(255,246,224,.14)');
  fillRR(ctx, 0, 96, VIEW.width * frac, 6, 0, urgent ? '#ff5d8f' : '#ffd166');
}

function drawMarker(ctx, x, y, radius, now, recent) {
  const pulse = recent ? 1 + Math.sin(now / 90) * 0.08 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = 'rgba(60,30,10,.55)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  circle(ctx, radius * 0.52, -radius * 0.52, 13, '#2e7d4f');
  ctx.strokeStyle = '#fff6e0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(radius * 0.52, -radius * 0.52, 13, 0, Math.PI * 2);
  ctx.stroke();
  text(ctx, '✓', radius * 0.52, -radius * 0.52 + 1, 16, '#fff6e0');
  ctx.restore();
}

function drawPanel(ctx, game, variant, originX, now, shakeX) {
  const state = game.state;
  const x = originX + shakeX;
  const y = PANEL.top;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  const frame = ctx.createLinearGradient(0, y - 7, 0, y + PANEL.height + 7);
  frame.addColorStop(0, '#4a3570');
  frame.addColorStop(1, '#2c1e52');
  ctx.fillStyle = frame;
  rr(ctx, x - 7, y - 7, PANEL.width + 14, PANEL.height + 14, 16);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,209,102,.65)';
  ctx.lineWidth = 2;
  rr(ctx, x - 7, y - 7, PANEL.width + 14, PANEL.height + 14, 16);
  ctx.stroke();
  ctx.save();
  rr(ctx, x, y, PANEL.width, PANEL.height, 10);
  ctx.clip();
  ctx.drawImage(cachedPanel(state.scene.id, variant), x, y);
  // hint ring pulses on both twins
  if (game.hintId && now < game.hintUntil) {
    const d = state.scene.differences.find((item) => item.id === game.hintId);
    if (d && !state.found.has(d.id)) {
      const r = 30 + Math.sin(now / 140) * 12;
      ctx.strokeStyle = 'rgba(127,209,192,.95)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(x + d.x, y + d.y, r + 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,246,224,.8)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x + d.x, y + d.y, r + 38, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // miss marks fade where the player guessed wrong
  for (const mark of game.missMarks) {
    const age = now - mark.at;
    if (age > 1400) continue;
    const alpha = 1 - age / 1400;
    ctx.strokeStyle = `rgba(255,93,143,${alpha})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + mark.x - 13, y + mark.y - 13);
    ctx.lineTo(x + mark.x + 13, y + mark.y + 13);
    ctx.moveTo(x + mark.x + 13, y + mark.y - 13);
    ctx.lineTo(x + mark.x - 13, y + mark.y + 13);
    ctx.stroke();
  }
  // found markers on both twins
  for (const d of state.scene.differences) {
    if (state.found.has(d.id)) {
      drawMarker(ctx, x + d.x, y + d.y, d.radius, now, now - game.lastFindAt < 900);
    }
  }
  ctx.restore();
  // panel tag
  const tag = variant === 'left' ? 'ORIGINAL' : 'THE TWIN';
  fillRR(ctx, x + 14, y + 12, 118, 28, 14, 'rgba(36,23,57,.78)');
  text(ctx, tag, x + 73, y + 27, 15, '#ffd98a');
}

function drawTwinCursor(ctx, game, now, shakeX) {
  if (game.state.phase !== 'playing' || game.paused || game.showHelp) return;
  for (const originX of [PANEL.leftX, PANEL.rightX]) {
    const x = originX + shakeX + game.cursor.x;
    const y = PANEL.top + game.cursor.y;
    ctx.strokeStyle = 'rgba(36,23,57,.65)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff6e0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, x - 25, y, x - 10, y, '#fff6e0', 3);
    line(ctx, x + 10, y, x + 25, y, '#fff6e0', 3);
    line(ctx, x, y - 25, x, y - 10, '#fff6e0', 3);
    line(ctx, x, y + 10, x, y + 25, '#fff6e0', 3);
    circle(ctx, x, y, 3, '#d94f3d');
  }
  void now;
}

function drawLens(ctx, game, shakeX) {
  const mouse = game.mouse;
  if (!game.lensOn || !mouse.panel || game.state.phase !== 'playing') return;
  const originX = mouse.panel === 'left' ? PANEL.leftX : PANEL.rightX;
  const cx = originX + shakeX + mouse.x;
  const cy = PANEL.top + mouse.y;
  const radius = 62;
  const zoom = 1.9;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  const source = cachedPanel(game.state.scene.id, mouse.panel);
  ctx.drawImage(source,
    mouse.x - radius / zoom, mouse.y - radius / zoom,
    (radius * 2) / zoom, (radius * 2) / zoom,
    cx - radius, cy - radius, radius * 2, radius * 2);
  ctx.restore();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, cx + radius * 0.72, cy + radius * 0.72, cx + radius * 1.25, cy + radius * 1.25, '#8a5a2b', 11);
}

function drawBottomBar(ctx, game, now) {
  gradRect(ctx, 0, 612, VIEW.width, 108, '#2c1e52', '#1a1030');
  for (let dx = 14; dx < VIEW.width; dx += 34) {
    circle(ctx, dx, 624, 1.6, 'rgba(255,217,138,.12)');
    circle(ctx, dx + 17, 708, 1.6, 'rgba(255,217,138,.12)');
  }
  fillRR(ctx, 0, 612, VIEW.width, 3, 0, 'rgba(255,209,102,.45)');
  // scene chips
  for (const chip of sceneChipRects()) {
    const active = chip.index === game.sceneIndex;
    const done = game.completed.has(chip.index);
    const locked = chip.index >= game.unlocked && !done;
    fillRR(ctx, chip.x, chip.y, chip.w, chip.h, 10,
      active ? '#d94f3d' : done ? '#2e7d4f' : locked ? '#372a52' : '#4a3570');
    fillRR(ctx, chip.x, chip.y, chip.w, chip.h / 2, 10, 'rgba(255,255,255,.14)');
    ctx.strokeStyle = active ? '#ffd98a' : 'rgba(255,217,138,.3)';
    ctx.lineWidth = active ? 2.2 : 1.4;
    rr(ctx, chip.x, chip.y, chip.w, chip.h, 10);
    ctx.stroke();
    text(ctx, locked ? '🔒' : done ? '✓' : String(chip.index + 1),
      chip.x + chip.w / 2, chip.y + chip.h / 2 + 1, locked ? 15 : 19, '#fff6e0');
  }
  text(ctx, 'scenes', 24, 650, 13, '#a794c8', 'left', '400');
  // message line
  const message = now < game.messageUntil ? game.message : '';
  if (message) {
    text(ctx, message, 640, 640, 21, '#ffe9bd');
  } else {
    text(ctx, 'Click a difference in either picture — or move the twin cursor and press Enter.',
      640, 640, 17, '#cbbce8', 'center', '400');
  }
  text(ctx, 'Arrows/WASD move · Enter mark · Shift lens',
    356, 700, 13, '#8d7ab0', 'left', '400');
  // buttons
  for (const button of buttonRects()) {
    const hover = game.mouse.screenX >= button.x && game.mouse.screenX <= button.x + button.w
      && game.mouse.screenY >= button.y && game.mouse.screenY <= button.y + button.h;
    fillRR(ctx, button.x, button.y, button.w, button.h, 19, hover ? '#5e4390' : '#3a2560');
    fillRR(ctx, button.x + 4, button.y + 3, button.w - 8, button.h / 2 - 3, 15, 'rgba(255,255,255,.13)');
    ctx.strokeStyle = 'rgba(255,217,138,.4)';
    ctx.lineWidth = 1.5;
    rr(ctx, button.x, button.y, button.w, button.h, 19);
    ctx.stroke();
    text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1, 16, '#ffe9bd');
  }
  const state = game.state;
  text(ctx, `found ${state.found.size}/${state.scene.differences.length} · mistakes ${state.mistakes}`,
    356, 683, 16, '#a794c8', 'left', '400');
}

function drawOverlay(ctx, game, now) {
  const state = game.state;
  if (game.showHelp) {
    fillRR(ctx, 0, 0, VIEW.width, VIEW.height, 0, 'rgba(20,12,36,.72)');
    fillRR(ctx, 340, 110, 600, 500, 22, '#2c1e52');
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 2.5;
    rr(ctx, 340, 110, 600, 500, 22);
    ctx.stroke();
    text(ctx, 'How to play', 640, 162, 38, '#ffd98a');
    const lines = [
      'Two pictures, almost the same. One of them is lying.',
      '',
      'Click any difference — in either picture — to mark it.',
      'The red counter shows how many are still hiding.',
      'A wrong click costs 5 seconds. Streaks earn bonus points.',
      'Hints pulse around a difference near your cursor.',
      '',
      'Mouse        click to mark · hold Shift for the lens',
      'Arrows/WASD  move the twin cursor in both pictures',
      'Enter/Space  mark at the cursor',
      'H hint · P pause · R restart · N next scene · M mute',
      '1–6 jump to an unlocked scene',
      '',
      'Six scenes, from the morning market to the night fair.',
      'Each hides more differences, and hides them better.',
    ];
    lines.forEach((lineText, i) => {
      text(ctx, lineText, 640, 212 + i * 27, 19, '#f2e9ff', 'center', '400');
    });
    text(ctx, 'Press ? or click Help to close', 640, 578, 16, '#a794c8', 'center', '400');
    return;
  }
  if (game.paused && state.phase === 'playing') {
    fillRR(ctx, 0, 96, VIEW.width, 516, 0, 'rgba(20,12,36,.62)');
    text(ctx, 'Paused', 640, 330, 54, '#ffd98a');
    text(ctx, 'The twins wait. Press P to keep hunting.', 640, 380, 21, '#f2e9ff', 'center', '400');
    return;
  }
  if (state.phase === 'complete' || state.phase === 'timeup') {
    const complete = state.phase === 'complete';
    const bob = Math.sin(now / 380) * 4;
    fillRR(ctx, 390, 268 + bob, 500, 190, 24, complete ? 'rgba(30,84,52,.94)' : 'rgba(92,32,52,.94)');
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 3;
    rr(ctx, 390, 268 + bob, 500, 190, 24);
    ctx.stroke();
    text(ctx, complete ? '★ Scene complete! ★' : 'Time up', 640, 322 + bob, 40, '#fff6e0');
    const stars = complete
      ? (state.mistakes === 0 ? '★★★' : state.mistakes <= 3 ? '★★☆' : '★☆☆')
      : `${state.found.size} of ${state.scene.differences.length} found`;
    text(ctx, stars, 640, 368 + bob, 30, '#ffd166');
    text(ctx, complete
      ? `Score ${state.score} · best streak ×${state.bestStreak} · press N for the next scene`
      : `${remaining(game)} still hiding · press R to try this scene again`,
    640, 412 + bob, 18, '#f2e9ff', 'center', '400');
  }
}

export function render(ctx, game, now) {
  const bg = ctx.createRadialGradient(640, 330, 240, 640, 360, 860);
  bg.addColorStop(0, '#2c1e52');
  bg.addColorStop(1, '#150d28');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const shakeX = now < game.shakeUntil ? Math.sin(now / 28) * 5 : 0;
  drawTopBar(ctx, game, now);
  drawPanel(ctx, game, 'left', PANEL.leftX, now, shakeX);
  drawPanel(ctx, game, 'right', PANEL.rightX, now, shakeX);
  drawTwinCursor(ctx, game, now, shakeX);
  drawLens(ctx, game, shakeX);
  drawBottomBar(ctx, game, now);
  drawOverlay(ctx, game, now);
}

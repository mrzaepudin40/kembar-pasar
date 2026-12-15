// Input: mouse clicks on either twin, a keyboard twin cursor that moves
// in both pictures at once, and single-key commands. Coordinates are
// converted from screen space into panel space here and nowhere else.

import { PANEL, SCENES } from './config.js';
import { buttonRects, sceneChipRects } from './render.js';

export function panelAt(screenX, screenY) {
  if (screenY < PANEL.top || screenY > PANEL.top + PANEL.height) return null;
  if (screenX >= PANEL.leftX && screenX <= PANEL.leftX + PANEL.width) {
    return { panel: 'left', x: screenX - PANEL.leftX, y: screenY - PANEL.top };
  }
  if (screenX >= PANEL.rightX && screenX <= PANEL.rightX + PANEL.width) {
    return { panel: 'right', x: screenX - PANEL.rightX, y: screenY - PANEL.top };
  }
  return null;
}

function toCanvasCoords(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

export function attachInput(canvas, game, actions) {
  canvas.addEventListener('pointermove', (event) => {
    const pos = toCanvasCoords(canvas, event);
    game.mouse.screenX = pos.x;
    game.mouse.screenY = pos.y;
    const hit = panelAt(pos.x, pos.y);
    if (hit) {
      game.mouse.panel = hit.panel;
      game.mouse.x = hit.x;
      game.mouse.y = hit.y;
      game.cursor.x = hit.x;
      game.cursor.y = hit.y;
    } else {
      game.mouse.panel = null;
    }
    game.lensOn = event.shiftKey;
  });

  canvas.addEventListener('pointerdown', (event) => {
    canvas.focus();
    const pos = toCanvasCoords(canvas, event);
    for (const button of buttonRects()) {
      if (pos.x >= button.x && pos.x <= button.x + button.w
        && pos.y >= button.y && pos.y <= button.y + button.h) {
        actions.command(button.id);
        return;
      }
    }
    for (const chip of sceneChipRects()) {
      if (pos.x >= chip.x && pos.x <= chip.x + chip.w
        && pos.y >= chip.y && pos.y <= chip.y + chip.h) {
        actions.selectScene(chip.index);
        return;
      }
    }
    const hit = panelAt(pos.x, pos.y);
    if (hit) {
      game.cursor.x = hit.x;
      game.cursor.y = hit.y;
      actions.guess(hit.x, hit.y);
    }
  });

  const held = new Set();
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    if (event.key === 'Shift') game.lensOn = true;
    held.add(key);
    if (event.repeat) return;
    if (key === 'enter' || key === ' ') actions.guess(game.cursor.x, game.cursor.y);
    else if (key === 'h') actions.command('hint');
    else if (key === 'p') actions.command('pause');
    else if (key === '?' || key === '/') actions.command('help');
    else if (key === 'r') actions.command('restart');
    else if (key === 'n') actions.command('next');
    else if (key === 'm') actions.command('mute');
    else if (key >= '1' && key <= String(SCENES.length)) {
      actions.selectScene(Number(key) - 1);
    }
  });
  window.addEventListener('keyup', (event) => {
    if (event.key === 'Shift') game.lensOn = false;
    held.delete(event.key.toLowerCase());
  });

  // Smooth twin-cursor movement while keys are held.
  return function pollKeys(dtSeconds) {
    const speed = 340 * dtSeconds;
    let dx = 0;
    let dy = 0;
    if (held.has('arrowleft') || held.has('a')) dx -= speed;
    if (held.has('arrowright') || held.has('d')) dx += speed;
    if (held.has('arrowup') || held.has('w')) dy -= speed;
    if (held.has('arrowdown') || held.has('s')) dy += speed;
    if (dx || dy) {
      game.cursor.x = Math.min(PANEL.width - 8, Math.max(8, game.cursor.x + dx));
      game.cursor.y = Math.min(PANEL.height - 8, Math.max(8, game.cursor.y + dy));
    }
  };
}

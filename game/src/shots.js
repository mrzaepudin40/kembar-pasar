// Staged moments for screenshots: ?shot=cover|harbor|glass|fair.
// Each stage is a real game state — found markers, a live counter, the
// twin cursor — so the screenshots show the game exactly as it plays.

import { startScene, setMessage } from './world.js';

const STAGES = {
  cover: {
    scene: 0,
    found: ['cloud', 'sign', 'fruit'],
    timeLeft: 128,
    score: 375,
    streak: 3,
    cursor: { x: 424, y: 126 },
    message: 'Found — limes snuck into the oranges. +150',
  },
  harbor: {
    scene: 1,
    found: ['lighthouse', 'sail-mark', 'buoy', 'gull'],
    timeLeft: 104,
    score: 550,
    streak: 4,
    cursor: { x: 214, y: 408 },
    message: 'Found — the sail emblem changed. +175',
  },
  glass: {
    scene: 4,
    found: ['orchid', 'butterfly', 'watering-can', 'hanging-basket', 'label'],
    timeLeft: 96,
    score: 825,
    streak: 5,
    cursor: { x: 330, y: 322 },
    hint: 'fountain',
    message: 'Hint: look where the ring pulses. −40',
  },
  fair: {
    scene: 5,
    found: ['moon', 'balloon', 'tent', 'sign', 'popcorn', 'ticket-number', 'star'],
    timeLeft: 71,
    score: 1225,
    streak: 7,
    cursor: { x: 462, y: 380 },
    message: 'Found — the ticket number was repainted. +250',
  },
};

export function applyShot(game, name, now) {
  const stage = STAGES[name];
  if (!stage) return false;
  game.unlocked = 6;
  startScene(game, stage.scene, now);
  for (const id of stage.found) game.state.found.add(id);
  game.state.timeLeft = stage.timeLeft;
  game.state.score = stage.score;
  game.state.streak = stage.streak;
  game.state.bestStreak = stage.streak;
  game.cursor.x = stage.cursor.x;
  game.cursor.y = stage.cursor.y;
  game.mouse.panel = null;
  game.mouse.screenX = -100;
  game.mouse.screenY = -100;
  game.lastFindAt = now - 2000;
  if (stage.hint) {
    game.hintId = stage.hint;
    game.hintUntil = now + 60000;
    game.state.hintsLeft -= 1;
  }
  setMessage(game, stage.message, now, 60000);
  return true;
}

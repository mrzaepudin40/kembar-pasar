// Kembar Pasar — entry point. Wires the world, renderer, input and
// sound together and runs the frame loop. Everything else lives in its
// own module: config (scenes), scenes (paintings), paint (props),
// world (rules), render (HUD), input, audio, shots, random.

import { SCENES } from './config.js';
import { createGame, guess, nextSceneIndex, startScene, tick, useHint } from './world.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import {
  soundClick, soundFind, soundHint, soundLose, soundMiss, soundWin, toggleMute,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.tabIndex = 0;

const game = createGame();
game.mouse.screenX = -100;
game.mouse.screenY = -100;
game.lensOn = false;

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const bootTime = performance.now();
if (!shotName || !applyShot(game, shotName, bootTime)) {
  startScene(game, 0, bootTime);
}

function doGuess(x, y) {
  const now = performance.now();
  const result = guess(game, x, y, now);
  if (result.kind === 'found') soundFind(game.state.streak);
  else if (result.kind === 'complete') soundWin();
  else if (result.kind === 'miss') soundMiss();
  else if (result.kind === 'timeup') soundLose();
  return result;
}

function command(id) {
  const now = performance.now();
  if (id === 'hint') {
    if (useHint(game, now)) soundHint();
  } else if (id === 'pause') {
    game.paused = !game.paused;
    soundClick();
  } else if (id === 'help') {
    game.showHelp = !game.showHelp;
    soundClick();
  } else if (id === 'restart') {
    startScene(game, game.sceneIndex, now);
    soundClick();
  } else if (id === 'next') {
    const next = nextSceneIndex(game);
    if (next < game.unlocked || game.completed.has(next)) {
      startScene(game, next, now);
    } else {
      startScene(game, game.sceneIndex, now);
    }
    soundClick();
  } else if (id === 'mute') {
    toggleMute();
  }
}

function selectScene(index) {
  if (index < 0 || index >= SCENES.length) return;
  if (index >= game.unlocked && !game.completed.has(index)) {
    game.message = 'That scene is still locked — finish the one before it.';
    game.messageUntil = performance.now() + 2200;
    soundMiss();
    return;
  }
  startScene(game, index, performance.now());
  soundClick();
}

const pollKeys = attachInput(canvas, game, {
  guess: doGuess,
  command,
  selectScene,
});

// A small handle for automated play-testing in a headless browser.
window.__kembar = { game, guess: doGuess, command, selectScene, startScene };

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  pollKeys(dt);
  if (!shotName) {
    const event = tick(game, dt, now);
    if (event === 'timeup') soundLose();
  }
  render(ctx, game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Game rules and state: guessing, streaks, hints, the clock, and the
// journey through the six twin scenes. Rendering never mutates this.

import { SCENES, SCORE } from './config.js';

export function createGame() {
  return {
    sceneIndex: 0,
    unlocked: 1,
    totalScore: 0,
    completed: new Set(),
    state: null,
    cursor: { x: 300, y: 250 },
    mouse: { x: -100, y: -100, panel: null, down: false },
    showHelp: false,
    paused: false,
    message: '',
    messageUntil: 0,
    lastFindAt: 0,
    shakeUntil: 0,
    hintUntil: 0,
    hintId: null,
    missMarks: [],
    startedAt: 0,
  };
}

export function startScene(game, index, now) {
  const scene = SCENES[index];
  game.sceneIndex = index;
  game.state = {
    scene,
    found: new Set(),
    mistakes: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: scene.hints,
    score: 0,
    timeLeft: scene.seconds,
    phase: 'playing', // playing | complete | timeup
    finishedAt: 0,
  };
  game.paused = false;
  game.hintId = null;
  game.missMarks = [];
  game.startedAt = now;
  setMessage(game, scene.intro, now, 4200);
  return game.state;
}

export function setMessage(game, message, now, holdMs = 2600) {
  game.message = message;
  game.messageUntil = now + holdMs;
}

export function remaining(game) {
  return game.state.scene.differences.length - game.state.found.size;
}

export function guess(game, x, y, now) {
  const state = game.state;
  if (!state || state.phase !== 'playing' || game.paused) return { kind: 'ignored' };
  let nearest = null;
  let nearestDist = Infinity;
  for (const d of state.scene.differences) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = d;
    }
  }
  if (nearest && nearestDist <= nearest.radius) {
    state.found.add(nearest.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = SCORE.findBase + (state.streak - 1) * SCORE.streakBonus;
    state.score += gained;
    game.lastFindAt = now;
    if (game.hintId === nearest.id) game.hintId = null;
    if (remaining(game) === 0) {
      const bonus = Math.ceil(state.timeLeft) * SCORE.timeBonusPerSecond;
      state.score += bonus;
      state.phase = 'complete';
      state.finishedAt = now;
      game.totalScore += state.score;
      game.completed.add(game.sceneIndex);
      game.unlocked = Math.max(game.unlocked, Math.min(SCENES.length, game.sceneIndex + 2));
      setMessage(game, `Scene complete! Time bonus +${bonus}.`, now, 6000);
      return { kind: 'complete', diff: nearest, gained, bonus };
    }
    setMessage(game, `Found — ${nearest.label}. +${gained}`, now);
    return { kind: 'found', diff: nearest, gained };
  }
  state.mistakes += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - SCORE.missPenaltySeconds);
  game.shakeUntil = now + 320;
  game.missMarks.push({ x, y, at: now });
  if (game.missMarks.length > 6) game.missMarks.shift();
  setMessage(game, `Not there. −${SCORE.missPenaltySeconds} seconds.`, now, 1800);
  if (state.timeLeft <= 0) {
    state.phase = 'timeup';
    state.finishedAt = now;
    return { kind: 'timeup' };
  }
  return { kind: 'miss' };
}

export function useHint(game, now) {
  const state = game.state;
  if (!state || state.phase !== 'playing' || game.paused) return null;
  if (state.hintsLeft <= 0) {
    setMessage(game, 'No hints left in this scene.', now, 1800);
    return null;
  }
  const unfound = state.scene.differences.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return null;
  // Hint the difference nearest the player's cursor: it rewards looking
  // in roughly the right neighbourhood instead of giving the game away.
  let best = unfound[0];
  let bestDist = Infinity;
  for (const d of unfound) {
    const dist = Math.hypot(game.cursor.x - d.x, game.cursor.y - d.y);
    if (dist < bestDist) {
      bestDist = dist;
      best = d;
    }
  }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - SCORE.hintPenalty);
  game.hintId = best.id;
  game.hintUntil = now + 2600;
  setMessage(game, `Hint: look where the ring pulses. −${SCORE.hintPenalty}`, now, 2400);
  return best;
}

export function tick(game, dtSeconds, now) {
  const state = game.state;
  if (!state || state.phase !== 'playing' || game.paused || game.showHelp) return null;
  state.timeLeft -= dtSeconds;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.phase = 'timeup';
    state.finishedAt = now;
    setMessage(game, 'Time up. The twins keep their secrets — try again.', now, 6000);
    return 'timeup';
  }
  return null;
}

export function nextSceneIndex(game) {
  return (game.sceneIndex + 1) % SCENES.length;
}

export function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

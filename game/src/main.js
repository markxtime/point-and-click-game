// main.js — bootstrap and the game loop. One room, one canvas, no network.
// Click to walk, click an item then a thing to use it, click dialogue to go on.

import { VIEW } from './config.js';
import { createState } from './state.js';
import { updateWalk } from './player.js';
import { onClick, onKeyDown, onMouseLeave, onMouseMove } from './input.js';
import { render } from './render.js';
import { applyScene } from './scenes.js';
import { finishWinding, interact } from './puzzles.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const game = {
  state: createState(),
  newState: () => createState(),
};

canvas.width = VIEW.w;
canvas.height = VIEW.h;

applyScene(game.state);

canvas.addEventListener('mousemove', (event) => onMouseMove(game, canvas, event));
canvas.addEventListener('mouseleave', () => onMouseLeave(game));
canvas.addEventListener('click', (event) => onClick(game, canvas, event));
window.addEventListener('keydown', (event) => onKeyDown(game, event));

let last = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const { state } = game;

  // winding the clock: a short animation, then the bell strikes twelve
  if (state.winding > 0 && state.winding < 1) {
    state.winding = Math.min(1, state.winding + dt / 1.2);
    if (state.winding >= 1) finishWinding(game);
  }
  if (state.chime > 0 && state.chime < 1) {
    state.chime = Math.min(1, state.chime + dt / 1.6);
  }

  // Pip arrives: fire the action he walked over for
  if (updateWalk(state, dt) && state.pendingAction) {
    const action = state.pendingAction;
    state.pendingAction = null;
    interact(game, action.hotspot, action.item);
  }

  render(ctx, game, now, dt);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);

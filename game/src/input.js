// input.js — mouse, keyboard and the click-to-walk loop.
// Click a hotspot: Pip walks there first, then the action fires at once.
// Click the dialogue bar (or anywhere while a line shows) to hear the next line.

import { FLOOR_Y, INVENTORY_BAR, VIEW } from './config.js';
import { advanceDialogue, alderLine, dialogueShowing, say } from './dialogue.js';
import { actionLabel, hotspotAt } from './hotspots.js';
import { itemAt } from './inventory.js';
import { walkTo } from './player.js';
import { interact } from './puzzles.js';
import { click as clickSound } from './audio.js';

/** Convert a pointer event to scene coordinates (the canvas is 1280x720). */
export function scenePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.w,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.h,
  };
}

/** Hover tracking: which hotspot the cursor is over, for the glow and the label. */
export function onMouseMove(game, canvas, event) {
  const { state } = game;
  const p = scenePoint(canvas, event);
  state.mouse = { x: p.x, y: p.y, inside: true };
  if (state.screen !== 'play') {
    state.hovered = null;
    return;
  }
  state.hovered = hotspotAt(state, p.x, p.y);
  canvas.style.cursor = state.hovered || itemAt(state, p.x, p.y) ? 'pointer' : 'default';
}

/** The label drawn next to the cursor: what this click will do. */
export function cursorLabel(state) {
  if (state.screen !== 'play' || !state.mouse.inside) return null;
  const { x, y } = state.mouse;
  if (dialogueShowing(state)) return 'Click for the next line';
  const item = itemAt(state, x, y);
  if (item) return state.selected === item.id ? `Put down the ${item.name}` : `Pick up the ${item.name}`;
  if (state.hovered) return actionLabel(state, state.hovered);
  if (y > FLOOR_Y && y < INVENTORY_BAR.y) return 'Walk here';
  return null;
}

export function onMouseLeave(game) {
  game.state.mouse.inside = false;
  game.state.hovered = null;
}

/** One click: title → play, win → restart, dialogue → next line, else walk + act. */
export function onClick(game, canvas, event) {
  const { state } = game;
  const p = scenePoint(canvas, event);
  state.clicks += 1;
  clickSound(game);

  if (state.screen === 'title') {
    startPlay(game);
    return;
  }
  if (state.screen === 'won') {
    restart(game);
    return;
  }
  if (dialogueShowing(state)) {
    advanceDialogue(state);
    return;
  }

  // inventory first: selecting an item never walks Pip anywhere
  const item = itemAt(state, p.x, p.y);
  if (item) {
    state.selected = state.selected === item.id ? null : item.id;
    return;
  }

  const hotspot = hotspotAt(state, p.x, p.y);
  if (hotspot) {
    const itemId = state.selected;
    state.selected = null;
    const arrived = walkTo(state, hotspot.walkTo);
    if (arrived) {
      interact(game, hotspot.id, itemId);
    } else {
      state.pendingAction = { hotspot: hotspot.id, item: itemId };
    }
    return;
  }

  // empty floor: just walk there
  state.pendingAction = null;
  if (p.y > 300) walkTo(state, p.x);
}

function startPlay(game) {
  const { state } = game;
  state.screen = 'play';
  state.startedAt = performance.now();
  say(state, 'Mr. Alder', alderLine(state));
}

function restart(game) {
  const { state } = game;
  const muted = state.muted;
  const fresh = game.newState();
  Object.assign(state, fresh);
  state.muted = muted;
  state.screen = 'play';
  state.startedAt = performance.now();
}

/** Keyboard: M mutes, Escape puts the selected item down. */
export function onKeyDown(game, event) {
  const { state } = game;
  if (event.key === 'm' || event.key === 'M') {
    state.muted = !state.muted;
  } else if (event.key === 'Escape') {
    state.selected = null;
  } else if ((event.key === 'Enter' || event.key === ' ') && state.screen === 'title') {
    startPlay(game);
  }
}

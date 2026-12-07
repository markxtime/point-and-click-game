// puzzles.js — what happens when Pip reaches a hotspot, with or without an item.
// The puzzle chain is story-shaped, not guesswork: biscuit → cat → key → clock → letter.
// Every wrong combination gets a sensible answer, never silence.

import { ITEMS, addItem, hasItem, removeItem } from './state.js';
import { LINES, alderLine, say } from './dialogue.js';
import { chime, horn, meow, pickup, pour, tick } from './audio.js';

/** Run the interaction for a hotspot Pip has just walked to. */
export function interact(game, hotspotId, itemId) {
  const { state } = game;
  if (itemId) {
    useItemOn(game, itemId, hotspotId);
    return;
  }
  switch (hotspotId) {
    case 'alder':
      say(state, 'Mr. Alder', alderLine(state));
      break;
    case 'clock':
      if (state.flags.clockWound) say(state, 'Pip', LINES.clockWound);
      else if (state.flags.keyTaken) say(state, 'Pip', LINES.clockNoKey);
      else say(state, 'Pip', LINES.clockStopped);
      break;
    case 'keyHook':
      if (state.flags.keyTaken) say(state, 'Pip', LINES.hookEmpty);
      else say(state, 'Pip', LINES.keyTooHigh);
      break;
    case 'floorKey':
      takeKey(game);
      break;
    case 'biscuitTin':
      openTin(game);
      break;
    case 'cat':
      say(state, 'Pip', state.flags.catFed ? LINES.catEating : LINES.catAsleep);
      break;
    case 'teapot':
      pour(game);
      say(state, 'Pip', LINES.teapot);
      break;
    case 'mailbag':
      say(state, 'Pip', state.flags.clockWound ? LINES.mailbagReady : LINES.mailbag);
      break;
    case 'window':
      say(state, 'Pip', state.flags.clockWound ? LINES.windowBoat : LINES.windowRain);
      break;
    default:
      break;
  }
}

/** Use a selected inventory item on a hotspot. */
export function useItemOn(game, itemId, hotspotId) {
  const { state } = game;
  if (itemId === 'key' && hotspotId === 'clock') {
    windClock(game);
    return;
  }
  if (itemId === 'biscuit' && hotspotId === 'cat') {
    feedCat(game);
    return;
  }
  if (itemId === 'letter' && (hotspotId === 'alder' || hotspotId === 'mailbag')) {
    deliverLetter(game);
    return;
  }
  if (itemId === 'letter' && hotspotId === 'clock') {
    say(state, 'Pip', LINES.letterRefuse);
    return;
  }
  if (itemId === 'biscuit' && hotspotId === 'alder') {
    say(state, 'Mr. Alder', LINES.biscuitToAlder);
    return;
  }
  if (itemId === 'key') {
    say(state, 'Pip', LINES.keyWrong);
    return;
  }
  if (itemId === 'letter' && hotspotId === 'cat') {
    say(state, 'Pip', LINES.letterToCat);
    return;
  }
  if (itemId === 'watch' && hotspotId === 'cat') {
    say(state, 'Pip', LINES.watchToCat);
    return;
  }
  if (itemId === 'watch') {
    say(state, 'Pip', LINES.watchStopped);
    return;
  }
  if (itemId === 'biscuit') {
    say(state, 'Pip', 'The biscuit is for Marmalade. Nobody else here wants it.');
    return;
  }
  if (itemId === 'letter') {
    say(state, 'Pip', LINES.letterRefuse);
  }
}

function openTin(game) {
  const { state } = game;
  if (state.flags.tinOpened) {
    say(state, 'Pip', LINES.tinEmpty);
    return;
  }
  state.flags.tinOpened = true;
  addItem(state, ITEMS.biscuit);
  pickup(game);
  say(state, 'Pip', LINES.tinOpen);
}

function feedCat(game) {
  const { state } = game;
  if (state.flags.catFed) {
    say(state, 'Pip', LINES.catEating);
    return;
  }
  removeItem(state, 'biscuit');
  state.flags.catFed = true;
  meow(game);
  say(state, 'Pip', LINES.catFed);
}

function takeKey(game) {
  const { state } = game;
  if (state.flags.keyTaken) return;
  state.flags.keyTaken = true;
  addItem(state, ITEMS.key);
  pickup(game);
  say(state, 'Pip', LINES.keyGot);
}

function windClock(game) {
  const { state } = game;
  if (state.flags.clockWound) {
    say(state, 'Pip', LINES.clockWound);
    return;
  }
  removeItem(state, 'key');
  state.flags.clockWound = true;
  state.winding = 0.0001; // kick off the winding animation
  tick(game);
}

export function finishWinding(game) {
  const { state } = game;
  state.winding = 0;
  state.chime = 0.0001; // kick off the strike-twelve animation
  chime(game);
  horn(game);
  say(state, 'Mr. Alder', LINES.strikeTwelve);
}

function deliverLetter(game) {
  const { state } = game;
  if (state.flags.letterDelivered) return;
  if (!state.flags.clockWound) {
    say(state, 'Mr. Alder', LINES.letterRefuse);
    return;
  }
  state.flags.letterDelivered = true;
  removeItem(state, 'letter');
  const seconds = Math.max(1, Math.round((performance.now() - state.startedAt) / 1000));
  state.won = true;
  state.screen = 'won';
  state.winStats = { seconds, clicks: state.clicks };
  chime(game);
  say(state, 'Mr. Alder', LINES.letterDelivered);
}

export { hasItem };

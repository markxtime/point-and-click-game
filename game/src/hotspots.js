// hotspots.js — which parts of the room answer a click, and what the click means.
// The label under the cursor always says the action out loud, so nothing is a
// guessing game: "Talk to Mr. Alder", "Wind the Clock with the Winding Key".

import { CAT_FLOOR, FLOOR_KEY, HOTSPOTS } from './config.js';
import { hasItem } from './state.js';

/** Hotspots visible right now, in a stable order. The cat and the key move. */
export function visibleHotspots(state) {
  const list = [];
  const push = (id, rect) => list.push({ id, ...rect });
  push('window', HOTSPOTS.window);
  push('biscuitTin', HOTSPOTS.biscuitTin);
  if (!state.flags.catFed && !state.flags.keyTaken) push('keyHook', HOTSPOTS.keyHook);
  if (state.flags.catFed && !state.flags.keyTaken) push('floorKey', FLOOR_KEY);
  push('teapot', HOTSPOTS.teapot);
  push('clock', HOTSPOTS.clock);
  push('alder', HOTSPOTS.alder);
  push('cat', state.flags.catFed ? CAT_FLOOR : HOTSPOTS.cat);
  push('mailbag', HOTSPOTS.mailbag);
  return list;
}

/** The hotspot at scene point (x, y), or null. */
export function hotspotAt(state, x, y) {
  for (const h of visibleHotspots(state)) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

/** What a click on this hotspot will do, given the selected item (or none). */
export function actionLabel(state, hotspot) {
  const item = state.selected;
  const f = state.flags;
  switch (hotspot.id) {
    case 'alder':
      if (item === 'letter') return f.clockWound ? 'Give the Sealed Letter to Mr. Alder' : 'Give the Sealed Letter to Mr. Alder';
      if (item) return `Use ${itemName(state, item)} on Mr. Alder`;
      return 'Talk to Mr. Alder';
    case 'clock':
      if (item === 'key') return 'Wind the Clock with the Winding Key';
      if (item) return `Use ${itemName(state, item)} on the Clock`;
      return f.clockWound ? 'Look at the Grandfather Clock' : 'Examine the Grandfather Clock';
    case 'keyHook':
      return 'Reach for the Winding Key';
    case 'floorKey':
      return 'Pick up the Winding Key';
    case 'cat':
      if (item === 'biscuit') return 'Give the Fish Biscuit to Marmalade';
      if (item) return `Use ${itemName(state, item)} on Marmalade`;
      return f.catFed ? 'Look at Marmalade' : 'Look at Marmalade';
    case 'biscuitTin':
      return f.tinOpened ? 'Look at the Biscuit Tin' : 'Open the Biscuit Tin';
    case 'teapot':
      return 'Look at the Teapot';
    case 'mailbag':
      if (item === 'letter') return 'Put the Sealed Letter in the Mailbag';
      if (item) return `Use ${itemName(state, item)} on the Mailbag`;
      return 'Look at the Mailbag';
    case 'window':
      return 'Look out of the Window';
    default:
      return hotspot.label;
  }
}

function itemName(state, id) {
  const found = state.inventory.find((item) => item.id === id);
  return found ? found.name : id;
}

/** Can Pip reach this hotspot from the floor? (Everything is one room.) */
export function isReachable() {
  return true;
}

export { hasItem };

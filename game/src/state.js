// state.js — the whole game state in one plain object, plus the item catalogue.
// Nothing here touches the DOM; render.js reads it, puzzles.js changes it.

export const ITEMS = {
  letter: { id: 'letter', name: 'Sealed Letter', blurb: 'For the midnight mail boat.' },
  watch: { id: 'watch', name: 'Pocket Watch', blurb: 'Stopped at 11:47. Useless.' },
  biscuit: { id: 'biscuit', name: 'Fish Biscuit', blurb: "Marmalade's favourite." },
  key: { id: 'key', name: 'Winding Key', blurb: 'Brass, warm from the cat.' },
};

export function createState() {
  return {
    screen: 'title', // 'title' | 'play' | 'won'
    startedAt: 0, // performance.now() when play began
    clicks: 0,
    flags: {
      metAlder: false,
      tinOpened: false,
      catFed: false,
      keyTaken: false,
      clockWound: false,
      letterDelivered: false,
    },
    inventory: [ITEMS.letter, ITEMS.watch],
    selected: null, // id of the selected inventory item, or null
    dialogue: [], // queue of { speaker, text }
    dialogueLine: null, // current { speaker, text } shown in the bar
    hovered: null, // hotspot id under the mouse
    mouse: { x: 0, y: 0, inside: false },
    pip: { x: 180, targetX: 180, facing: 1, step: 0, walking: false },
    pendingAction: null, // { hotspot, item } fired when Pip arrives
    winding: 0, // 0..1 progress of the clock-winding animation
    chime: 0, // 0..1 progress of the strike-twelve animation
    rainSeed: 7,
    muted: false,
    won: false,
    winStats: null, // { seconds, clicks }
  };
}

/** Fresh play state, keeping the mute setting. */
export function resetState(state) {
  const muted = state.muted;
  const fresh = createState();
  fresh.muted = muted;
  return fresh;
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function addItem(state, item) {
  if (!hasItem(state, item.id)) state.inventory.push(item);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
  if (state.selected === id) state.selected = null;
}

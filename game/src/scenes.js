// scenes.js — deterministic states for screenshots, using the same game logic.
// ?scene=title | play | cat | finale. Each one is a real state of the game:
// the same flags, dialogue and inventory a player would have at that moment.

import { LINES, say } from './dialogue.js';

/** Apply a ?scene= preset to a fresh state. Returns false for unknown scenes. */
export function applyScene(state, name) {
  const params = new URLSearchParams(window.location.search);
  const scene = name ?? params.get('scene');
  if (!scene) return false;
  switch (scene) {
    case 'title':
      state.screen = 'title';
      return true;
    case 'play': {
      // mid-game cover shot: Pip by the clock, Alder's opening line showing,
      // letter and pocket watch in the strip, the key still on its hook.
      state.screen = 'play';
      state.startedAt = performance.now();
      state.flags.metAlder = true;
      state.pip.x = 545;
      state.pip.targetX = 545;
      state.pip.facing = 1;
      state.hovered = { id: 'clock', x: 572, y: 82, w: 136, h: 518, walkTo: 640 };
      say(state, 'Mr. Alder', 'Pip! The midnight boat leaves when the big clock strikes twelve — but the clock has stopped at 11:47. The winding key hangs on the high hook, and my knees won’t climb a chair. Marmalade keeps batting at it.');
      return true;
    }
    case 'cat': {
      // the puzzle's turning point: biscuit eaten, key knocked to the floor.
      state.screen = 'play';
      state.startedAt = performance.now();
      state.flags.metAlder = true;
      state.flags.tinOpened = true;
      state.flags.catFed = true;
      state.pip.x = 500;
      state.pip.targetX = 500;
      state.pip.facing = 1;
      state.hovered = { id: 'floorKey', x: 452, y: 562, w: 56, h: 38, walkTo: 480 };
      // no dialogue line here: the key and the cat stay fully visible.
      return true;
    }
    case 'finale': {
      // the win: clock struck twelve, letter delivered, boat lantern lit.
      state.screen = 'won';
      state.won = true;
      state.flags.metAlder = true;
      state.flags.tinOpened = true;
      state.flags.catFed = true;
      state.flags.keyTaken = true;
      state.flags.clockWound = true;
      state.flags.letterDelivered = true;
      state.winStats = { seconds: 214, clicks: 18 };
      state.pip.x = 700;
      state.pip.targetX = 700;
      state.pip.facing = 1;
      state.inventory = state.inventory.filter((item) => item.id !== 'letter');
      say(state, 'Mr. Alder', LINES.letterDelivered);
      return true;
    }
    default:
      return false;
  }
}

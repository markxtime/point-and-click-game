// dialogue.js — the words. Mr. Alder remembers what Pip has done: every line
// he says depends on the flags, so the story answers the player's progress.

/** Queue a line in the dialogue bar. */
export function say(state, speaker, text) {
  state.dialogue.push({ speaker, text });
  if (!state.dialogueLine) advanceDialogue(state);
}

/** Show the next queued line, or close the bar when the queue is empty. */
export function advanceDialogue(state) {
  const next = state.dialogue.shift();
  state.dialogueLine = next ?? null;
}

export function dialogueShowing(state) {
  return state.dialogueLine !== null;
}

/** What Mr. Alder says when Pip talks to him — he remembers everything. */
export function alderLine(state) {
  const f = state.flags;
  if (f.clockWound && !f.letterDelivered) {
    return "Twelve o'clock! The boat! Give me the letter, child — I'll put it in the mailbag myself.";
  }
  if (f.keyTaken) {
    return 'Wind the clock, Pip. Turn the key till the bell rings — the boat leaves on the twelfth chime.';
  }
  if (f.catFed) {
    return 'The key! Quick, child — pick it up before Marmalade bats it under the bench.';
  }
  if (f.tinOpened) {
    return "A fish biscuit for Marmalade, and she'll come down from that counter. She does the reaching around here.";
  }
  if (f.metAlder) {
    return 'The winding key hangs on the high hook, and my knees will not climb a chair. Marmalade keeps batting at it like a toy.';
  }
  f.metAlder = true;
  return "Pip! The midnight boat leaves when the big clock strikes twelve — but the clock has stopped at 11:47. The winding key hangs on the high hook, and my knees won't climb a chair. Marmalade keeps batting at it.";
}

/** Narration and examination lines (Pip's own voice). */
export const LINES = {
  clockStopped: 'The big clock has stopped at 11:47. Its winding hole gapes like a missing tooth.',
  clockWound: 'The clock ticks again, steady as a heartbeat. Midnight, at last.',
  clockNoKey: 'The clock needs its winding key. Without it, midnight never comes.',
  hookHigh: 'The winding key dangles from the high hook, just past my reach. Marmalade is eyeing it like a toy.',
  hookEmpty: 'The hook is empty now. The key is where Marmalade left it — on the floor.',
  keyGot: 'Got it! The brass winding key, still warm from Marmalade’s paws.',
  keyTooHigh: 'Too high. My fingers brush the air an inch below the key.',
  tinOpen: 'Fish biscuits — Marmalade’s favourite. I take one for the road.',
  tinEmpty: 'The tin is empty now. One biscuit was all it took.',
  catAsleep: 'Marmalade, the workshop cat, guards the counter. She has one eye on the key and one on me.',
  catFed: 'Marmalade pounces on the biscuit — and bats the key clean off its hook! It clatters to the floor.',
  catEating: 'Marmalade crunches her biscuit, purring like a small engine.',
  teapot: 'The teapot is still warm. Alder’s tea — strong enough to strip paint.',
  mailbag: 'The mailbag waits by the counter, half full of other people’s news.',
  mailbagReady: 'The mailbag is ready. Alder is waiting for the letter.',
  windowRain: 'Rain freckles the glass. Somewhere out on the water, the mail boat waits for midnight.',
  windowBoat: 'Across the water, the mail boat’s lantern swings — she’s coming in!',
  watchStopped: 'My pocket watch stopped at 11:47 too. Useless — except as a reminder.',
  letterRefuse: 'Not yet — the boat won’t wait for a stopped clock. Wind it first.',
  biscuitToAlder: 'Alder waves it away. “For the cat, child. She does the reaching around here.”',
  keyWrong: 'The key only fits the big clock. It rattles uselessly anywhere else.',
  letterToCat: 'Marmalade sniffs the letter, unimpressed. She prefers fish.',
  watchToCat: 'Marmalade bats at the watch chain once, then loses interest.',
  strikeTwelve: 'Twelve! The midnight boat — hear her horn?',
  letterDelivered: 'Alder slips the letter into the mailbag and ties it shut. “She’ll make the boat, Pip. She always does.”',
};

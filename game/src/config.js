// config.js — fixed geometry, palette and hotspot layout for the workshop scene.
// One room, one canvas: 1280x720, floor at y=600, inventory strip below y=648.

export const VIEW = { w: 1280, h: 720 };
export const FLOOR_Y = 600;
export const WALK_MIN_X = 60;
export const WALK_MAX_X = 1220;
export const WALK_SPEED = 280; // px per second

export const DIALOGUE_BAR = { x: 40, y: 540, w: 1200, h: 96 };
export const INVENTORY_BAR = { x: 0, y: 644, w: 1280, h: 76 };
export const INVENTORY_SLOT = 62;

export const PALETTE = {
  wall: '#6b4a2f',
  wallDark: '#54371f',
  wallLight: '#7d5a3a',
  floor: '#4a3220',
  floorLight: '#5d4028',
  bench: '#3d2a18',
  brass: '#d9a441',
  brassDark: '#a67c2e',
  clockWood: '#2e1f14',
  clockFace: '#f3e6c8',
  duskSky: '#2c3a5e',
  duskSkyLow: '#7a5a7a',
  rain: '#9db4d6',
  lampGlow: '#ffd98a',
  dialogueBg: 'rgba(20, 14, 8, 0.92)',
  dialogueBorder: '#d9a441',
  text: '#f5ead2',
  textDim: '#cbb98f',
  pipCoat: '#2e6f6a',
  pipCap: '#b03a2e',
  alderApron: '#5b4636',
  catOrange: '#d9822b',
  catCream: '#f2d5a0',
};

// Hotspot rectangles in scene coordinates, with the floor x Pip walks to.
// The cat and the key move during play; hotspots.js recomputes those two.
export const HOTSPOTS = {
  window: { x: 48, y: 56, w: 220, h: 244, walkTo: 160, label: 'Rainy Window' },
  biscuitTin: { x: 322, y: 142, w: 86, h: 68, walkTo: 365, label: 'Biscuit Tin' },
  keyHook: { x: 418, y: 78, w: 74, h: 92, walkTo: 455, label: 'Winding Key' },
  teapot: { x: 112, y: 392, w: 104, h: 84, walkTo: 165, label: 'Teapot' },
  clock: { x: 572, y: 82, w: 136, h: 518, walkTo: 545, label: 'Grandfather Clock' },
  alder: { x: 732, y: 288, w: 104, h: 312, walkTo: 800, label: 'Mr. Alder' },
  cat: { x: 948, y: 398, w: 176, h: 102, walkTo: 1030, label: 'Marmalade' },
  mailbag: { x: 1142, y: 212, w: 92, h: 152, walkTo: 1180, label: 'Mailbag' },
};

// Where the key lands when Marmalade bats it off the hook, and where she eats.
export const FLOOR_KEY = { x: 452, y: 562, w: 56, h: 38, walkTo: 480, label: 'Winding Key' };
export const CAT_FLOOR = { x: 536, y: 540, w: 130, h: 60, walkTo: 600, label: 'Marmalade' };

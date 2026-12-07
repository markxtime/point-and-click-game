// art.js — every picture in the game is painted here with canvas paths.
// Warm workshop at dusk: plank walls, rain in the window, brass and lamplight.
// No image files: the whole scene is procedural, so the game stays offline.

import { FLOOR_Y, PALETTE } from './config.js';

// ---- small drawing helpers -------------------------------------------------

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function plankWall(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, PALETTE.wallLight);
  g.addColorStop(0.6, PALETTE.wall);
  g.addColorStop(1, PALETTE.wallDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 46; y < h; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  for (let x = 90; x < w; x += 170) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
}

function floorBoards(ctx, w, y, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, PALETTE.floorLight);
  g.addColorStop(1, PALETTE.floor);
  ctx.fillStyle = g;
  ctx.fillRect(0, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let yy = y + 22; yy < y + h; yy += 22) {
    ctx.beginPath();
    ctx.moveTo(0, yy);
    ctx.lineTo(w, yy);
    ctx.stroke();
  }
  // rug under the clock
  ctx.fillStyle = '#7a2e2e';
  ellipse(ctx, 640, y + 34, 220, 26);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ellipse(ctx, 640, y + 34, 196, 20);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(217,164,65,0.5)';
  ctx.lineWidth = 1;
  ellipse(ctx, 640, y + 34, 150, 14);
  ctx.stroke();
}

function windowWithRain(ctx, state, now) {
  const { x, y, w, h } = { x: 48, y: 56, w: 220, h: 244 };
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, PALETTE.duskSky);
  sky.addColorStop(1, PALETTE.duskSkyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // moon
  ctx.fillStyle = '#f2e6b8';
  ellipse(ctx, x + 168, y + 46, 24, 24);
  ctx.fill();
  ctx.fillStyle = PALETTE.duskSky;
  ellipse(ctx, x + 158, y + 40, 20, 20);
  ctx.fill();
  // rooftops and the harbour water
  ctx.fillStyle = '#1d2438';
  ctx.beginPath();
  ctx.moveTo(x, y + 190);
  ctx.lineTo(x + 70, y + 150);
  ctx.lineTo(x + 120, y + 190);
  ctx.lineTo(x + 170, y + 160);
  ctx.lineTo(x + w, y + 190);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#232c47';
  ctx.fillRect(x, y + 196, w, h - 196);
  // the mail boat's lantern, lit once the clock strikes twelve
  if (state.flags.clockWound) {
    const bx = x + 150;
    const by = y + 214;
    const glow = ctx.createRadialGradient(bx, by, 2, bx, by, 46);
    glow.addColorStop(0, 'rgba(255, 214, 120, 0.95)');
    glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = glow;
    ellipse(ctx, bx, by, 46, 46);
    ctx.fill();
    ctx.fillStyle = '#ffd678';
    ellipse(ctx, bx, by, 6, 8);
    ctx.fill();
    ctx.fillStyle = '#1d2438';
    ctx.fillRect(bx - 12, by + 6, 24, 8);
  } else {
    ctx.fillStyle = 'rgba(255, 214, 120, 0.25)';
    ellipse(ctx, x + 150, y + 214, 3, 4);
    ctx.fill();
  }
  // rain streaks, drifting with time
  ctx.strokeStyle = 'rgba(157, 180, 214, 0.55)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) {
    const rx = x + ((i * 53 + state.rainSeed * 17) % w);
    const ry = y + ((i * 37 + now * 0.09 + i * 11) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 12);
    ctx.stroke();
  }
  // frame and crossbars
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function shelfAndTin(ctx, state) {
  // shelf board with small clocks
  ctx.fillStyle = '#33241a';
  ctx.fillRect(300, 208, 244, 12);
  ctx.fillStyle = '#241a10';
  ctx.fillRect(308, 220, 8, 14);
  ctx.fillRect(528, 220, 8, 14);
  drawSmallClock(ctx, 470, 176, 34, 0.35);
  drawSmallClock(ctx, 516, 182, 26, 0.8);
  // biscuit tin, gone once opened (lid ajar afterwards)
  if (!state.flags.tinOpened) {
    ctx.fillStyle = '#3f6ea5';
    rr(ctx, 326, 150, 78, 58, 8);
    ctx.fill();
    ctx.fillStyle = '#2c4f78';
    rr(ctx, 326, 150, 78, 16, 8);
    ctx.fill();
    ctx.fillStyle = '#f5ead2';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('FISH', 365, 182);
    ctx.fillText('BISCUITS', 365, 198);
  } else {
    ctx.fillStyle = '#3f6ea5';
    rr(ctx, 326, 168, 78, 40, 8);
    ctx.fill();
    ctx.save();
    ctx.translate(400, 158);
    ctx.rotate(-0.5);
    ctx.fillStyle = '#2c4f78';
    rr(ctx, -34, -8, 68, 14, 6);
    ctx.fill();
    ctx.restore();
  }
  // the high hook and the winding key, while it still hangs there
  ctx.strokeStyle = '#1d130b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(455, 92, 12, Math.PI * 0.15, Math.PI * 1.15);
  ctx.stroke();
  if (!state.flags.catFed && !state.flags.keyTaken) {
    drawKey(ctx, 455, 118, 1);
  }
}

function drawSmallClock(ctx, cx, cy, r, phase) {
  ctx.fillStyle = '#2e1f14';
  ellipse(ctx, cx, cy, r + 4, r + 4);
  ctx.fill();
  ctx.fillStyle = PALETTE.clockFace;
  ellipse(ctx, cx, cy, r, r);
  ctx.fill();
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(phase) * r * 0.6, cy + Math.sin(phase) * r * 0.6);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - Math.sin(phase) * r * 0.85, cy - Math.cos(phase) * r * 0.85);
  ctx.stroke();
}

export function drawKey(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, -12, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(0, 20);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(10, 12);
  ctx.moveTo(0, 20);
  ctx.lineTo(10, 20);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -12, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(0, 20);
  ctx.moveTo(0, 12);
  ctx.lineTo(10, 12);
  ctx.moveTo(0, 20);
  ctx.lineTo(10, 20);
  ctx.stroke();
  ctx.restore();
}

function workbench(ctx, state) {
  ctx.fillStyle = PALETTE.bench;
  ctx.fillRect(56, 476, 488, 20);
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(70, 496, 16, 104);
  ctx.fillRect(514, 496, 16, 104);
  // gears and tools scattered on the bench
  ctx.strokeStyle = '#8a6a3f';
  ctx.lineWidth = 3;
  for (const [gx, gy, gr] of [[300, 462, 12], [340, 468, 9], [268, 470, 7]]) {
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(gx - gr, gy);
    ctx.lineTo(gx + gr, gy);
    ctx.moveTo(gx, gy - gr);
    ctx.lineTo(gx, gy + gr);
    ctx.stroke();
  }
  // teapot, steam curling
  ctx.fillStyle = '#7a4a6e';
  ellipse(ctx, 164, 436, 44, 34);
  ctx.fill();
  ctx.fillStyle = '#5d3753';
  ellipse(ctx, 164, 410, 22, 10);
  ctx.fill();
  ctx.fillStyle = '#8a5a7e';
  ellipse(ctx, 164, 400, 10, 8);
  ctx.fill();
  ctx.strokeStyle = '#7a4a6e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(206, 428);
  ctx.quadraticCurveTo(226, 420, 218, 402);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(245, 234, 210, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(160, 392);
  ctx.quadraticCurveTo(152, 372, 162, 356);
  ctx.stroke();
}

function grandfatherClock(ctx, state, now) {
  const x = 572;
  const y = 82;
  const w = 136;
  const h = 518;
  // case
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#241811');
  g.addColorStop(0.5, PALETTE.clockWood);
  g.addColorStop(1, '#1c120c');
  ctx.fillStyle = g;
  rr(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  rr(ctx, x + 6, y + 6, w - 12, h - 12, 8);
  ctx.stroke();
  // face
  ctx.fillStyle = PALETTE.clockFace;
  ellipse(ctx, x + w / 2, 178, 52, 52);
  ctx.fill();
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 3;
  ellipse(ctx, x + w / 2, 178, 52, 52);
  ctx.stroke();
  ctx.fillStyle = '#2e1f14';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(i), x + w / 2 + Math.cos(a) * 40, 182 + Math.sin(a) * 40);
  }
  // hands: stopped at 11:47 until wound, then midnight
  const wound = state.flags.clockWound;
  const hourA = wound ? -Math.PI / 2 : ((11 + 47 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = wound ? -Math.PI / 2 : (47 / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, 178);
  ctx.lineTo(x + w / 2 + Math.cos(hourA) * 26, 178 + Math.sin(hourA) * 26);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, 178);
  ctx.lineTo(x + w / 2 + Math.cos(minA) * 40, 178 + Math.sin(minA) * 40);
  ctx.stroke();
  ctx.fillStyle = '#2e1f14';
  ellipse(ctx, x + w / 2, 178, 4, 4);
  ctx.fill();
  // glass door, pendulum and weights
  ctx.fillStyle = 'rgba(20, 12, 6, 0.55)';
  rr(ctx, x + 18, y + 250, w - 36, 240, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217,164,65,0.6)';
  ctx.lineWidth = 1;
  rr(ctx, x + 18, y + 250, w - 36, 240, 6);
  ctx.stroke();
  const swing = wound ? Math.sin(now * 0.004) * 0.35 : 0;
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 256);
  ctx.lineTo(x + w / 2 + Math.sin(swing) * 60, y + 256 + Math.cos(swing) * 150);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ellipse(ctx, x + w / 2 + Math.sin(swing) * 60, y + 256 + Math.cos(swing) * 150, 16, 20);
  ctx.fill();
  // winding hole
  ctx.fillStyle = '#120b06';
  ellipse(ctx, x + w / 2, 520, 7, 7);
  ctx.fill();
  // chime glow while striking twelve
  if (state.chime > 0 && state.chime < 1) {
    const a = 0.5 * Math.sin(state.chime * Math.PI);
    ctx.fillStyle = `rgba(255, 217, 138, ${a})`;
    ellipse(ctx, x + w / 2, 178, 66, 66);
    ctx.fill();
    ctx.fillStyle = `rgba(245, 234, 210, ${0.9 * Math.sin(state.chime * Math.PI)})`;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('♪', x + w / 2 + 78, 150 - state.chime * 30);
    ctx.fillText('♪', x + w / 2 - 82, 170 - state.chime * 40);
  }
}

function counterAndCat(ctx, state, now) {
  // counter
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(880, 486, 360, 18);
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(896, 504, 16, 96);
  ctx.fillRect(1208, 504, 16, 96);
  // wall clock above the counter
  drawSmallClock(ctx, 1060, 130, 30, 0.6);
  // mailbag on its peg
  ctx.strokeStyle = '#1d130b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(1188, 226, 9, Math.PI * 0.15, Math.PI * 1.15);
  ctx.stroke();
  ctx.fillStyle = '#6e4a2a';
  rr(ctx, 1150, 236, 76, 108, 8);
  ctx.fill();
  ctx.fillStyle = '#54371f';
  rr(ctx, 1150, 236, 76, 26, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MAIL', 1188, 300);
  ctx.fillText('★', 1188, 322);
  drawCat(ctx, state, now);
}

function drawCat(ctx, state, now) {
  const fed = state.flags.catFed;
  const cx = fed ? 600 : 1036;
  const cy = fed ? 586 : 470;
  const tail = Math.sin(now * 0.003) * 6;
  ctx.save();
  ctx.translate(cx, cy);
  if (fed) {
    // crouched on the floor, head down over the biscuit
    ctx.fillStyle = PALETTE.catOrange;
    ellipse(ctx, 0, -8, 52, 20);
    ctx.fill();
    ellipse(ctx, 34, -16, 22, 16);
    ctx.fill();
    ctx.fillStyle = PALETTE.catCream;
    ellipse(ctx, 34, -8, 16, 10);
    ctx.fill();
    // ears
    ctx.fillStyle = PALETTE.catOrange;
    ctx.beginPath();
    ctx.moveTo(22, -28);
    ctx.lineTo(28, -40);
    ctx.lineTo(34, -28);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(40, -30);
    ctx.lineTo(46, -42);
    ctx.lineTo(50, -28);
    ctx.closePath();
    ctx.fill();
    // biscuit crumbs
    ctx.fillStyle = '#c98f4e';
    ellipse(ctx, 62, 2, 10, 4);
    ctx.fill();
    ellipse(ctx, 70, 5, 6, 3);
    ctx.fill();
  } else {
    // curled asleep on the counter, tail flicking
    ctx.strokeStyle = PALETTE.catOrange;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-58, 0);
    ctx.quadraticCurveTo(-84, -6 + tail, -70, -26 + tail);
    ctx.stroke();
    ctx.fillStyle = PALETTE.catOrange;
    ellipse(ctx, 0, 0, 62, 22);
    ctx.fill();
    ellipse(ctx, 48, -8, 26, 18);
    ctx.fill();
    ctx.fillStyle = PALETTE.catCream;
    ellipse(ctx, 0, 8, 44, 10);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(28, -22);
    ctx.lineTo(34, -36);
    ctx.lineTo(42, -22);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(52, -24);
    ctx.lineTo(58, -38);
    ctx.lineTo(64, -22);
    ctx.closePath();
    ctx.fill();
    // stripes
    ctx.strokeStyle = '#a85c14';
    ctx.lineWidth = 3;
    for (const sx of [-30, -12, 6]) {
      ctx.beginPath();
      ctx.moveTo(sx, -18);
      ctx.lineTo(sx, -2);
      ctx.stroke();
    }
    // closed eye
    ctx.strokeStyle = '#3a2410';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(54, -10, 5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawAlder(ctx, state, now) {
  const x = 784;
  const feet = FLOOR_Y;
  const bob = Math.sin(now * 0.002) * 1.5;
  ctx.save();
  ctx.translate(x, feet + bob);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ellipse(ctx, 0, 2, 44, 8);
  ctx.fill();
  // coat and apron
  ctx.fillStyle = '#4a3826';
  rr(ctx, -26, -168, 52, 118, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.alderApron;
  rr(ctx, -20, -140, 40, 92, 8);
  ctx.fill();
  // beard
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.moveTo(-16, -196);
  ctx.quadraticCurveTo(0, -150, 16, -196);
  ctx.quadraticCurveTo(8, -178, 0, -176);
  ctx.quadraticCurveTo(-8, -178, -16, -196);
  ctx.closePath();
  ctx.fill();
  // head
  ctx.fillStyle = '#e0b48f';
  ellipse(ctx, 0, -196, 20, 22);
  ctx.fill();
  // spectacles
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 2;
  ellipse(ctx, -8, -198, 7, 7);
  ctx.stroke();
  ellipse(ctx, 8, -198, 7, 7);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-1, -198);
  ctx.lineTo(1, -198);
  ctx.stroke();
  // white hair tufts and cap
  ctx.fillStyle = '#e8e2d4';
  ellipse(ctx, -18, -212, 8, 6);
  ctx.fill();
  ellipse(ctx, 18, -212, 8, 6);
  ctx.fill();
  // arms: one hand on the clock, one holding a rag
  ctx.strokeStyle = '#4a3826';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-22, -150);
  ctx.lineTo(-44, -120);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(22, -150);
  ctx.lineTo(44, -128);
  ctx.stroke();
  ctx.fillStyle = '#f5ead2';
  ellipse(ctx, -46, -118, 8, 6);
  ctx.fill();
  ellipse(ctx, 46, -126, 8, 6);
  ctx.fill();
  // legs and shoes
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(-18, -52, 14, 50);
  ctx.fillRect(4, -52, 14, 50);
  ctx.fillStyle = '#1c120c';
  ellipse(ctx, -11, 0, 12, 5);
  ctx.fill();
  ellipse(ctx, 11, 0, 12, 5);
  ctx.fill();
  ctx.restore();
}

// ---- the whole room ---------------------------------------------------------

export function drawBackground(ctx, state, now) {
  plankWall(ctx, 1280, 648);
  // hanging lamp over the bench
  const lampX = 300;
  const lampY = 40;
  ctx.strokeStyle = '#1d130b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lampX, 0);
  ctx.lineTo(lampX, lampY);
  ctx.stroke();
  const glow = ctx.createRadialGradient(lampX, lampY + 30, 4, lampX, lampY + 30, 260);
  glow.addColorStop(0, 'rgba(255, 217, 138, 0.30)');
  glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 648);
  ctx.fillStyle = '#2e1f14';
  ctx.beginPath();
  ctx.moveTo(lampX - 26, lampY + 34);
  ctx.lineTo(lampX + 26, lampY + 34);
  ctx.lineTo(lampX + 14, lampY + 8);
  ctx.lineTo(lampX - 14, lampY + 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.lampGlow;
  ellipse(ctx, lampX, lampY + 36, 16, 6);
  ctx.fill();

  windowWithRain(ctx, state, now);
  shelfAndTin(ctx, state);
  workbench(ctx, state);
  floorBoards(ctx, 1280, FLOOR_Y, 48);
  grandfatherClock(ctx, state, now);
  counterAndCat(ctx, state, now);

  // the key on the floor, sparkling, once Marmalade knocks it down
  if (state.flags.catFed && !state.flags.keyTaken) {
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.005);
    ctx.fillStyle = `rgba(255, 217, 138, ${0.25 + 0.3 * pulse})`;
    ellipse(ctx, 480, 582, 34, 12);
    ctx.fill();
    drawKey(ctx, 480, 578, 1);
  }
  // vignette
  const vg = ctx.createRadialGradient(640, 320, 300, 640, 320, 760);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 1280, 648);
}

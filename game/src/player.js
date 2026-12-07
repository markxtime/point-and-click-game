// player.js — Pip, the young courier: click-to-walk movement and drawing.
// Pip walks the floor line to the hotspot's walk-to point, then the action fires.

import { FLOOR_Y, PALETTE, WALK_MAX_X, WALK_MIN_X, WALK_SPEED } from './config.js';
import { ellipse, rr } from './art.js';

/** Start Pip walking toward x; returns true when already there. */
export function walkTo(state, x, now) {
  const target = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, x));
  state.pip.targetX = target;
  if (Math.abs(state.pip.x - target) < 4) {
    state.pip.walking = false;
    return true;
  }
  state.pip.walking = true;
  state.pip.facing = target > state.pip.x ? 1 : -1;
  return false;
}

/** Advance the walk by dt seconds; returns true the frame Pip arrives. */
export function updateWalk(state, dt) {
  if (!state.pip.walking) return false;
  const dx = state.pip.targetX - state.pip.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    state.pip.x = state.pip.targetX;
    state.pip.walking = false;
    state.pip.step = 0;
    return true;
  }
  state.pip.x += Math.sign(dx) * step;
  state.pip.step += dt * 10;
  return false;
}

export function drawPip(ctx, state, now) {
  const { x } = state.pip;
  const feet = FLOOR_Y;
  const bob = state.pip.walking ? Math.abs(Math.sin(state.pip.step)) * 3 : Math.sin(now * 0.002) * 1;
  const legSwing = state.pip.walking ? Math.sin(state.pip.step) * 10 : 0;
  const f = state.pip.facing;
  ctx.save();
  ctx.translate(x, feet - bob);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ellipse(ctx, 0, bob + 2, 30, 6);
  ctx.fill();
  // legs
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.lineTo(-6 + legSwing * f, 0);
  ctx.moveTo(0, -46);
  ctx.lineTo(6 - legSwing * f, 0);
  ctx.stroke();
  // satchel
  ctx.fillStyle = '#6e4a2a';
  rr(ctx, -f * 20 - 12, -96, 24, 18, 4);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-f * 20 - 3, -90, 6, 4);
  // coat
  ctx.fillStyle = PALETTE.pipCoat;
  rr(ctx, -16, -104, 32, 60, 10);
  ctx.fill();
  ctx.fillStyle = '#25605b';
  rr(ctx, -16, -104, 32, 12, 8);
  ctx.fill();
  // arms, swinging with the walk
  ctx.strokeStyle = PALETTE.pipCoat;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-14, -96);
  ctx.lineTo(-18 - legSwing * f * 0.5, -62);
  ctx.moveTo(14, -96);
  ctx.lineTo(18 + legSwing * f * 0.5, -62);
  ctx.stroke();
  // head
  ctx.fillStyle = '#e8b48f';
  ellipse(ctx, 0, -118, 14, 15);
  ctx.fill();
  // hair and red cap
  ctx.fillStyle = '#3a2410';
  ellipse(ctx, -2, -126, 12, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.pipCap;
  ctx.beginPath();
  ctx.arc(0, -124, 14, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-14, -126, 28, 4);
  ctx.fillStyle = PALETTE.pipCap;
  ellipse(ctx, f * 14, -124, 8, 3);
  ctx.fill();
  // face: one eye and a smile, turned toward facing
  ctx.fillStyle = '#2e1f14';
  ellipse(ctx, f * 5, -118, 1.8, 2.6);
  ctx.fill();
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(f * 4, -110, 4, 0.2, Math.PI - 0.6);
  ctx.stroke();
  ctx.restore();
}

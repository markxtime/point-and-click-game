// inventory.js — the strip at the bottom: what Pip carries, drawn as icons.
// Click an item to pick it up, click a hotspot to use it, click again to put it down.

import { INVENTORY_BAR, INVENTORY_SLOT, PALETTE } from './config.js';
import { rr } from './art.js';

const SLOT_W = 92;

/** Rect of inventory slot i (scene coordinates). */
export function slotRect(i) {
  const x = 24 + i * (SLOT_W + 10);
  return { x, y: INVENTORY_BAR.y + 7, w: SLOT_W, h: INVENTORY_SLOT };
}

/** The inventory item at scene point (x, y), or null. */
export function itemAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return state.inventory[i];
  }
  return null;
}

/** Draw one item's icon inside its slot. */
export function drawItemIcon(ctx, item, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  switch (item.id) {
    case 'letter': {
      ctx.fillStyle = '#f5ead2';
      rr(ctx, -18, -12, 36, 24, 2);
      ctx.fill();
      ctx.strokeStyle = '#8a6a3f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-18, -10);
      ctx.lineTo(0, 4);
      ctx.lineTo(18, -10);
      ctx.stroke();
      ctx.fillStyle = '#b03a2e';
      ctx.beginPath();
      ctx.arc(0, 4, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'watch': {
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = PALETTE.clockFace;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2e1f14';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -7);
      ctx.moveTo(0, 0);
      ctx.lineTo(6, 3);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(0, -17);
      ctx.stroke();
      break;
    }
    case 'biscuit': {
      ctx.fillStyle = '#c98f4e';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(22, -8);
      ctx.lineTo(22, 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#8a5a20';
      ctx.beginPath();
      ctx.arc(-6, -2, 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'key': {
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-6, -6, 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-2, -1);
      ctx.lineTo(12, 12);
      ctx.moveTo(6, 6);
      ctx.lineTo(11, 2);
      ctx.moveTo(10, 10);
      ctx.lineTo(15, 6);
      ctx.stroke();
      break;
    }
    default:
      break;
  }
  ctx.restore();
}

/** Draw the whole inventory strip, including the selected-item highlight. */
export function drawInventory(ctx, state) {
  const bar = INVENTORY_BAR;
  ctx.fillStyle = '#241a10';
  ctx.fillRect(bar.x, bar.y, bar.w, bar.h);
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(bar.x, bar.y, bar.w, 3);
  if (state.inventory.length === 0) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '13px Georgia, serif';
    ctx.fillText('(empty)', 24, bar.y + 34);
    return;
  }
  state.inventory.forEach((item, i) => {
    const r = slotRect(i);
    const selected = state.selected === item.id;
    ctx.fillStyle = selected ? '#4a3520' : '#33241a';
    rr(ctx, r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.brass : '#5d4028';
    ctx.lineWidth = selected ? 3 : 1.5;
    rr(ctx, r.x, r.y, r.w, r.h, 8);
    ctx.stroke();
    drawItemIcon(ctx, item, r.x + r.w / 2, r.y + 26);
    ctx.fillStyle = selected ? PALETTE.lampGlow : PALETTE.text;
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, r.x + r.w / 2, r.y + 54);
  });
  // hint line on the right
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selected
    ? 'Click something to use it — click the item again to put it down.'
    : 'Click an item to pick it up, then click where to use it.';
  ctx.fillText(hint, 1256, bar.y + 40);
}

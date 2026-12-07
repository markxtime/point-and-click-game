// render.js — one frame: the painted room, the people in it, the hover glow,
// the dialogue bar, the inventory strip, the cursor label, and the overlays.

import { DIALOGUE_BAR, INVENTORY_BAR, PALETTE, VIEW } from './config.js';
import { drawAlder, drawBackground, drawKey, ellipse, rr } from './art.js';
import { drawPip } from './player.js';
import { actionLabel, visibleHotspots } from './hotspots.js';
import { drawInventory } from './inventory.js';
import { cursorLabel } from './input.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawDialogueBar(ctx, state) {
  const line = state.dialogueLine;
  if (!line) return;
  const bar = DIALOGUE_BAR;
  ctx.fillStyle = PALETTE.dialogueBg;
  rr(ctx, bar.x, bar.y, bar.w, bar.h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueBorder;
  ctx.lineWidth = 2;
  rr(ctx, bar.x, bar.y, bar.w, bar.h, 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(line.speaker, bar.x + 22, bar.y + 26);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, line.text, bar.w - 44);
  lines.slice(0, 3).forEach((text, i) => {
    ctx.fillText(text, bar.x + 22, bar.y + 52 + i * 22);
  });
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('▼ click', bar.x + bar.w - 16, bar.y + bar.h - 10);
}

function drawHotspotGlow(ctx, state, now) {
  if (state.screen !== 'play') return;
  const pulse = 0.5 + 0.5 * Math.sin(now * 0.004);
  for (const h of visibleHotspots(state)) {
    // a soft shimmer dot, so usable things look usable even before hovering
    ctx.fillStyle = `rgba(255, 217, 138, ${0.25 + 0.35 * pulse})`;
    ellipse(ctx, h.x + h.w - 8, h.y + 8, 4, 4);
    ctx.fill();
  }
  const hovered = state.hovered;
  if (!hovered) return;
  const h = visibleHotspots(state).find((item) => item.id === hovered.id);
  if (!h) return;
  ctx.strokeStyle = `rgba(255, 217, 138, ${0.6 + 0.4 * pulse})`;
  ctx.lineWidth = 3;
  rr(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, 10);
  ctx.stroke();
  // name tag above the hotspot
  ctx.font = 'bold 14px Georgia, serif';
  const label = actionLabel(state, h);
  const tw = ctx.measureText(label).width;
  const tx = Math.max(8, Math.min(VIEW.w - tw - 28, h.x + h.w / 2 - tw / 2 - 10));
  const ty = Math.max(8, h.y - 30);
  ctx.fillStyle = 'rgba(20, 14, 8, 0.9)';
  rr(ctx, tx, ty, tw + 20, 22, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.textAlign = 'left';
  ctx.fillText(label, tx + 10, ty + 15);
}

function drawCursorLabel(ctx, state) {
  const label = cursorLabel(state);
  if (!label || !state.mouse.inside) return;
  const { x, y } = state.mouse;
  ctx.font = '13px Georgia, serif';
  const tw = ctx.measureText(label).width;
  const tx = Math.max(8, Math.min(VIEW.w - tw - 20, x + 16));
  const ty = Math.max(8, Math.min(VIEW.h - 30, y + 20));
  ctx.fillStyle = 'rgba(20, 14, 8, 0.88)';
  rr(ctx, tx, ty, tw + 16, 20, 5);
  ctx.fill();
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = 'left';
  ctx.fillText(label, tx + 8, ty + 14);
}

function drawMuteButton(ctx, state) {
  ctx.fillStyle = 'rgba(20, 14, 8, 0.7)';
  rr(ctx, 1236, 10, 34, 34, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  rr(ctx, 1236, 10, 34, 34, 8);
  ctx.stroke();
  ctx.fillStyle = PALETTE.text;
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.muted ? '✕' : '♪', 1253, 33);
}

function drawTitle(ctx, now) {
  ctx.fillStyle = 'rgba(12, 8, 4, 0.62)';
  ctx.fillRect(0, 0, VIEW.w, 648);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Twelve O’Clock Letter', 640, 240);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('A point-and-click tale in one small workshop', 640, 282);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = PALETTE.textDim;
  ctx.fillText('The midnight mail boat leaves when the big clock strikes twelve.', 640, 330);
  ctx.fillText('The clock has stopped. The key hangs too high. The cat is watching.', 640, 356);
  const pulse = 0.6 + 0.4 * Math.sin(now * 0.003);
  ctx.fillStyle = `rgba(245, 234, 210, ${pulse})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— Click to begin —', 640, 430);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Click a thing to walk to it · Click an item, then a thing, to use it · M mutes', 640, 470);
}

function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(12, 8, 4, 0.72)';
  ctx.fillRect(0, 0, VIEW.w, 648);
  ctx.fillStyle = PALETTE.lampGlow;
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The letter made the midnight boat.', 640, 250);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('Twelve chimes, one small key, and a cat who did the reaching.', 640, 296);
  const stats = state.winStats ?? { seconds: 0, clicks: 0 };
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '16px Georgia, serif';
  ctx.fillText(`Finished in ${stats.seconds}s · ${stats.clicks} clicks`, 640, 336);
  const pulse = 0.6 + 0.4 * Math.sin(performance.now() * 0.003);
  ctx.fillStyle = `rgba(245, 234, 210, ${pulse})`;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— Click to play again —', 640, 400);
}

export function render(ctx, game, now, dt) {
  const { state } = game;
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);
  drawBackground(ctx, state, now);

  // winding animation: the key turns in the clock's hole
  if (state.winding > 0 && state.winding < 1) {
    ctx.save();
    ctx.translate(640, 520);
    ctx.rotate(state.winding * Math.PI * 4);
    drawKey(ctx, 0, 0, 0.9);
    ctx.restore();
  }

  drawAlder(ctx, state, now);
  drawPip(ctx, state, now);
  drawMuteButton(ctx, state);
  drawDialogueBar(ctx, state);
  drawHotspotGlow(ctx, state, now);
  drawInventory(ctx, state);
  drawCursorLabel(ctx, state);

  if (state.screen === 'title') drawTitle(ctx, now);
  if (state.screen === 'won') drawWin(ctx, state);
}

// main.js — the bootstrap. One job: wire the pieces together, paint the HUD
// (objective, inventory strip, win panel), run the frame loop, and honour the
// ?shot= presets the maker uses for screenshots.

import { ITEMS, OBJECTIVE, LINES, SHOT_PRESETS } from './config.js';
import { freshState, createInventory, objectiveFor, applyShotPreset } from './state.js';
import { sceneSVG, updateScene } from './scene.js';
import { createDialog } from './dialog.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';

const ITEM_ICONS = {
  key: '<svg viewBox="0 0 48 48"><circle cx="15" cy="15" r="8" fill="none" stroke="#d8a93c" stroke-width="4"/><path d="M21 21 L38 38 M32 32 l6 -2 M36 36 l6 -2" stroke="#d8a93c" stroke-width="4" stroke-linecap="round"/></svg>',
  tinderbox: '<svg viewBox="0 0 48 48"><rect x="8" y="20" width="32" height="20" rx="3" fill="#7a4a28" stroke="#4a2a14" stroke-width="2"/><path d="M14 20 L22 8 L30 20" fill="#c8ccd4" stroke="#5a5a5a" stroke-width="2"/><circle cx="34" cy="12" r="4" fill="#ffb347"/></svg>',
  hook: '<svg viewBox="0 0 48 48"><path d="M24 6 v22 a10 10 0 0 0 20 0" fill="none" stroke="#c8ccd4" stroke-width="4" stroke-linecap="round"/><path d="M44 24 l-6 2 4 5" fill="none" stroke="#c8ccd4" stroke-width="3" stroke-linecap="round"/></svg>',
  oil: '<svg viewBox="0 0 48 48"><path d="M20 6 h8 v8 l6 8 v16 a6 6 0 0 1 -6 6 h-8 a6 6 0 0 1 -6 -6 V22 l6 -8 Z" fill="#e8b13c" stroke="#8a6a1a" stroke-width="2"/><path d="M18 26 h12" stroke="#8a6a1a" stroke-width="2"/></svg>',
  wick: '<svg viewBox="0 0 48 48"><path d="M12 34 q12 -22 24 0" fill="none" stroke="#e8e4da" stroke-width="4" stroke-linecap="round"/><path d="M36 12 l4 -4" stroke="#ffb347" stroke-width="3" stroke-linecap="round"/></svg>',
};

const state = freshState();
const inventory = createInventory();
const audio = createAudio();
const dialog = createDialog(() => { /* line queue finished */ });

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const shotMode = shot && SHOT_PRESETS.includes(shot);
if (shotMode) applyShotPreset(state, inventory, shot);

document.getElementById('scene-wrap').innerHTML = sceneSVG();
updateScene(state);

const objectiveEl = document.getElementById('objective');
const stepsEl = document.getElementById('steps');
const invEl = document.getElementById('slots');

function renderHUD() {
  objectiveEl.textContent = '✦ ' + OBJECTIVE[objectiveFor(state)];
  const mins = Math.max(0, Math.floor((Date.now() - state.startedAt) / 60000));
  const secs = Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000) % 60);
  stepsEl.textContent = `steps ${state.steps} · ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  invEl.innerHTML = inventory.list.map((id, i) => {
    const it = ITEMS[id];
    return `<button class="slot" data-item="${id}" title="${it.blurb}">
      <span class="slot-key">${i + 1}</span><span class="slot-icon">${ITEM_ICONS[id]}</span>
      <span class="slot-name">${it.name}</span></button>`;
  }).join('');
  invEl.querySelectorAll('.slot').forEach((el) => {
    el.addEventListener('click', () => input.selectItem(el.dataset.item));
    el.classList.toggle('selected', el.dataset.item === state.selectedItem);
  });
  document.getElementById('inventory').classList.toggle('armed', !!state.selectedItem);
}

function showWin() {
  const mins = Math.floor((Date.now() - state.startedAt) / 60000);
  const secs = Math.floor((Date.now() - state.startedAt) / 1000) % 60;
  document.getElementById('win-time').textContent =
    `The lantern burns in ${state.steps} steps and ${mins}m ${String(secs).padStart(2, '0')}s.`;
  document.getElementById('win-panel').classList.remove('hidden');
}

const input = createInput({
  state, inventory, dialog, audio,
  onAction: () => { renderHUD(); updateScene(state); },
  onWin: () => { renderHUD(); updateScene(state); showWin(); },
});

renderHUD();
updateScene(state);

if (shotMode) {
  if (shot === 'hook') dialog.say([LINES.poolFirst], { instant: true });
  else if (shot === 'oil') dialog.say([LINES.bramThanks], { instant: true });
  else if (shot === 'lit') dialog.say([LINES.lanternLit], { instant: true });
  else dialog.say(LINES.intro, { instant: true });
} else {
  dialog.say(LINES.intro);
}

document.getElementById('mute-btn').addEventListener('click', (e) => {
  const m = audio.toggleMute();
  e.currentTarget.textContent = m ? '🔇 muted' : '🔊 sound';
});
document.getElementById('again-btn').addEventListener('click', () => location.search = '');
document.getElementById('win-again').addEventListener('click', () => location.search = '');

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  input.tick(dt);
  updateScene(state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

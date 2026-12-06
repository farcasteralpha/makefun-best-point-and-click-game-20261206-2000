// input.js — mouse, keyboard and the walking. One job: turn the player's clicks
// and keys into "Mira walks to a hotspot, then does the thing" — the action always
// answers at once, and the cursor always says what will answer back.

import { HOTSPOTS, useItemOn, interact, applyEffect } from './world.js';
import { WALK_SPEED } from './config.js';
import { setWalking } from './scene.js';

export function createInput(deps) {
  const { state, inventory, dialog, audio, onAction, onWin } = deps;
  let pending = null; // { hotspotId } waiting for Mira to arrive
  let focusIndex = -1;

  const scene = document.getElementById('scene-wrap');
  const tooltip = document.getElementById('tooltip');

  function hotspotAt(clientX, clientY) {
    const el = document.elementFromPoint(clientX, clientY);
    const g = el ? el.closest('[data-hotspot]') : null;
    return g ? g.getAttribute('data-hotspot') : null;
  }

  function hotspotById(id) { return HOTSPOTS.find((h) => h.id === id); }

  /** Mira walks to x, then runs fn. Walking never leaves the player waiting: the
   *  action is queued the moment the click lands, and runs on arrival. */
  function walkTo(x, fn) {
    state.miraTargetX = Math.max(60, Math.min(1220, x));
    state.facing = state.miraTargetX >= state.miraX ? 1 : -1;
    pending = fn ? { run: fn } : null;
    state.walking = true;
    setWalking(true);
  }

  function arrive() {
    state.walking = false;
    setWalking(false);
    if (pending) { const p = pending; pending = null; p.run(); }
  }

  function doHotspot(id) {
    const h = hotspotById(id);
    if (!h) return;
    state.steps += 1;
    state.focusedHotspot = id;
    markFocus();
    walkTo(h.x, () => {
      const item = state.selectedItem;
      const result = item ? useItemOn(item, id, state) : interact(id, state);
      state.selectedItem = null;
      renderSelection();
      const first = result.lines[0];
      const isBad = first && /doesn’t belong|dies|just a sigh|nothing to light|Locked|cold as a fish|Only shells/i.test(first.text) && result.effects.length === 0;
      if (result.effects.length > 0) {
        if (result.effects.includes('lightLantern')) audio.lit();
        else if (result.effects.includes('findHook')) audio.pickup();
        else audio.talk();
      } else if (isBad) audio.denied();
      else audio.talk();
      for (const e of result.effects) applyEffect(e, state, inventory);
      if (result.lines.length) dialog.say(result.lines);
      onAction();
      if (state.won) onWin();
    });
  }

  function markFocus() {
    document.querySelectorAll('.hotspot').forEach((el) => {
      el.classList.toggle('focused', el.getAttribute('data-hotspot') === state.focusedHotspot);
    });
  }

  function renderSelection() {
    document.querySelectorAll('.slot').forEach((el) => {
      el.classList.toggle('selected', el.dataset.item === state.selectedItem);
    });
    const bar = document.getElementById('inventory');
    bar.classList.toggle('armed', !!state.selectedItem);
  }

  function cycleFocus(dir) {
    focusIndex = (focusIndex + dir + HOTSPOTS.length) % HOTSPOTS.length;
    const h = HOTSPOTS[focusIndex];
    state.focusedHotspot = h.id;
    markFocus();
    tooltip.textContent = `${h.verb} — press Enter`;
    const el = document.querySelector(`[data-hotspot="${h.id}"] .tag`);
    if (el) { const r = el.getBoundingClientRect(); tooltip.style.left = `${r.left + r.width / 2}px`; tooltip.style.top = `${r.top - 8}px`; }
    tooltip.classList.remove('hidden');
  }

  scene.addEventListener('mousemove', (e) => {
    const id = hotspotAt(e.clientX, e.clientY);
    if (id) {
      const h = hotspotById(id);
      tooltip.textContent = state.selectedItem
        ? `Use ${state.selectedItem} on ${h.label}`
        : h.verb;
      tooltip.style.left = `${e.clientX + 14}px`;
      tooltip.style.top = `${e.clientY + 10}px`;
      tooltip.classList.remove('hidden');
      scene.style.cursor = 'pointer';
    } else {
      tooltip.classList.add('hidden');
      scene.style.cursor = state.selectedItem ? 'crosshair' : 'default';
    }
  });
  scene.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
  scene.addEventListener('click', (e) => {
    if (dialog.visible()) { dialog.advance(); return; }
    const id = hotspotAt(e.clientX, e.clientY);
    if (id) { audio.click(); doHotspot(id); return; }
    // Clicking open ground: Mira strolls there, nothing more.
    const svg = document.getElementById('scene');
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    walkTo(p.x, null);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.selectedItem) { state.selectedItem = null; renderSelection(); }
      else if (dialog.visible()) dialog.advance();
      return;
    }
    if (e.key === 'Tab') { e.preventDefault(); cycleFocus(e.shiftKey ? -1 : 1); return; }
    if (e.key === 'Enter' || e.key === ' ') {
      if (dialog.visible()) { e.preventDefault(); dialog.advance(); return; }
      if (state.focusedHotspot) { e.preventDefault(); doHotspot(state.focusedHotspot); }
      return;
    }
    if (e.key >= '1' && e.key <= '9') {
      const item = inventory.list[Number(e.key) - 1];
      if (item) {
        state.selectedItem = state.selectedItem === item ? null : item;
        audio.click();
        renderSelection();
      }
    }
    if (e.key.toLowerCase() === 'm') { const m = audio.toggleMute(); document.getElementById('mute-btn').textContent = m ? '🔇 muted' : '🔊 sound'; }
  });

  // Inventory clicks are wired by main.js through this handle.
  function selectItem(id) {
    state.selectedItem = state.selectedItem === id ? null : id;
    audio.click();
    renderSelection();
  }

  /** Called every animation frame: moves Mira toward her target. */
  function tick(dt) {
    if (!state.walking) return;
    const dx = state.miraTargetX - state.miraX;
    const step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) { state.miraX = state.miraTargetX; arrive(); }
    else state.miraX += Math.sign(dx) * step;
  }

  return { tick, selectItem, renderSelection, doHotspot, walkTo };
}

// state.js — the whole game state in one small object, and the only way to change it.
// One job: own the facts (flags, inventory, Mira's position) so logic files never
// keep a second copy of the truth.

import { ITEMS } from './config.js';

export function freshState() {
  return {
    // puzzle flags
    hasHook: false,
    gaveHook: false,
    hasOil: false,
    doorOpen: false,
    hasWick: false,
    lanternOiled: false,
    lanternWicked: false,
    lanternLit: false,
    won: false,
    // Mira
    miraX: 300,
    miraTargetX: 300,
    walking: false,
    facing: 1,
    // interaction
    selectedItem: null, // item id or null
    focusedHotspot: null, // hotspot id or null
    steps: 0,
    startedAt: Date.now(),
  };
}

export function startingInventory() {
  return [ITEMS.key.id, ITEMS.tinderbox.id];
}

/** The inventory lives here, as an ordered list of item ids. */
export function createInventory() {
  const list = startingInventory();
  return {
    list,
    has(id) { return list.includes(id); },
    add(id) { if (!list.includes(id)) list.push(id); },
    remove(id) { const i = list.indexOf(id); if (i >= 0) list.splice(i, 1); },
  };
}

export function objectiveFor(state) {
  if (state.won) return 'done';
  if (state.lanternOiled && state.lanternWicked) return 'ready';
  if (state.hasOil && state.hasWick) return 'ready';
  if (state.gaveHook && !state.hasWick) return 'wick';
  if (state.hasHook) return 'oil';
  if (state.doorOpen) return 'hook';
  return 'start';
}

/** A preset used only for screenshots (?shot=hook|oil|lit): sets a legal mid-game state. */
export function applyShotPreset(state, inventory, preset) {
  if (preset === 'hook') {
    state.hasHook = true;
    inventory.add('hook');
    state.miraX = 880; state.miraTargetX = 880;
  } else if (preset === 'oil') {
    state.hasHook = true; state.gaveHook = true; state.hasOil = true;
    inventory.add('oil');
    state.miraX = 640; state.miraTargetX = 640;
  } else if (preset === 'lit') {
    state.gaveHook = true; state.hasOil = true; state.doorOpen = true; state.hasWick = true;
    state.lanternOiled = true; state.lanternWicked = true; state.lanternLit = true; state.won = true;
    inventory.add('oil'); inventory.add('wick');
    state.miraX = 520; state.miraTargetX = 520;
  }
  return state;
}

// world.js — the harbour's hotspots and the puzzle rules.
// One job: decide what happens when Mira reaches a hotspot, with or without an item.
// The story, not brute-force combining, solves the puzzle: the hook belongs to Bram,
// the oil and the wick belong to the lantern, and Bram remembers what you did.

import { LINES } from './config.js';

export const HOTSPOTS = [
  { id: 'lantern', label: 'Tide-Lantern', verb: 'Look at the lantern', x: 520, y: 300, r: 74 },
  { id: 'bram', label: 'Old Bram', verb: 'Talk to Bram', x: 660, y: 380, r: 66 },
  { id: 'pool', label: 'Tide Pool', verb: 'Search the tide pool', x: 905, y: 430, r: 62 },
  { id: 'door', label: 'Lighthouse Door', verb: 'Try the lighthouse door', x: 205, y: 385, r: 70 },
];

/**
 * Use an inventory item on a hotspot. Returns { lines, effects } where effects
 * names the state changes the caller should apply (the world never mutates state).
 */
export function useItemOn(itemId, hotspotId, state) {
  const L = LINES;
  if (hotspotId === 'door' && itemId === 'key') {
    if (state.doorOpen) return { lines: [L.doorOpen], effects: [] };
    return { lines: [L.doorOpened], effects: ['openDoor'] };
  }
  if (hotspotId === 'bram' && itemId === 'hook') {
    if (state.gaveHook) return { lines: [L.bramAfter], effects: [] };
    return { lines: [L.bramThanks], effects: ['giveHook'] };
  }
  if (hotspotId === 'lantern' && itemId === 'oil') {
    if (state.lanternOiled) return { lines: [L.lanternOilOnly], effects: [] };
    return { lines: [{ who: 'Mira', text: 'Oil poured, slow and gold. Now she needs a wick.' }], effects: ['oilLantern'] };
  }
  if (hotspotId === 'lantern' && itemId === 'wick') {
    if (state.lanternWicked) return { lines: [L.lanternWickOnly], effects: [] };
    return { lines: [{ who: 'Mira', text: 'Wick seated in the bowl. Now she needs oil.' }], effects: ['wickLantern'] };
  }
  if (hotspotId === 'lantern' && itemId === 'tinderbox') {
    if (state.lanternLit) return { lines: [L.lanternLit], effects: [] };
    if (!state.lanternOiled && !state.lanternWicked) return { lines: [L.sparkTooSoon], effects: [] };
    if (!state.lanternWicked) return { lines: [L.sparkNoWick], effects: [] };
    if (!state.lanternOiled) return { lines: [L.sparkNoOil], effects: [] };
    return { lines: [L.lanternLit, L.win], effects: ['lightLantern'] };
  }
  if (hotspotId === 'lantern' && itemId === 'key') return { lines: [L.wrongKey], effects: [] };
  if (hotspotId === 'lantern' && itemId === 'hook') return { lines: [L.wrongHook], effects: [] };
  if (hotspotId === 'pool' && itemId === 'oil') return { lines: [L.wrongOil], effects: [] };
  if (hotspotId === 'pool' && itemId === 'wick') return { lines: [L.wrongWick], effects: [] };
  return { lines: [{ who: 'Mira', text: 'That doesn’t belong here. The harbour will tell me what does.' }], effects: [] };
}

/** Click a hotspot with empty hands. Returns { lines, effects } like useItemOn. */
export function interact(hotspotId, state) {
  const L = LINES;
  if (hotspotId === 'lantern') {
    if (state.lanternLit) return { lines: [L.lanternLit], effects: [] };
    if (state.lanternOiled && state.lanternWicked) return { lines: [L.lanternReady], effects: [] };
    if (state.lanternWicked) return { lines: [L.lanternWickOnly], effects: [] };
    if (state.lanternOiled) return { lines: [L.lanternOilOnly], effects: [] };
    return { lines: [L.lanternDark], effects: [] };
  }
  if (hotspotId === 'pool') {
    if (state.hasHook) return { lines: [L.poolEmpty], effects: [] };
    return { lines: [L.poolFirst], effects: ['findHook'] };
  }
  if (hotspotId === 'door') {
    if (state.doorOpen) return { lines: [L.doorOpen], effects: [] };
    return { lines: [L.doorLocked], effects: [] };
  }
  if (hotspotId === 'bram') {
    if (state.lanternLit) return { lines: [L.bramLit], effects: [] };
    if (state.gaveHook) return { lines: [L.bramAfter], effects: [] };
    if (state.hasHook) return { lines: [{ who: 'Bram', text: 'That’s her — my lucky hook! Hand it over and the oil’s yours.' }], effects: [] };
    return { lines: [L.bramAsk], effects: [] };
  }
  return { lines: [], effects: [] };
}

/** Apply an effect name to the state and inventory. Returns a note for the log. */
export function applyEffect(effect, state, inventory) {
  switch (effect) {
    case 'openDoor': state.doorOpen = true; state.hasWick = true; inventory.add('wick'); return 'door opened, wick taken';
    case 'giveHook': state.gaveHook = true; state.hasOil = true; inventory.remove('hook'); inventory.add('oil'); return 'hook given, oil received';
    case 'oilLantern': state.lanternOiled = true; inventory.remove('oil'); return 'lantern oiled';
    case 'wickLantern': state.lanternWicked = true; inventory.remove('wick'); return 'lantern wicked';
    case 'lightLantern': state.lanternLit = true; state.won = true; return 'lantern lit — the Wren comes home';
    case 'findHook': state.hasHook = true; inventory.add('hook'); return 'lucky hook found';
    default: return effect;
  }
}

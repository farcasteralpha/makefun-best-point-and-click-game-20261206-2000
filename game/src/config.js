// config.js — the fixed numbers and all the words of Mira & the Tide-Lantern.
// One job: hold the game's constants and text so the other files stay logic-only.

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const SCENE_H = 556;
export const GROUND_Y = 486;

export const WALK_SPEED = 260; // pixels per second
export const TYPE_MS = 18; // milliseconds per typed character

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', blurb: 'Heavy, salt-green at the edges. Opens the lighthouse door.' },
  tinderbox: { id: 'tinderbox', name: 'Tinderbox', blurb: 'Flint, steel and dry char-cloth. One good spark.' },
  hook: { id: 'hook', name: 'Lucky Hook', blurb: "Bram's lucky hook, still bright under the salt." },
  oil: { id: 'oil', name: 'Oil Flask', blurb: 'Whale-oil, thick and clear. Burns slow and gold.' },
  wick: { id: 'wick', name: 'Dry Wick', blurb: 'A fresh cotton wick from the keeper’s stores.' },
};

export const LINES = {
  intro: [
    { who: 'Bram', text: 'Fog’s coming in, lass. The Wren sails tonight — and our tide-lantern’s cold as a fish.' },
    { who: 'Mira', text: 'Then I’ll light her. Key, tinderbox… and whatever else this harbour owes me.' },
  ],
  lanternDark: { who: 'Mira', text: 'The tide-lantern. No wick, no oil, no flame — just a cold glass and a long night.' },
  lanternWickOnly: { who: 'Mira', text: 'The wick is in. She still needs oil before any spark will take.' },
  lanternOilOnly: { who: 'Mira', text: 'Oil’s in the bowl. She still needs a dry wick to drink it.' },
  lanternReady: { who: 'Mira', text: 'Wick and oil, both in. One spark and she’ll burn gold.' },
  lanternLit: { who: 'Mira', text: 'She’s lit! Burn steady, little lantern — the Wren will see us now.' },
  poolFirst: { who: 'Mira', text: 'Something glints in the tide pool… Bram’s lucky hook! Still shiny after all that salt.' },
  poolEmpty: { who: 'Mira', text: 'Only shells and salt water now. The pool has given up its secret.' },
  doorLocked: { who: 'Mira', text: 'Locked. The keeper’s door — my brass key should fit, if the salt hasn’t eaten it.' },
  doorOpen: { who: 'Mira', text: 'Inside: dry wicks, coiled rope, and the smell of old lamp-oil. I’ll take one wick.' },
  doorOpened: { who: 'Mira', text: 'The door swings open on the keeper’s stores. One dry wick, coming with me.' },
  bramAsk: { who: 'Bram', text: 'My lucky hook went overboard at the tide pool. Find it, and my oil flask is yours, lass.' },
  bramThanks: { who: 'Bram', text: 'My hook! You’ve the eyes of a gull, Mira. Oil, as promised — mind the wind when you strike.' },
  bramAfter: { who: 'Bram', text: 'Oil’s yours, the lantern’s yours. I’ll keep the fog off your back. Go on, light her.' },
  bramLit: { who: 'Bram', text: 'There she burns! I told the harbour this girl would keep the light. Ha!' },
  wrongKey: { who: 'Mira', text: 'The lantern takes oil and a wick, not a key.' },
  wrongHook: { who: 'Mira', text: 'The hook belongs back with Bram, not in the lantern.' },
  wrongOil: { who: 'Mira', text: 'Oil on cold stone? It would only make a mess. The lantern drinks it.' },
  wrongWick: { who: 'Mira', text: 'A wick needs a lamp to live in, not a tide pool.' },
  sparkTooSoon: { who: 'Mira', text: 'A spark with no wick and no oil is just a sigh. She needs both first.' },
  sparkNoWick: { who: 'Mira', text: 'The spark dies — there’s oil but no wick to catch it.' },
  sparkNoOil: { who: 'Mira', text: 'The spark dies — a dry wick with nothing to drink.' },
  win: { who: 'Mira', text: 'The Wren finds her way home. Gullrest keeps its light — and so do I.' },
};

export const OBJECTIVE = {
  start: 'Light the tide-lantern before the fog-ship Wren sails in.',
  hook: 'Bram lost his lucky hook in the tide pool. Find it.',
  oil: 'Trade the hook for Bram’s oil flask.',
  wick: 'The lantern needs a dry wick from the lighthouse stores.',
  ready: 'Wick and oil are in. Strike the tinderbox on the lantern.',
  done: 'The lantern burns. The Wren is coming home.',
};

export const SHOT_PRESETS = ['start', 'hook', 'oil', 'lit'];

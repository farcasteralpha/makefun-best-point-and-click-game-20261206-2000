// dialog.js — the dialogue bar. One job: show one line at a time, typed out,
// and hand the next line over when the player clicks or presses a key.

import { TYPE_MS } from './config.js';

export function createDialog(onDone) {
  const box = document.getElementById('dialog');
  const who = document.getElementById('dialog-who');
  const text = document.getElementById('dialog-text');
  const hint = document.getElementById('dialog-hint');
  let queue = [];
  let timer = null;
  let current = null;
  let instant = false;

  function showNext() {
    stopTyping();
    current = queue.shift() || null;
    if (!current) {
      box.classList.add('hidden');
      if (onDone) onDone();
      return;
    }
    box.classList.remove('hidden');
    who.textContent = current.who;
    if (instant) {
      text.textContent = current.text;
      hint.textContent = 'click to continue ▸';
      return;
    }
    text.textContent = '';
    hint.textContent = '…';
    let i = 0;
    timer = window.setInterval(() => {
      i += 1;
      text.textContent = current.text.slice(0, i);
      if (i >= current.text.length) {
        stopTyping();
        hint.textContent = 'click to continue ▸';
      }
    }, TYPE_MS);
  }

  function stopTyping() {
    if (timer !== null) { window.clearInterval(timer); timer = null; }
  }

  /** Queue lines; instant=true renders them whole (used for screenshot presets). */
  function say(lines, opts = {}) {
    instant = !!opts.instant;
    queue = [...lines];
    showNext();
  }

  /** Advance: finish typing first, then move to the next line. */
  function advance() {
    if (box.classList.contains('hidden')) return false;
    if (timer !== null) {
      stopTyping();
      if (current) text.textContent = current.text;
      hint.textContent = 'click to continue ▸';
      return true;
    }
    showNext();
    return true;
  }

  function visible() { return !box.classList.contains('hidden'); }

  box.addEventListener('click', advance);
  return { say, advance, visible };
}

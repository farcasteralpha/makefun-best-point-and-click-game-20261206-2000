// scene.js — paints the harbour. One job: build the SVG picture of Gullrest at dusk
// and keep its living parts (Mira, the lantern flame, the fog-ship, the door) in step
// with the game state. All art is drawn here in code — no borrowed images.

import { GROUND_Y } from './config.js';
import { HOTSPOTS } from './world.js';

/** The whole painted scene as one SVG string. Hotspot rings ride on top. */
export function sceneSVG() {
  const rings = HOTSPOTS.map((h) => `
    <g class="hotspot" data-hotspot="${h.id}" transform="translate(${h.x},${h.y})">
      <circle class="ring" r="${h.r}">
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="16s" repeatCount="indefinite" />
      </circle>
      <circle class="ring ring2" r="${h.r}">
        <animate attributeName="r" values="${Math.round(h.r * 0.74)};${Math.round(h.r * 1.06)};${Math.round(h.r * 0.74)}" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.12;0.9" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle class="dot" r="7" />
      <g class="tag" transform="translate(0,${-h.r - 16})">
        <rect x="-72" y="-15" width="144" height="26" rx="13" />
        <text y="4">${h.label}</text>
      </g>
    </g>`).join('');

  return `
<svg id="scene" viewBox="0 0 1280 556" preserveAspectRatio="xMidYMid slice" role="img"
     aria-label="Painted harbour at dusk: a lighthouse, a tide-lantern, a fisherman and a girl in a red cloak">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2e3a67"/><stop offset=".45" stop-color="#7a5a8a"/>
      <stop offset=".72" stop-color="#d98a5f"/><stop offset="1" stop-color="#f2b879"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e08a52"/><stop offset=".35" stop-color="#5d6f8e"/>
      <stop offset="1" stop-color="#2c3a58"/>
    </linearGradient>
    <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8a6a4d"/><stop offset="1" stop-color="#5d4632"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#ff9d5c" stop-opacity=".45"/>
      <stop offset="1" stop-color="#ff9d5c" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lampGlow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/>
      <stop offset=".5" stop-color="#ffb347" stop-opacity=".5"/>
      <stop offset="1" stop-color="#ffb347" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f3e6cf"/><stop offset=".55" stop-color="#e8d3ac"/>
      <stop offset="1" stop-color="#b89a6c"/>
    </linearGradient>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .06 0"/>
      <feComposite operator="over" in2="SourceGraphic"/></filter>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>

  <g filter="url(#grain)">
    <rect width="1280" height="340" fill="url(#sky)"/>
    <circle cx="880" cy="215" r="150" fill="url(#sunGlow)"/>
    <circle cx="880" cy="215" r="46" fill="#ffe3a1"/>
    <g fill="#f6c98f" opacity=".55" filter="url(#soft)">
      <ellipse cx="300" cy="120" rx="150" ry="16"/><ellipse cx="340" cy="140" rx="110" ry="12"/>
      <ellipse cx="1050" cy="90" rx="170" ry="14"/><ellipse cx="620" cy="70" rx="120" ry="10"/>
    </g>
    <path d="M0 250 Q 220 205 430 245 T 900 235 T 1280 250 V340 H0 Z" fill="#4a3a63" opacity=".8"/>
    <g id="ship" opacity="0">
      <path d="M1010 268 l14 -52 l10 52 Z" fill="#3a2f52"/>
      <path d="M1024 216 l52 52 h-52 Z" fill="#f3e6cf" opacity=".92"/>
      <path d="M1002 268 h96 l-10 14 h-76 Z" fill="#2c2340"/>
      <path d="M1006 282 q46 12 88 0 l-6 10 h-76 Z" fill="#241c38"/>
    </g>
    <rect y="300" width="1280" height="130" fill="url(#sea)"/>
    <g stroke="#f2b879" stroke-width="3" opacity=".5" fill="none">
      <path d="M120 330 q40 -8 80 0 t80 0 t80 0"/><path d="M700 350 q40 -8 80 0 t80 0 t80 0"/>
      <path d="M420 385 q40 -8 80 0 t80 0"/><path d="M980 320 q40 -8 80 0 t80 0"/>
    </g>
    <g stroke="#ffd98a" stroke-width="2" opacity=".35" fill="none">
      <path d="M820 305 q60 -6 120 0 t120 0"/><path d="M240 360 q50 -6 100 0 t100 0"/>
    </g>

    <!-- lighthouse -->
    <g>
      <path d="M150 430 L172 210 L238 210 L260 430 Z" fill="url(#tower)"/>
      <path d="M160 360 h90 l4 -26 h-98 Z M166 300 h78 l4 -26 h-86 Z" fill="#a34a3a" opacity=".85"/>
      <rect x="158" y="186" width="94" height="26" rx="4" fill="#3a2f52"/>
      <rect x="168" y="160" width="74" height="28" rx="6" fill="#ffd98a" opacity=".9"/>
      <path d="M160 162 h90 l-8 -18 h-74 Z" fill="#2c2340"/>
      <circle cx="205" cy="174" r="7" fill="#fff3c4"/>
      <g id="door-panel">
        <path d="M188 430 v-62 a17 17 0 0 1 34 0 v62 Z" fill="#5d3a28"/>
        <circle cx="216" cy="402" r="3" fill="#ffd98a"/>
      </g>
      <path d="M138 430 h134 l6 14 H132 Z" fill="#6b4c36"/>
    </g>

    <!-- pier -->
    <g>
      <path d="M560 470 L1280 440 L1280 486 L560 500 Z" fill="#6b4c36"/>
      <g stroke="#4a3222" stroke-width="2" opacity=".7">
        <path d="M620 468 v26 M700 465 v28 M790 462 v28 M880 459 v28 M980 456 v28 M1080 453 v28 M1180 450 v28"/>
      </g>
      <g fill="#4a3222"><rect x="600" y="470" width="10" height="26"/><rect x="760" y="464" width="10" height="28"/>
      <rect x="940" y="458" width="10" height="28"/><rect x="1120" y="452" width="10" height="28"/></g>
    </g>

    <!-- tide pool -->
    <g>
      <ellipse cx="905" cy="440" rx="86" ry="20" fill="#3d5a7a"/>
      <ellipse id="pool-glint" cx="905" cy="438" rx="60" ry="12" fill="#9fc4e8" opacity=".55"/>
      <circle id="hook-glint" cx="928" cy="436" r="5" fill="#ffe9a3"/>
      <path d="M880 448 q12 -6 24 0 t24 0" stroke="#cfe4f7" stroke-width="2" fill="none" opacity=".6"/>
    </g>

    <!-- crates + Bram the fisherman -->
    <g>
      <g fill="#7a5a38" stroke="#5d4028" stroke-width="2">
        <rect x="600" y="418" width="66" height="44" rx="3"/><rect x="612" y="392" width="44" height="28" rx="3"/>
      </g>
      <path d="M600 432 h66 M612 406 h44" stroke="#5d4028" stroke-width="2"/>
      <g id="bram">
        <path d="M648 462 v-58 q0 -14 14 -14 t14 14 v58 Z" fill="#3f5a52"/>
        <circle cx="669" cy="382" r="15" fill="#e8b98d"/>
        <path d="M654 384 q15 20 30 0 q-4 16 -15 16 q-11 0 -15 -16" fill="#e8e4da"/>
        <path d="M652 372 a17 17 0 0 1 34 0 l2 4 h-38 Z" fill="#7a6a3a"/>
        <path d="M676 396 q10 4 16 12" stroke="#2c4a44" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M640 470 q-8 -26 4 -40" stroke="#8a6a4d" stroke-width="7" fill="none" stroke-linecap="round"/>
      </g>
    </g>

    <!-- the tide-lantern post -->
    <g>
      <rect x="512" y="330" width="14" height="120" rx="5" fill="#3a2f2a"/>
      <path d="M498 340 h42 l-6 -16 h-30 Z" fill="#2c2340"/>
      <rect x="502" y="288" width="34" height="46" rx="6" fill="#2c3a58" stroke="#1d2a44" stroke-width="2"/>
      <rect id="lantern-glass" x="508" y="294" width="22" height="34" rx="4" fill="#5a6a8a"/>
      <circle id="lantern-glow" cx="519" cy="311" r="10" fill="#ffe9a3" opacity="0"/>
      <circle id="lantern-halo" cx="519" cy="311" r="70" fill="url(#lampGlow)" opacity="0"/>
      <path d="M500 288 h38 l-4 -10 h-30 Z" fill="#2c2340"/>
    </g>

    <!-- foreground shore -->
    <path d="M0 ${GROUND_Y} Q 320 462 640 482 T 1280 470 V556 H0 Z" fill="url(#sand)"/>
    <g fill="#4a6b3a" opacity=".9">
      <path d="M60 500 q10 -26 22 0 q10 -20 20 0 q-20 8 -42 0 Z"/>
      <path d="M1180 492 q10 -26 22 0 q10 -20 20 0 q-20 8 -42 0 Z"/>
      <path d="M420 512 q8 -20 18 0 q8 -16 16 0 q-16 6 -34 0 Z"/>
    </g>
    <g fill="#6b6f7a" opacity=".85">
      <ellipse cx="120" cy="520" rx="34" ry="12"/><ellipse cx="1150" cy="528" rx="42" ry="13"/>
      <ellipse cx="760" cy="534" rx="26" ry="9"/>
    </g>
    <g stroke="#2c2340" stroke-width="2" fill="none" opacity=".8">
      <path d="M180 120 q10 -10 20 0 q10 -10 20 0"/><path d="M1040 150 q10 -10 20 0 q10 -10 20 0"/>
      <path d="M420 100 q8 -8 16 0 q8 -8 16 0"/>
    </g>

    <!-- Mira, the player character -->
    <g id="mira" transform="translate(300,${GROUND_Y})">
      <g id="mira-bob">
        <path d="M-16 0 L-12 -52 Q-12 -62 0 -62 Q12 -62 12 -52 L16 0 Q0 6 -16 0 Z" fill="#b03a2e"/>
        <path d="M-12 -52 L-16 -30 L-4 -34 L0 -52 Z" fill="#8e2b21"/>
        <circle cx="0" cy="-72" r="11" fill="#e8b98d"/>
        <path d="M-11 -74 a11 11 0 0 1 22 0 l-2 -8 a11 8 0 0 0 -18 0 Z" fill="#3a2a1e"/>
        <circle cx="0" cy="-84" r="4" fill="#3a2a1e"/>
        <path d="M-8 -62 q8 8 16 0 l-3 8 q-5 4 -10 0 Z" fill="#f2c230"/>
        <path d="M-14 -58 q-8 6 -4 14" stroke="#f2c230" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M-8 -6 L-8 0 M8 -6 L8 0" stroke="#3a2a1e" stroke-width="6" stroke-linecap="round"/>
        <path d="M-14 -44 q-10 8 -6 18" stroke="#b03a2e" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M14 -44 q10 8 6 18" stroke="#b03a2e" stroke-width="6" fill="none" stroke-linecap="round"/>
      </g>
      <ellipse cx="0" cy="2" rx="20" ry="4" fill="#000" opacity=".25"/>
    </g>

    ${rings}
  </g>
</svg>`;
}

/** Keep the living parts of the scene in step with the state. */
export function updateScene(state) {
  const $ = (id) => document.getElementById(id);
  const glass = $('lantern-glass');
  if (glass) glass.setAttribute('fill', state.lanternLit ? '#ffe9a3' : state.lanternOiled ? '#7a5a2e' : '#5a6a8a');
  const glow = $('lantern-glow'); if (glow) glow.setAttribute('opacity', state.lanternLit ? '1' : '0');
  const halo = $('lantern-halo'); if (halo) halo.setAttribute('opacity', state.lanternLit ? '0.9' : '0');
  const ship = $('ship'); if (ship) ship.setAttribute('opacity', state.won ? '1' : '0');
  const hook = $('hook-glint'); if (hook) hook.setAttribute('opacity', state.hasHook ? '0' : '1');
  const door = $('door-panel'); if (door) door.setAttribute('opacity', state.doorOpen ? '0.25' : '1');
  const mira = $('mira');
  if (mira) mira.setAttribute('transform', `translate(${Math.round(state.miraX)},${GROUND_Y}) scale(${state.facing},1)`);
}

/** A short walk bob while Mira moves; still when she stands. */
export function setWalking(walking) {
  const bob = document.getElementById('mira-bob');
  if (bob) bob.style.animation = walking ? 'mira-bob .38s ease-in-out infinite alternate' : 'none';
}

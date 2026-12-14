/*
 * Animated artwork for the card, drawn in the style of Ambient Icons
 * (https://github.com/briis/Ambient-Icons): semi-realistic gradients on a
 * 128-unit grid, a soft ground shadow, brass accents, enamel badges and
 * CSS-only animation driven by classes on the <svg>. Original artwork.
 *
 * Every function returns an <svg> string. "ID" inside the markup is replaced
 * with a unique prefix per rendered svg, so gradients never collide.
 * The animations live in ART_STYLES (added to the card's shadow DOM).
 */

let SEQ = 0;
const svg = (cls, body, viewBox = '0 0 128 128', id) => {
  const pre = `zc${++SEQ}`;
  return `<svg class="zc-art ${cls}"${id ? ` id="${id}"` : ''} viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body.replace(/ID-/g, `${pre}-`)}</svg>`;
};

/* Shared gradients (subset of Ambient Icons' energy set). */
const DEFS = `<radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-mt" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#b3bbc5"/></linearGradient>
<linearGradient id="ID-mtv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d3d9e0"/></linearGradient>
<linearGradient id="ID-br" x1="0" x2="1"><stop offset="0" stop-color="#a77b3e"/><stop offset=".45" stop-color="#f3d79b"/><stop offset="1" stop-color="#8f6630"/></linearGradient>
<linearGradient id="ID-dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4350"/><stop offset="1" stop-color="#232930"/></linearGradient>
<linearGradient id="ID-au" x1="0" x2="1"><stop offset="0" stop-color="#c9932f"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#b47f22"/></linearGradient>
<radialGradient id="ID-gl"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></radialGradient>`;
const shadow = (rx, cy = 121) => `<ellipse cx="64" cy="${cy}" rx="${rx}" ry="3.6" fill="url(#ID-sh)"/>`;
const FONT = 'font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="700"';

/* Enamel badge: metal ring around a coloured disc, like Ambient Icons' badges. */
const badge = (cx, cy, r, inner, cls = '') => `<g class="zc-badge ${cls}">
<circle cx="${cx}" cy="${cy + 2}" r="${r}" fill="#8f98a3"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="${r * 0.79}" style="fill:var(--ac)"/>
<path d="M${cx - r * 0.58} ${cy - r * 0.37}a${r * 0.68} ${r * 0.68} 0 0 1 ${r * 0.84}-${r * 0.32}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="${r * 0.1}" stroke-linecap="round"/>
${inner}</g>`;

/* ---- The charger (replaces the flat illustration) ---- */

// Cable from the charger's bottom: out of the frame towards the car, or looped up into the holster.
const CABLE_OUT  = 'M58 122C58 142 76 148 100 146S120 140 126 140';
const CABLE_HOME = 'M58 122C58 152 106 154 106 122V98';

export const chargerArt = () => svg('zc-ch illustration', `<defs>${DEFS}
<linearGradient id="ID-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46505e"/><stop offset=".55" stop-color="#262c34"/><stop offset="1" stop-color="#1b2026"/></linearGradient>
<radialGradient id="ID-led" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" style="stop-color:var(--ac)"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity=".9"/></radialGradient>
</defs>
${shadow(44, 153)}
<ellipse class="ch-halo" cx="58" cy="54" rx="58" ry="54" fill="url(#ID-gl)"/>
<!-- cable -->
<g class="ch-cable">
  <path class="ch-c-out" d="${CABLE_OUT}" fill="none" stroke="#2a313a" stroke-width="8" stroke-linecap="round"/>
  <path class="ch-c-out" d="${CABLE_OUT}" fill="none" stroke="#7d8792" stroke-width="2" stroke-linecap="round" transform="translate(-1 -1.5)" opacity=".7"/>
  <path class="ch-c-out ch-q" d="${CABLE_OUT}" fill="none" stroke="#fff6cf" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0 13"/>
  <path class="ch-c-home" d="${CABLE_HOME}" fill="none" stroke="#2a313a" stroke-width="8" stroke-linecap="round"/>
  <path class="ch-c-home" d="${CABLE_HOME}" fill="none" stroke="#7d8792" stroke-width="2" stroke-linecap="round" transform="translate(-1 -1.5)" opacity=".7"/>
</g>
<!-- body: side thickness, metal shell, dark glass front -->
<rect x="29" y="13" width="64" height="112" rx="18" fill="#7d8792"/>
<rect x="26" y="10" width="64" height="112" rx="18" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<rect x="33" y="19" width="50" height="70" rx="11" fill="url(#ID-glass)" stroke="#1b2026" stroke-width="1"/>
<path d="M37 30q2-6 9-7" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>
<!-- LED ring with brass bezel -->
<circle cx="58" cy="50" r="19" fill="none" stroke="url(#ID-br)" stroke-width="2"/>
<circle class="ch-ring" cx="58" cy="50" r="14" fill="none" style="stroke:var(--ac)" stroke-width="4.5"/>
<circle class="ch-dot" cx="58" cy="50" r="5.5" fill="url(#ID-led)"/>
<!-- status bar, brass screws, highlight -->
<rect x="45" y="97" width="26" height="5" rx="2.5" fill="#c9cfd6"/>
<rect class="ch-bar" x="45" y="97" width="26" height="5" rx="2.5" style="fill:var(--ac)"/>
<circle cx="58" cy="113" r="2.6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".6"/>
<path d="M30.5 28v76" stroke="#fff" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round"/>
<!-- holster + parked connector -->
<rect x="100" y="62" width="17" height="30" rx="6" fill="#7d8792"/>
<rect x="98" y="60" width="17" height="30" rx="6" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width=".8"/>
<g class="ch-plug"><rect x="101" y="86" width="11" height="14" rx="3" fill="#2a313a"/><rect x="102.5" y="80" width="8" height="8" rx="2" fill="#3a4350"/></g>
<!-- state badges -->
${badge(88, 108, 15, '<path d="M90.5 97l-8 12.5h5.5l-3 9.5 9.5-13.5h-5.8z" fill="#fff"/>', 'ch-b-chg')}
${badge(88, 108, 15, '<circle cx="88" cy="108" r="8" fill="none" stroke="#fff" stroke-width="2.4"/><g class="ch-hand"><path d="M88 108v-5.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g><path d="M88 108h4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>', 'ch-b-sch')}
${badge(88, 108, 15, '<path class="ch-tick" d="M81.5 108.5l4.5 4.5 9-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>', 'ch-b-fin')}`,
'0 0 128 160', 'illustration');

/* ---- Car with a state-of-charge gauge (same artwork as Ambient Icons' ev-battery) ---- */

export const carArt = id => svg('zc-car', `<defs>
<radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--paint-hi,#f4f6f9)"/><stop offset=".55" style="stop-color:var(--paint,#d4dae1)"/><stop offset="1" style="stop-color:var(--paint-lo,#9aa5b1)"/></linearGradient>
<clipPath id="ID-lc"><circle cx="104" cy="98" r="18"/></clipPath>
<linearGradient id="ID-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6b7c"/><stop offset="1" stop-color="#2a3440"/></linearGradient>
<radialGradient id="ID-tyre" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#3a4350"/><stop offset="1" stop-color="#1b2026"/></radialGradient>
<radialGradient id="ID-rim" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f4f6f9"/><stop offset="1" stop-color="#8f98a3"/></radialGradient>
<linearGradient id="ID-cell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
<linearGradient id="ID-sweep" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="ID-glow"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></radialGradient>
<clipPath id="ID-cl"><rect x="25" y="11" width="72" height="22" rx="4"/></clipPath>
</defs>
<ellipse cx="64" cy="117" rx="54" ry="3.6" fill="url(#ID-sh)"/>
<g transform="translate(5 9) scale(.92)">
<g class="ev-cable"><path d="M17 74c-6 4-8 14-6 24s-2 16-8 18" fill="none" stroke="#2a313a" stroke-width="3.2" stroke-linecap="round"/><rect x="14" y="70" width="7" height="7" rx="1.6" fill="#3a4350"/></g>
<path d="M10 96V78c0-6 2-9 8-11l16-4 14-13c4-3.5 7-5 13-5h27c6 0 9 1.5 13 5l12 12c8 1 13 3 15 7l1 8v19c0 2-1.5 3-3.5 3H13c-2 0-3-1.5-3-3z" fill="url(#ID-body)" stroke="#7d8792" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M38 63l12-11c3-2.6 5.4-3.6 10-3.6h11v14.6z" fill="url(#ID-glass)"/>
<path d="M75 48.4h13c4 0 6.4 1 9 3.6l10 11H75z" fill="url(#ID-glass)"/>
<path d="M44 58l9-7.5" stroke="#fff" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>
<path d="M14 80h104" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
<path d="M73 66v26M36 66h76" stroke="#8f98a3" stroke-width="1.1" stroke-linecap="round"/>
<rect x="56" y="71" width="9" height="2.4" rx="1.2" fill="#8f98a3"/><rect x="96" y="71" width="9" height="2.4" rx="1.2" fill="#8f98a3"/>
<path d="M112 72h7.5l-.6 5H111z" fill="#ffe7a8" stroke="#b9a06a" stroke-width=".6"/>
<path d="M10 75h5v6h-5z" fill="#d83a2e"/>
<circle class="ev-port" cx="21" cy="73.5" r="2.6" fill="#8f98a3"/>
<g><circle cx="34" cy="98" r="14" fill="url(#ID-tyre)"/><circle cx="34" cy="98" r="7.5" fill="url(#ID-rim)" stroke="#6b7480" stroke-width=".8"/><circle cx="34" cy="98" r="2.2" fill="#56606d"/></g>
<g><circle cx="98" cy="98" r="14" fill="url(#ID-tyre)"/><circle cx="98" cy="98" r="7.5" fill="url(#ID-rim)" stroke="#6b7480" stroke-width=".8"/><circle cx="98" cy="98" r="2.2" fill="#56606d"/></g>
</g>
<ellipse class="ev-glow" cx="61" cy="22" rx="50" ry="20" fill="url(#ID-glow)"/>
<rect x="21" y="7" width="80" height="30" rx="7.5" fill="#2a313a" stroke="#56606d" stroke-width="1.6"/>
<rect x="102.5" y="15" width="6" height="14" rx="2.5" fill="#56606d"/>
<g clip-path="url(#ID-cl)"><g class="ev-fill"><rect x="25" y="11" width="72" height="22" style="fill:var(--ac)"/><rect x="25" y="11" width="72" height="22" fill="url(#ID-cell)"/></g>
<rect class="ev-sweep" x="5" y="11" width="24" height="22" fill="url(#ID-sweep)"/></g>
<path d="M39.4 11v22M53.8 11v22M68.2 11v22M82.6 11v22" stroke="#2a313a" stroke-width="2"/>
<path class="ev-bolt" d="M64.5 5l-11.5 17h8l-4 14 13.5-18.5h-8.3z" fill="#fff" stroke="#2a313a" stroke-width="1.2" stroke-linejoin="round"/>
<g class="ev-emblem"><circle cx="104" cy="101" r="23" fill="#8f98a3"/><circle cx="104" cy="98" r="23" fill="url(#ID-rim)" stroke="#aab2bc" stroke-width="1"/>
<circle cx="104" cy="98" r="19" fill="#fff"/><image class="ev-logo" x="86.5" y="80.5" width="35" height="35" preserveAspectRatio="xMidYMid meet" clip-path="url(#ID-lc)"/>
<path d="M89 89a17 17 0 0 1 20-8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>`,
undefined, id);

/** Classes for carArt from a state of charge (0–100 or NaN) and whether the car charges. */
export const carClasses = (pct, charging) => {
  if (!Number.isFinite(pct)) return 'ev-na';
  const p = Math.max(0, Math.min(100, pct));
  return `lv${Math.round(p / 5)} ${p <= 20 ? 'ev-low' : p <= 50 ? 'ev-mid' : 'ev-ok'}${charging ? ' ev-chg' : ''}`;
};

/* ---- Stats: price tag, power meter, current cable, kWh meter ---- */

export const priceArt = () => svg('zc-price', `<defs>${DEFS}
<linearGradient id="ID-tag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1f3f6"/><stop offset="1" stop-color="#d5dae0"/></linearGradient>
<linearGradient id="ID-tagside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset="1" stop-color="#a3abb5"/></linearGradient>
</defs>
${shadow(36)}
<ellipse class="pt-glow" cx="66" cy="72" rx="44" ry="40" fill="url(#ID-gl)"/>
<path d="M30 14q-8 6-4 16t20 18" fill="none" stroke="#9aa3ad" stroke-width="2" stroke-linecap="round"/>
<g transform="rotate(-10 64 68)">
  <path d="M46 31H96a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V53Z" fill="url(#ID-tagside)" transform="translate(0 3)"/>
  <path d="M46 31H96a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V53Z" fill="url(#ID-tag)" stroke="#c3cad2" stroke-width="1"/>
  <circle cx="44" cy="50" r="6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/><circle cx="44" cy="50" r="2.8" fill="#9aa3ad"/>
  <path d="M34 108h62" stroke="#dde2e8" stroke-width="2" stroke-linecap="round"/>
  <path d="M56 38h34" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  <g class="pt-coin"><ellipse cx="68" cy="84" rx="20" ry="6" fill="#9b6d1c"/><rect x="48" y="74" width="40" height="10" fill="url(#ID-au)"/><ellipse cx="68" cy="74" rx="20" ry="6" fill="#ffe08a" stroke="#c9932f" stroke-width="1"/>
  <ellipse cx="68" cy="66" rx="20" ry="6" fill="#9b6d1c" transform="translate(0 -2)"/><rect x="48" y="54" width="40" height="10" fill="url(#ID-au)"/><ellipse cx="68" cy="54" rx="20" ry="6" fill="#ffe08a" stroke="#c9932f" stroke-width="1"/>
  <path d="M60 53h10" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g>
</g>`);

const pol = (r, a) => [64 + r * Math.sin(a * Math.PI / 180), 64 - r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
const arc = (r, a0, a1, c) => `<path d="M${pol(r, a0)}A${r} ${r} 0 0 1 ${pol(r, a1)}" fill="none" stroke="${c}" stroke-width="5"/>`;
const TICKS = Array.from({ length: 13 }, (_, i) => -120 + i * 20)
  .map((a, i) => `<path d="M${pol(37, a)}L${pol(i % 3 ? 33 : 30, a)}" stroke="#4b5560" stroke-width="${i % 3 ? 1.2 : 2}" stroke-linecap="round"/>`).join('');

export const powerArt = () => svg('zc-power', `<defs>${DEFS}</defs>
${shadow(38)}
<circle class="g-halo" cx="64" cy="64" r="58" fill="url(#ID-gl)"/>
<path d="M44 104h40l6 14H38z" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width=".8"/>
<circle cx="64" cy="66.5" r="48" fill="#7d8792"/>
<circle cx="64" cy="64" r="48" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<circle cx="64" cy="64" r="41" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
${arc(37, -120, -40, '#5fae6e')}${arc(37, -40, 40, '#f2c14e')}${arc(37, 40, 120, '#e0533f')}${TICKS}
<path d="M66 40l-9 13h6l-3 9 10-13h-6z" fill="#f2a516"/>
<text x="64" y="92" text-anchor="middle" ${FONT} font-size="15" fill="#3a4350">kW</text>
<g class="g-n"><g class="g-j"><path d="M64 26l3 38h-6z" fill="#d83a2e"/><path d="M64 26l1 38h-2z" fill="#ff8a7a"/></g></g>
<circle cx="64" cy="64" r="6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/>
<path d="M30 44a40 40 0 0 1 26-21" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>`);

const CABLE = 'M14 92C30 92 34 40 58 40S82 86 100 70 108 34 116 30';
export const currentArt = () => svg('zc-current', `<defs>${DEFS}</defs>
${shadow(46)}
<path d="${CABLE}" fill="none" stroke="#1d2228" stroke-width="20" stroke-linecap="round" transform="translate(0 3)" opacity=".35"/>
<path d="${CABLE}" fill="none" stroke="url(#ID-dk)" stroke-width="20" stroke-linecap="round"/>
<path d="${CABLE}" fill="none" stroke="#c8743a" stroke-width="8" stroke-linecap="round"/>
<path d="${CABLE}" fill="none" stroke="#f6c08a" stroke-width="3" stroke-linecap="round" transform="translate(-1 -1.5)"/>
<path class="cb-q" d="${CABLE}" fill="none" stroke="#fff6cf" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 16"/>
<path d="M22 82c6-8 10-26 22-36" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
${badge(98, 99, 19, `<text x="98" y="104.4" text-anchor="middle" ${FONT} font-size="15" fill="#fff">A</text>`)}`);

export const energyArt = () => svg('zc-energy', `<defs>${DEFS}</defs>
${shadow(38)}
<rect x="31" y="14" width="72" height="104" rx="10" fill="#7d8792"/>
<rect x="28" y="12" width="72" height="104" rx="10" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<rect x="36" y="22" width="56" height="62" rx="6" fill="#e9eef3" stroke="#c3cad2" stroke-width="1"/>
<rect x="42" y="30" width="44" height="14" rx="2" fill="url(#ID-dk)"/>
${[0, 0, 1, 2, 4].map((d, i) => `<text class="${i === 4 ? 'en-d' : ''}" x="${46.5 + i * 8.6}" y="41" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-weight="700" font-size="10" fill="${i === 4 ? '#ff9e7a' : '#e9edf1'}">${d}</text>`).join('')}
<text x="64" y="55" text-anchor="middle" ${FONT} font-size="9" fill="#5b6470">kWh</text>
<rect x="40" y="62" width="48" height="10" rx="5" fill="#cfd6de"/>
<g><rect x="42" y="64" width="44" height="6" rx="3" fill="url(#ID-mt)"/><rect class="en-m" x="46" y="64" width="6" height="6" fill="#d83a2e"/></g>
<rect x="44" y="92" width="40" height="14" rx="3" fill="#c9cfd6"/><circle cx="54" cy="99" r="2.4" fill="#8f98a3"/><circle cx="74" cy="99" r="2.4" fill="#8f98a3"/>
<path d="M32 20v88" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>`);

/** Needle step 0–8 for a power in W (log scale, like Ambient Icons' power gauge; 10 kW = full). */
export const powerStep = w => {
  if (!Number.isFinite(w) || Math.abs(w) < 5) return 'g0';
  return 'g' + Math.max(0, Math.min(8, Math.round(Math.log10(Math.abs(w)) / 4 * 8))) + ' act';
};
/** Flow level for a current in A. */
export const currentLevel = a => (!Number.isFinite(a) || a < 0.05 ? 'p0' : a < 1 ? 'p1' : a < 10 ? 'p2' : 'p3');

/* ---- Controls: clock (schedule), start, stop, cancel ---- */

const clockBody = (extra = '') => `<defs>${DEFS}
<radialGradient id="ID-case" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#7d8896"/><stop offset=".5" stop-color="#4b5562"/><stop offset="1" stop-color="#262c34"/></radialGradient>
<radialGradient id="ID-face" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#f3f5f8"/><stop offset="1" stop-color="#d9dee5"/></radialGradient>
</defs>
${shadow(36)}
<circle class="ck-halo" cx="60" cy="62" r="58" fill="url(#ID-gl)"/>
<rect x="56" y="10" width="8" height="12" rx="3" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/>
<circle cx="60" cy="64" r="48" fill="url(#ID-case)" stroke="#20262d" stroke-width="1"/>
<circle cx="60" cy="64" r="43" fill="none" stroke="url(#ID-br)" stroke-width="2.4"/>
<circle cx="60" cy="64" r="39" fill="url(#ID-face)" stroke="#9aa3ad" stroke-width="1"/>
<g stroke="#5a6470" stroke-linecap="round"><path d="M60 30v6M60 92v6M26 64h6M88 64h6" stroke-width="3"/></g>
<path d="M60 64L46 54" stroke="#2b3138" stroke-width="4" stroke-linecap="round"/>
<g class="ck-min"><path d="M60 64V34" stroke="#2b3138" stroke-width="3" stroke-linecap="round"/></g>
<circle cx="60" cy="64" r="4.4" fill="#2b3138"/><circle cx="60" cy="64" r="1.8" style="fill:var(--ac)"/>
<path d="M36 46q7-11 20-14" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>
${extra}`;

/** Schedule toggle / Schedule start: a clock; .active makes it glow and the minute hand sweep. */
export const clockArt = () => svg('zc-clock', clockBody(
  badge(98, 99, 19, '<path d="M90 99l7 0M94 92l7 7-7 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>', 'ck-go')));

/** Cancel schedule: the clock with a red cross badge. */
export const cancelArt = () => svg('zc-cancel', clockBody(
  badge(98, 99, 19, '<path class="ck-x" d="M91.5 92.5l13 13M104.5 92.5l-13 13" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>')));

/** Start now: a big green enamel button with a bolt. */
export const startArt = () => svg('zc-start', `<defs>${DEFS}</defs>
${shadow(40)}
<circle class="bt-halo" cx="64" cy="62" r="60" fill="url(#ID-gl)"/>
${badge(64, 62, 50, `<g class="bt-sym"><path d="M71 30L49 66h14l-6 30 24-38H67l6-28z" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width="1" stroke-linejoin="round"/>
<path d="M68 36L56 58" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>`)}`);

/** Stop charging: a big red enamel push button with a stop square. */
export const stopArt = () => svg('zc-stop', `<defs>${DEFS}</defs>
${shadow(40)}
<circle class="bt-halo" cx="64" cy="62" r="60" fill="url(#ID-gl)"/>
${badge(64, 62, 50, '<g class="bt-sym"><rect x="46" y="44" width="36" height="36" rx="6" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width="1"/></g>')}`);

/* ---- Animations ---- */

export const ART_STYLES = `
  .zc-art { display: block; overflow: visible; --ac: #f2a516; }

  /* charger */
  .zc-ch { --ac: var(--zc-color, #8a8f98); }
  .zc-ch .ch-halo { opacity: 0; transition: opacity .6s ease; }
  .zc-ch .ch-ring, .zc-ch .ch-dot, .zc-ch .ch-bar { transition: opacity .6s ease, stroke .6s ease, fill .6s ease; }
  .zc-ch .ch-bar { opacity: .85; }
  .zc-ch .ch-c-out, .zc-ch .ch-plug, .zc-ch .ch-badge, .zc-ch .zc-badge { transition: opacity .5s ease; }
  .zc-ch .ch-c-home, .zc-ch .ch-plug { opacity: 0; }
  .zc-ch .zc-badge { opacity: 0; }
  .zc-ch .ch-q { opacity: 0; }
  .zc-ch .zc-badge { transform-box: fill-box; transform-origin: 50% 50%; }
  .zc-ch .ch-hand { transform-box: view-box; transform-origin: 88px 108px; }

  .zc-ch.state-disconnected { opacity: .72; }
  .zc-ch.state-disconnected .ch-c-out { opacity: 0; }
  .zc-ch.state-disconnected .ch-c-home,
  .zc-ch.state-disconnected .ch-plug { opacity: 1; }
  .zc-ch.state-disconnected .ch-ring { opacity: .35; }
  .zc-ch.state-disconnected .ch-dot  { opacity: .25; }
  .zc-ch.state-disconnected .ch-bar  { opacity: 0; }

  .zc-ch.state-charging .ch-halo  { animation: zc-halo 1.6s ease-in-out infinite; }
  .zc-ch.state-charging .ch-ring  { animation: zc-ring 1.6s ease-in-out infinite; }
  .zc-ch.state-charging .ch-q     { opacity: 1; animation: zc-run 1s linear infinite; filter: drop-shadow(0 0 2px #ffb13b); }
  .zc-ch.state-charging .ch-b-chg { opacity: 1; animation: zc-zap 3s ease-in-out infinite; }

  .zc-ch.state-scheduled .ch-halo  { opacity: .35; animation: zc-breathe 2.6s ease-in-out infinite; }
  .zc-ch.state-scheduled .ch-ring  { animation: zc-breathe 2.6s ease-in-out infinite; }
  .zc-ch.state-scheduled .ch-b-sch { opacity: 1; }
  .zc-ch.state-scheduled .ch-hand  { animation: zc-spin 4s linear infinite; }

  .zc-ch.state-ready .ch-halo { opacity: .3; animation: zc-breathe 3.4s ease-in-out infinite; }
  .zc-ch.state-ready .ch-ring { animation: zc-breathe 3.4s ease-in-out infinite; }

  .zc-ch.state-finished .ch-halo  { opacity: .35; }
  .zc-ch.state-finished .ch-b-fin { opacity: 1; animation: zc-pop .6s ease-out both; }

  /* car */
  .zc-car { --ac: #8f98a3; }
  .zc-car.ev-low { --ac: #e0242c; } .zc-car.ev-mid { --ac: #f2a516; } .zc-car.ev-ok { --ac: #3fb860; }
  .zc-car .ev-fill { transform-box: view-box; transform-origin: 25px 22px; transform: scaleX(0); transition: transform .8s ease; }
  ${Array.from({ length: 21 }, (_, i) => `.zc-car.lv${i} .ev-fill { transform: scaleX(${Math.max(i, 1) / 20}); }`).join('\n  ')}
  .zc-car.ev-na .ev-fill { transform: scaleX(0); }
  .zc-car:not(.logo) .ev-emblem { display: none; }
  .zc-car .ev-bolt, .zc-car .ev-cable, .zc-car .ev-glow, .zc-car .ev-sweep { opacity: 0; transition: opacity .4s ease; }
  .zc-car.ev-chg .ev-bolt  { opacity: 1; animation: zc-blink 1.6s ease-in-out infinite; }
  .zc-car.ev-chg .ev-cable { opacity: 1; }
  .zc-car.ev-chg .ev-port  { fill: var(--ac); }
  .zc-car.ev-chg .ev-glow  { animation: zc-halo 1.6s ease-in-out infinite; }
  .zc-car.ev-chg .ev-sweep { opacity: 1; animation: zc-sweep 1.8s linear infinite; }
  .zc-car.ev-low:not(.ev-chg) .ev-fill { animation: zc-warn 1.4s ease-in-out infinite; }

  /* stats */
  .zc-price { --ac: #f2a516; }
  .zc-price .pt-glow { opacity: 0; transition: opacity .6s; }
  .zc-price.act .pt-glow { animation: zc-halo 3s ease-in-out infinite; }
  .zc-price .pt-coin { transform-box: fill-box; transform-origin: 50% 100%; }
  .zc-price.act .pt-coin { animation: zc-coin 3s ease-in-out infinite; }

  .zc-power .g-halo { opacity: 0; transition: opacity .6s; }
  .zc-power.act .g-halo { opacity: .35; }
  .zc-power .g-n, .zc-power .g-j { transform-box: view-box; transform-origin: 64px 64px; }
  .zc-power .g-n { transform: rotate(-120deg); transition: transform 1s cubic-bezier(.3,1.4,.6,1); }
  ${Array.from({ length: 8 }, (_, i) => `.zc-power.g${i + 1} .g-n { transform: rotate(${-90 + i * 30}deg); }`).join('\n  ')}
  .zc-power.act .g-j { animation: zc-jitter 1.6s ease-in-out infinite; }

  .zc-current { --ac: #c8743a; }
  .zc-current .cb-q { opacity: 0; }
  .zc-current:is(.p1, .p2, .p3) .cb-q { opacity: 1; animation: zc-run16 2.4s linear infinite; filter: drop-shadow(0 0 2px #ffb13b); }
  .zc-current.p2 .cb-q { animation-duration: 1.2s; }
  .zc-current.p3 .cb-q { animation-duration: .6s; }

  .zc-energy.act .en-m { animation: zc-disc 2.4s linear infinite; }
  .zc-energy.act .en-d { animation: zc-roll 2.4s steps(1) infinite; }

  /* controls */
  .zc-clock { --ac: #f2a516; }
  .zc-cancel { --ac: #d83a2e; }
  .zc-start { --ac: #3fb860; }
  .zc-stop  { --ac: #d83a2e; }
  .zc-clock .ck-halo, .zc-cancel .ck-halo, .zc-art .bt-halo { opacity: 0; transition: opacity .4s; }
  .zc-clock .ck-go { display: none; }
  .go { display: flex; }
  .go > .zc-clock .ck-go { display: inline; }
  .zc-clock .ck-min { transform-box: view-box; transform-origin: 60px 64px; }
  .zc-clock.active .ck-halo { opacity: .45; animation: zc-breathe 2.6s ease-in-out infinite; }
  .zc-clock.active .ck-min { animation: zc-spin 6s linear infinite; }
  .zc-start .bt-sym, .zc-stop .bt-sym { transform-box: fill-box; transform-origin: 50% 50%; }
  .zc-start .bt-sym { animation: zc-zap 3.2s ease-in-out infinite; }
  .zc-stop.act .bt-halo { animation: zc-halo 1.6s ease-in-out infinite; }
  button:not(:disabled):hover .zc-art .bt-halo,
  button:not(:disabled):hover .zc-art .ck-halo { opacity: .5; }

  @keyframes zc-halo    { 0%, 100% { opacity: .3; } 50% { opacity: .85; } }
  @keyframes zc-ring    { 0%, 100% { stroke-width: 4.5; filter: drop-shadow(0 0 1px var(--ac)); } 50% { stroke-width: 6.5; filter: drop-shadow(0 0 6px var(--ac)); } }
  @keyframes zc-breathe { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
  @keyframes zc-run     { to { stroke-dashoffset: -26; } }
  @keyframes zc-run16   { to { stroke-dashoffset: -32; } }
  @keyframes zc-spin    { to { transform: rotate(360deg); } }
  @keyframes zc-zap     { 0%, 70%, 100% { transform: scale(1); filter: none; } 74% { transform: scale(1.08); filter: brightness(1.3); } 78% { transform: scale(.98); } 82% { transform: scale(1.05); filter: brightness(1.15); } }
  @keyframes zc-pop     { 0% { transform: scale(.4); opacity: 0; } 70% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); } }
  @keyframes zc-blink   { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
  @keyframes zc-sweep   { from { transform: translateX(0); } to { transform: translateX(96px); } }
  @keyframes zc-warn    { 50% { opacity: .45; } }
  @keyframes zc-coin    { 0%, 70%, 100% { transform: translateY(0); } 76% { transform: translateY(-5px); } 82% { transform: translateY(0); } 86% { transform: translateY(-2px); } }
  @keyframes zc-jitter  { 0%, 100% { transform: rotate(-1.5deg); } 50% { transform: rotate(1.5deg); } }
  @keyframes zc-disc    { 0% { transform: translateX(0); opacity: 1; } 45% { transform: translateX(34px); opacity: 1; } 50%, 95% { transform: translateX(34px); opacity: 0; } 100% { transform: translateX(0); opacity: 0; } }
  @keyframes zc-roll    { 0% { opacity: 1; } 50% { opacity: .35; } }
  @media (prefers-reduced-motion: reduce) { .zc-art, .zc-art * { animation: none !important; } }
`;

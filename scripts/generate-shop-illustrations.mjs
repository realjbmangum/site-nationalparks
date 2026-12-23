/**
 * Original Park Shop SVG illustrations.
 * 1930s WPA / Parks Project screenprint language. Generic depictions only —
 * no seller artwork, publisher logos, or NPS arrowhead.
 * Run: node scripts/generate-shop-illustrations.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public/shop/illustrations');

const INK = '#1F2933';
const PAPER = '#F3EBDD';
const CREAM = '#FFFCF6';
const GREEN = '#1E4D2B';
const PINE = '#2D6A3E';
const FOREST = '#15361D';
const GOLD = '#F4A300';
const SUN = '#FFB627';
const BROWN = '#5B3A29';
const SKY = '#7FA3B5';
const RUST = '#B5532A';
const LEATHER = '#8A5A3C';
const LINE = `stroke="${INK}" stroke-opacity="0.8" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"`;
const THIN = `stroke="${INK}" stroke-opacity="0.8" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"`;

function defs(id) {
  return `<defs>
    <linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F7D7A1"/>
      <stop offset="0.45" stop-color="#E7C48A"/>
      <stop offset="1" stop-color="#7FA3B5"/>
    </linearGradient>
    <filter id="grain-${id}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${id.length + 3}" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.08"/></feComponentTransfer>
    </filter>
  </defs>`;
}

function stage(id, body, shadow) {
  const { cx, cy, rx, ry } = shadow;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" fill="none">
  ${defs(id)}
  <rect width="800" height="600" fill="${PAPER}"/>
  <rect width="800" height="600" filter="url(#grain-${id})" opacity="0.55"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${INK}" opacity="0.12"/>
  ${body}
</svg>
`;
}

function sun(x, y, r = 34) {
  return `<g>
    <circle cx="${x}" cy="${y}" r="${r + 18}" fill="${SUN}" opacity="0.22"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" ${THIN}/>
    ${[0, 45, 90, 135, 180, 225, 270, 315]
      .map((deg) => {
        const a = (deg * Math.PI) / 180;
        const x1 = x + Math.cos(a) * (r + 8);
        const y1 = y + Math.sin(a) * (r + 8);
        const x2 = x + Math.cos(a) * (r + 22);
        const y2 = y + Math.sin(a) * (r + 22);
        return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${GOLD}" stroke-width="2" stroke-linecap="round"/>`;
      })
      .join('')}
  </g>`;
}

function pine(x, y, s = 1, fill = GREEN) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-34 14,-10 7,-10 18,12 9,12 22,34 -22,34 -9,12 -18,12 -7,-10 -14,-10" fill="${fill}" ${LINE}/>
    <rect x="-3.5" y="34" width="7" height="12" fill="${BROWN}" ${THIN}/>
  </g>`;
}

function mountain(x, y, w, h, fill = PINE) {
  return `<polygon points="${x},${y} ${x + w / 2},${y - h} ${x + w},${y}" fill="${fill}" ${LINE}/>`;
}

function usaPath(fill = PINE) {
  // Hand-simplified contiguous United States: west coast, Texas, Gulf, Florida, east coast, Great Lakes.
  return `<path d="
    M 36 52
    L 52 46 L 70 50 L 78 68 L 70 92 L 62 118 L 58 144
    L 70 166 L 88 180 L 108 174 L 124 160
    L 146 172 L 164 188 L 176 214 L 192 238 L 210 248
    L 224 226 L 236 206 L 258 198 L 286 192 L 314 188
    L 332 196 L 338 220 L 346 248 L 334 262 L 324 240 L 322 214
    L 340 196 L 364 182 L 388 164 L 408 142 L 420 118
    L 412 98 L 426 82 L 416 64 L 430 48 L 416 34
    L 392 30 L 372 40
    L 352 28 L 338 46 L 322 34
    L 292 30 L 262 34 L 232 28 L 202 34 L 172 28
    L 142 34 L 112 28 L 82 36 L 54 40 Z
  " fill="${fill}" ${LINE}/>`;
}

function usaAt(x, y, scale, fill = PINE) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${usaPath(fill)}</g>`;
}

function stamp(cx, cy, rot, ink, label) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <circle r="34" fill="none" stroke="${ink}" stroke-width="2.4"/>
    <circle r="26" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <path d="M-16 4 H16 M-10 12 H10" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
    <text x="0" y="-8" text-anchor="middle" font-family="Georgia, serif" font-size="9" fill="${ink}">${label}</text>
  </g>`;
}

function miniPoster(x, y, rot, scene, title) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="-78" y="-108" width="156" height="216" rx="4" fill="${CREAM}" ${LINE}/>
    <rect x="-66" y="-96" width="132" height="148" fill="${scene.sky}" ${THIN}/>
    ${scene.draw}
    <rect x="-66" y="60" width="132" height="32" fill="${scene.band}" ${THIN}/>
    <text x="0" y="81" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="${CREAM}">${title}</text>
  </g>`;
}

const illustrations = {
  B0CJVHVW7D: stage('canyon', `
    <rect x="168" y="48" width="464" height="500" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="192" y="72" width="416" height="250" fill="url(#sky-canyon)" ${THIN}/>
    ${sun(520, 128, 28)}
    <path d="M192 250 C250 210 300 230 340 250 C390 200 470 196 608 248 V322 H192 Z" fill="${RUST}" ${LINE}/>
    <path d="M300 250 C330 188 390 176 430 230 C450 188 500 196 530 250" fill="${LEATHER}" ${LINE}/>
    <path d="M368 248 C378 214 412 214 422 248" fill="${PAPER}" ${THIN}/>
    ${pine(230, 300, 0.85, FOREST)}
    ${pine(560, 304, 0.95, GREEN)}
    <rect x="192" y="338" width="416" height="178" fill="${CREAM}" ${THIN}/>
    ${[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((c) => {
      const open = (r + c) % 4 === 0;
      return `<circle cx="${228 + c * 64}" cy="${368 + r * 30}" r="11" fill="${open ? GOLD : '#C9C2B2'}" ${THIN}/>`;
    }).join('')).join('')}
    <path d="M560 48 L632 120 L560 120 Z" fill="${GOLD}" ${LINE}/>
  `, { cx: 400, cy: 556, rx: 210, ry: 16 }),

  B0CJVHSSMG: stage('alpine', `
    <rect x="148" y="56" width="504" height="492" rx="4" fill="${LEATHER}" ${LINE}/>
    <rect x="172" y="80" width="456" height="444" fill="${BROWN}" ${LINE}/>
    <rect x="196" y="104" width="408" height="396" fill="${CREAM}" ${LINE}/>
    <rect x="220" y="128" width="360" height="220" fill="url(#sky-alpine)" ${THIN}/>
    ${sun(250, 176, 22)}
    ${mountain(236, 300, 120, 92, SKY)}
    ${mountain(330, 300, 150, 128, PINE)}
    ${mountain(450, 300, 110, 86, GREEN)}
    <ellipse cx="400" cy="318" rx="120" ry="22" fill="${SKY}" ${THIN}/>
    ${pine(250, 292, 0.7, FOREST)}
    ${pine(530, 296, 0.8, FOREST)}
    ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => {
      const open = r === 1 && c % 2 === 0;
      return `<circle cx="${252 + c * 70}" cy="${378 + r * 34}" r="12" fill="${open ? RUST : '#C9C2B2'}" ${THIN}/>`;
    }).join('')).join('')}
    <path d="M250 56 C320 18 480 18 550 56" ${LINE} fill="none"/>
    <circle cx="400" cy="28" r="8" fill="${GOLD}" ${THIN}/>
  `, { cx: 400, cy: 556, rx: 230, ry: 16 }),

  B07H44M4S4: stage('bundle', `
    <g transform="rotate(-10 280 310)">
      <rect x="92" y="78" width="340" height="430" rx="6" fill="${CREAM}" ${LINE}/>
      <rect x="116" y="104" width="292" height="250" fill="url(#sky-bundle)" ${THIN}/>
      ${usaAt(128, 128, 0.58, PINE)}
      <circle cx="188" cy="188" r="8" fill="${GOLD}" ${THIN}/>
      <circle cx="250" cy="210" r="8" fill="${RUST}" ${THIN}/>
      <circle cx="310" cy="176" r="8" fill="${CREAM}" ${THIN}/>
      <rect x="128" y="372" width="268" height="18" rx="3" fill="${GREEN}"/>
      <rect x="128" y="404" width="200" height="12" rx="3" fill="${LEATHER}"/>
    </g>
    <g transform="rotate(9 530 300)">
      <rect x="390" y="70" width="310" height="420" rx="6" fill="${CREAM}" ${LINE}/>
      <rect x="414" y="96" width="262" height="180" fill="${SKY}" ${THIN}/>
      ${mountain(430, 250, 90, 70, GREEN)}
      ${mountain(500, 250, 120, 96, FOREST)}
      ${pine(600, 252, 0.7, SUN)}
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) =>
        `<circle cx="${438 + c * 58}" cy="${304 + r * 40}" r="12" fill="${(r + c) % 3 === 0 ? GOLD : '#C9C2B2'}" ${THIN}/>`
      ).join('')).join('')}
    </g>
    <rect x="628" y="400" width="22" height="120" rx="10" fill="${GOLD}" transform="rotate(28 639 460)" ${LINE}/>
    <polygon points="656,508 676,528 640,536" fill="${INK}" opacity="0.8"/>
  `, { cx: 410, cy: 548, rx: 250, ry: 18 }),

  B0F3K13QL6: stage('woodmap', `
    <rect x="96" y="70" width="608" height="460" rx="14" fill="${LEATHER}" ${LINE}/>
    <rect x="120" y="94" width="560" height="412" rx="8" fill="#C4A574" ${LINE}/>
    <path d="M148 128 H652" stroke="${BROWN}" stroke-width="1.2" opacity="0.45"/>
    <path d="M148 168 H652" stroke="${BROWN}" stroke-width="1.2" opacity="0.35"/>
    <path d="M148 208 H652" stroke="${BROWN}" stroke-width="1.2" opacity="0.35"/>
    ${usaAt(168, 128, 0.95, '#8FBF7A')}
    <circle cx="230" cy="210" r="9" fill="${RUST}" ${THIN}/>
    <rect x="227" y="156" width="6" height="54" fill="${INK}" opacity="0.8"/>
    <circle cx="330" cy="236" r="9" fill="${GOLD}" ${THIN}/>
    <rect x="327" y="182" width="6" height="54" fill="${INK}" opacity="0.8"/>
    <circle cx="430" cy="196" r="9" fill="${SKY}" ${THIN}/>
    <rect x="427" y="142" width="6" height="54" fill="${INK}" opacity="0.8"/>
    <circle cx="530" cy="228" r="9" fill="${CREAM}" ${THIN}/>
    <rect x="527" y="174" width="6" height="54" fill="${INK}" opacity="0.8"/>
    <rect x="168" y="430" width="464" height="52" rx="4" fill="${CREAM}" ${THIN}/>
    <path d="M188 456 H420 M188 468 H360" ${THIN}/>
  `, { cx: 400, cy: 546, rx: 250, ry: 16 }),

  B08KPWZTFG: stage('geyser', `
    <rect x="118" y="52" width="400" height="500" rx="5" fill="#2C343C" ${LINE}/>
    <rect x="142" y="76" width="352" height="230" fill="#4E5C66" ${THIN}/>
    ${sun(430, 128, 24)}
    <path d="M250 250 C246 170 278 120 268 78 C292 120 270 176 286 248" fill="${CREAM}" ${LINE}/>
    <path d="M286 248 C300 190 276 140 300 96" fill="none" stroke="${SKY}" stroke-width="8" stroke-linecap="round"/>
    ${mountain(160, 292, 110, 70, '#8AA0A8')}
    ${mountain(250, 292, 140, 96, '#6E8088')}
    ${pine(430, 286, 0.8, '#D9E2E6')}
    ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) =>
      `<circle cx="${172 + c * 64}" cy="${340 + r * 46}" r="14" fill="${(r + c) % 3 === 0 ? GOLD : '#6B7280'}" ${THIN}/>`
    ).join('')).join('')}
    <rect x="560" y="120" width="78" height="340" rx="36" fill="${LEATHER}" ${LINE}/>
    <ellipse cx="599" cy="120" rx="39" ry="16" fill="${BROWN}" ${LINE}/>
    <ellipse cx="599" cy="460" rx="39" ry="16" fill="${BROWN}" ${LINE}/>
    <rect x="584" y="180" width="30" height="190" rx="6" fill="${GOLD}" ${THIN}/>
    <rect x="96" y="470" width="22" height="96" rx="10" fill="${SUN}" transform="rotate(-28 107 518)" ${LINE}/>
  `, { cx: 360, cy: 560, rx: 220, ry: 16 }),

  B0BH85NL27: stage('redwood', `
    <rect x="88" y="46" width="624" height="508" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="112" y="70" width="576" height="64" fill="${FOREST}" ${LINE}/>
    <rect x="136" y="90" width="220" height="24" rx="4" fill="${GOLD}"/>
    ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => {
      const x = 128 + c * 140;
      const y = 156 + r * 124;
      const fills = [SKY, '#D7BC8A', PINE, RUST];
      return `<rect x="${x}" y="${y}" width="124" height="108" rx="4" fill="${fills[(r + c) % 4]}" ${THIN}/>
        <rect x="${x + 18}" y="${y + 18}" width="16" height="72" fill="${BROWN}" ${THIN}/>
        <polygon points="${x + 26},${y + 18} ${x + 8},${y + 48} ${x + 44},${y + 48}" fill="${FOREST}" ${THIN}/>
        <polygon points="${x + 26},${y + 36} ${x + 4},${y + 70} ${x + 48},${y + 70}" fill="${GREEN}" ${THIN}/>
        ${mountain(x + 56, y + 86, 50, 36, PINE)}`;
    }).join('')).join('')}
  `, { cx: 400, cy: 562, rx: 260, ry: 16 }),

  B09TS55VXG: stage('saguaro', `
    <rect x="150" y="42" width="500" height="516" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="174" y="66" width="452" height="56" fill="${RUST}" ${THIN}/>
    <circle cx="400" cy="94" r="16" fill="${GOLD}" ${THIN}/>
    <rect x="174" y="138" width="452" height="250" fill="url(#sky-saguaro)" ${THIN}/>
    ${sun(540, 188, 26)}
    <path d="M300 360 V230 C300 210 328 210 328 230 V280 H352 V250 C352 234 376 234 376 250 V360 Z" fill="${PINE}" ${LINE}/>
    <path d="M430 360 V210 C430 188 462 188 462 210 V268 H488 V236 C488 218 514 218 514 236 V360 Z" fill="${GREEN}" ${LINE}/>
    ${mountain(190, 360, 140, 70, LEATHER)}
    ${mountain(470, 360, 130, 64, BROWN)}
    ${[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((c) =>
      `<circle cx="${206 + c * 70}" cy="${420 + r * 48}" r="14" fill="${(r + c) % 2 === 0 ? GOLD : '#C9C2B2'}" ${THIN}/>`
    ).join('')).join('')}
    <circle cx="620" cy="500" r="36" fill="${LEATHER}" ${LINE}/>
    <circle cx="620" cy="500" r="20" fill="${GOLD}" ${THIN}/>
  `, { cx: 400, cy: 566, rx: 230, ry: 16 }),

  B0CN61L5CD: stage('scatter', `
    <rect x="230" y="150" width="340" height="300" rx="18" fill="${CREAM}" ${LINE}/>
    <rect x="258" y="178" width="284" height="44" rx="8" fill="${GREEN}"/>
    ${[
      [150, 120, GOLD, -18, 'bear'],
      [640, 140, RUST, 14, 'tent'],
      [120, 300, SKY, 20, 'pine'],
      [670, 320, PINE, -16, 'arch'],
      [170, 470, LEATHER, 8, 'sun'],
      [620, 480, SUN, -22, 'peak'],
      [300, 90, GREEN, 6, 'star'],
      [500, 86, RUST, -8, 'moon'],
    ].map(([x, y, fill, rot]) =>
      `<g transform="translate(${x} ${y}) rotate(${rot})">
        <rect x="-42" y="-34" width="84" height="68" rx="12" fill="${CREAM}" ${LINE}/>
        <rect x="-34" y="-26" width="68" height="52" rx="8" fill="${fill}" ${THIN}/>
        ${mountain(-18, 16, 28, 20, FOREST)}
      </g>`
    ).join('')}
    ${pine(400, 330, 1.35)}
  `, { cx: 400, cy: 530, rx: 230, ry: 18 }),

  B0DH86XR8M: stage('fanstick', `
    <g transform="rotate(-18 300 320)">
      <rect x="150" y="90" width="280" height="400" rx="12" fill="${CREAM}" ${LINE}/>
      ${dieCut(190, 150, GOLD, 'bear')}
      ${dieCut(290, 150, SKY, 'pine')}
      ${dieCut(190, 270, RUST, 'tent')}
      ${dieCut(290, 270, PINE, 'arch')}
      ${dieCut(240, 390, GREEN, 'sun')}
    </g>
    <g transform="rotate(8 430 310)">
      <rect x="280" y="80" width="280" height="400" rx="12" fill="#F7F1E4" ${LINE}/>
      ${dieCut(320, 140, SUN, 'peak')}
      ${dieCut(420, 140, LEATHER, 'geyser')}
      ${dieCut(320, 260, GREEN, 'bear')}
      ${dieCut(420, 260, GOLD, 'tent')}
      ${dieCut(370, 380, SKY, 'pine')}
    </g>
    <g transform="rotate(22 560 330)">
      <rect x="430" y="110" width="260" height="380" rx="12" fill="${CREAM}" ${LINE}/>
      ${dieCut(470, 170, PINE, 'arch')}
      ${dieCut(560, 170, RUST, 'sun')}
      ${dieCut(470, 290, SKY, 'geyser')}
      ${dieCut(560, 290, GOLD, 'peak')}
    </g>
  `, { cx: 410, cy: 540, rx: 240, ry: 18 }),

  B0G64CWP2H: stage('vinylfan', `
    <g transform="rotate(-20 320 320)">
      <rect x="150" y="100" width="300" height="380" rx="14" fill="${CREAM}" ${LINE}/>
      <circle cx="230" cy="200" r="42" fill="${GOLD}" ${LINE}/>
      ${pine(230, 214, 0.7, FOREST)}
      <circle cx="360" cy="220" r="42" fill="${SKY}" ${LINE}/>
      ${mountain(332, 236, 50, 34, GREEN)}
      <circle cx="250" cy="330" r="42" fill="${PINE}" ${LINE}/>
      <circle cx="370" cy="350" r="42" fill="${RUST}" ${LINE}/>
    </g>
    <g transform="rotate(12 500 310)">
      <rect x="340" y="90" width="300" height="380" rx="14" fill="#F7F1E4" ${LINE}/>
      <circle cx="420" cy="190" r="42" fill="${GREEN}" ${LINE}/>
      <circle cx="540" cy="220" r="42" fill="${SUN}" ${LINE}/>
      <circle cx="440" cy="320" r="42" fill="${LEATHER}" ${LINE}/>
      <circle cx="550" cy="350" r="42" fill="${SKY}" ${LINE}/>
    </g>
    <g transform="translate(620 430) rotate(16)">
      <rect x="-52" y="-40" width="104" height="80" rx="14" fill="${CREAM}" ${LINE}/>
      <rect x="-42" y="-30" width="84" height="60" rx="10" fill="${GOLD}" ${THIN}/>
      ${mountain(-22, 18, 36, 26, FOREST)}
    </g>
  `, { cx: 410, cy: 536, rx: 240, ry: 18 }),

  B0CJT4VQ65: stage('bottle1', `
    <rect x="292" y="78" width="216" height="36" rx="12" fill="${FOREST}" ${LINE}/>
    <rect x="316" y="48" width="168" height="38" rx="14" fill="${GREEN}" ${LINE}/>
    <rect x="268" y="114" width="264" height="420" rx="52" fill="${PINE}" ${LINE}/>
    <rect x="300" y="156" width="200" height="330" rx="28" fill="${GREEN}" ${THIN}/>
    <path d="M328 220 H472 M328 256 H448 M328 292 H472 M328 328 H430" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>
    ${pine(400, 400, 1.05, SUN)}
    <g transform="translate(560 230) rotate(12)">
      <circle r="40" fill="${CREAM}" ${LINE}/>
      <circle r="30" fill="${GOLD}" ${THIN}/>
      ${mountain(-16, 12, 28, 20, FOREST)}
    </g>
    <g transform="translate(220 300) rotate(-16)">
      <rect x="-40" y="-30" width="80" height="60" rx="12" fill="${CREAM}" ${LINE}/>
      <rect x="-32" y="-22" width="64" height="44" rx="8" fill="${SKY}" ${THIN}/>
    </g>
    <g transform="translate(572 400) rotate(8)">
      <circle r="32" fill="${CREAM}" ${LINE}/>
      <circle r="22" fill="${RUST}" ${THIN}/>
    </g>
  `, { cx: 400, cy: 548, rx: 170, ry: 16 }),

  B0CLT6599Q: stage('bottle2', `
    <path d="M360 86 C360 52 440 52 440 86" ${LINE} fill="none"/>
    <rect x="318" y="86" width="164" height="34" rx="14" fill="${SKY}" ${LINE}/>
    <rect x="292" y="120" width="216" height="420" rx="56" fill="#4F7C8A" ${LINE}/>
    <rect x="322" y="164" width="156" height="320" rx="28" fill="${SKY}" ${THIN}/>
    ${mountain(340, 330, 70, 54, GREEN)}
    ${mountain(390, 330, 76, 70, FOREST)}
    ${pine(360, 400, 0.7, SUN)}
    <g transform="translate(560 200) rotate(-10)">
      <circle r="38" fill="${CREAM}" ${LINE}/>
      <circle r="28" fill="${GOLD}" ${THIN}/>
      ${pine(0, 10, 0.5, FOREST)}
    </g>
    <g transform="translate(214 290) rotate(14)">
      <rect x="-42" y="-32" width="84" height="64" rx="12" fill="${CREAM}" ${LINE}/>
      <rect x="-34" y="-24" width="68" height="48" rx="8" fill="${SUN}" ${THIN}/>
    </g>
    <g transform="translate(572 400)">
      <circle r="30" fill="${CREAM}" ${LINE}/>
      <circle r="20" fill="${PINE}" ${THIN}/>
    </g>
  `, { cx: 400, cy: 554, rx: 170, ry: 16 }),

  B0FN7T5SVW: stage('bottle3', `
    <rect x="250" y="130" width="220" height="400" rx="48" fill="${GREEN}" ${LINE}/>
    <rect x="278" y="168" width="164" height="300" rx="24" fill="${PINE}" ${THIN}/>
    ${pine(360, 330, 1.15, SUN)}
    <rect x="278" y="86" width="164" height="50" rx="16" fill="${FOREST}" ${LINE}/>
    <rect x="338" y="42" width="24" height="54" rx="8" fill="${SKY}" ${LINE}/>
    <rect x="500" y="150" width="120" height="40" rx="16" fill="${LEATHER}" ${LINE}/>
    <rect x="534" y="118" width="52" height="36" rx="12" fill="${BROWN}" ${LINE}/>
    <rect x="96" y="300" width="130" height="160" rx="10" fill="${CREAM}" ${LINE}/>
    <circle cx="136" cy="350" r="20" fill="${GOLD}" ${THIN}/>
    <circle cx="186" cy="350" r="20" fill="${SKY}" ${THIN}/>
    <circle cx="136" cy="410" r="20" fill="${RUST}" ${THIN}/>
    <circle cx="186" cy="410" r="20" fill="${PINE}" ${THIN}/>
    <rect x="560" y="320" width="130" height="160" rx="10" fill="${CREAM}" ${LINE}/>
    <circle cx="600" cy="370" r="20" fill="${GREEN}" ${THIN}/>
    <circle cx="650" cy="370" r="20" fill="${SUN}" ${THIN}/>
    <circle cx="600" cy="430" r="20" fill="${LEATHER}" ${THIN}/>
    <circle cx="650" cy="430" r="20" fill="${SKY}" ${THIN}/>
  `, { cx: 390, cy: 548, rx: 250, ry: 16 }),

  B0BZZTDKPJ: stage('advjournal', `
    <g transform="translate(400 310) rotate(-8)">
      <path d="M-170 -150 L150 -190 L190 -150 L-130 -110 Z" fill="${BROWN}" ${LINE}/>
      <path d="M-170 -150 L-130 -110 L-130 170 L-170 130 Z" fill="${LEATHER}" ${LINE}/>
      <path d="M-130 -110 L190 -150 L190 130 L-130 170 Z" fill="${FOREST}" ${LINE}/>
      <path d="M-110 -96 L168 -132 L168 112 L-110 148 Z" fill="${GREEN}" ${THIN}/>
      ${mountain(-70, 40, 90, 70, PINE)}
      ${mountain(10, 40, 110, 90, '#3E7A4E')}
      ${pine(90, 42, 0.8, SUN)}
      <rect x="-40" y="70" width="90" height="14" rx="3" fill="${GOLD}"/>
      <path d="M150 -170 C190 -40 190 80 150 150" stroke="${LEATHER}" stroke-width="10" fill="none"/>
      <path d="M-20 148 C-8 190 8 190 20 148" fill="${RUST}" ${LINE}/>
    </g>
    <g transform="translate(210 180) rotate(-18)">
      <circle r="28" fill="${CREAM}" ${LINE}/>
      <circle r="20" fill="${GOLD}" ${THIN}/>
    </g>
    <g transform="translate(560 170) rotate(14)">
      <rect x="-30" y="-24" width="60" height="48" rx="8" fill="${CREAM}" ${LINE}/>
      <rect x="-22" y="-16" width="44" height="32" rx="6" fill="${SKY}" ${THIN}/>
    </g>
    <g transform="translate(590 400) rotate(-10)">
      <circle r="26" fill="${CREAM}" ${LINE}/>
      <circle r="18" fill="${RUST}" ${THIN}/>
    </g>
    <g transform="translate(180 420) rotate(12)">
      <rect x="-28" y="-22" width="56" height="44" rx="8" fill="${CREAM}" ${LINE}/>
      <rect x="-20" y="-14" width="40" height="28" rx="5" fill="${PINE}" ${THIN}/>
    </g>
  `, { cx: 400, cy: 530, rx: 220, ry: 18 }),

  B0GW7GXRZW: stage('checklist', `
    <rect x="96" y="70" width="608" height="460" rx="10" fill="${CREAM}" ${LINE}/>
    <rect x="96" y="70" width="40" height="460" fill="${LEATHER}" ${LINE}/>
    <path d="M400 70 V530" ${LINE}/>
    <path d="M168 130 H360 M168 166 H340 M168 202 H360" ${THIN}/>
    <rect x="168" y="236" width="26" height="26" rx="4" fill="${GOLD}" ${THIN}/>
    <rect x="168" y="280" width="26" height="26" rx="4" fill="none" ${THIN}/>
    <rect x="168" y="324" width="26" height="26" rx="4" fill="${PINE}" ${THIN}/>
    <rect x="168" y="368" width="26" height="26" rx="4" fill="none" ${THIN}/>
    <path d="M210 248 H350 M210 292 H330 M210 336 H348" ${THIN}/>
    <rect x="440" y="120" width="220" height="160" rx="4" fill="${SKY}" ${THIN}/>
    ${mountain(460, 250, 80, 60, GREEN)}
    ${pine(600, 252, 0.7)}
    <path d="M430 120 L450 100 L470 120" fill="${CREAM}" ${THIN}/>
    <path d="M630 120 L650 100 L670 120" fill="${CREAM}" ${THIN}/>
    <circle cx="500" cy="360" r="32" fill="${CREAM}" ${LINE}/>
    <circle cx="500" cy="360" r="22" fill="${GOLD}" ${THIN}/>
    <circle cx="590" cy="400" r="28" fill="${CREAM}" ${LINE}/>
    <circle cx="590" cy="400" r="18" fill="${RUST}" ${THIN}/>
    <rect x="470" y="450" width="140" height="40" rx="8" fill="${PINE}" ${THIN}/>
  `, { cx: 400, cy: 548, rx: 250, ry: 16 }),

  B0FD2268ZL: stage('hardcover', `
    <g transform="translate(400 310) rotate(6)">
      <rect x="-170" y="-210" width="340" height="430" rx="8" fill="${FOREST}" ${LINE}/>
      <rect x="-148" y="-188" width="296" height="386" rx="4" fill="${GREEN}" ${LINE}/>
      <rect x="-110" y="-140" width="220" height="150" fill="url(#sky-hardcover)" ${THIN}/>
      ${sun(70, -100, 18)}
      ${mountain(-90, -20, 80, 60, PINE)}
      ${mountain(-20, -20, 100, 80, '#3E7A4E')}
      ${pine(70, -18, 0.7, SUN)}
      <rect x="-90" y="20" width="180" height="16" rx="3" fill="${GOLD}"/>
      <rect x="-70" y="50" width="140" height="10" rx="3" fill="${SUN}" opacity="0.85"/>
      <path d="M120 -188 C150 -80 150 80 118 188" stroke="${RUST}" stroke-width="8" fill="none"/>
    </g>
  `, { cx: 410, cy: 540, rx: 190, ry: 16 }),

  B0DQ2D4Q5B: stage('stampbook', `
    <rect x="88" y="110" width="360" height="400" rx="12" fill="${FOREST}" ${LINE}/>
    <rect x="112" y="134" width="312" height="352" rx="8" fill="${CREAM}" ${LINE}/>
    <rect x="112" y="134" width="28" height="352" fill="${GREEN}" ${LINE}/>
    ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) =>
      `<rect x="${164 + c * 80}" y="${168 + r * 74}" width="64" height="58" rx="4" fill="${PAPER}" ${THIN}/>`
    ).join('')).join('')}
    <circle cx="196" cy="197" r="16" fill="none" stroke="${RUST}" stroke-width="2"/>
    <circle cx="276" cy="271" r="16" fill="none" stroke="${SKY}" stroke-width="2"/>
    <g transform="translate(560 250) rotate(12)">
      <rect x="-120" y="-150" width="240" height="300" rx="10" fill="${CREAM}" ${LINE}/>
      ${dieCut(-60, -80, GOLD, 'bear')}
      ${dieCut(40, -80, SKY, 'pine')}
      ${dieCut(-60, 20, RUST, 'tent')}
      ${dieCut(40, 20, PINE, 'arch')}
      <path d="M28 78 C78 48 128 96 108 148 C62 128 48 162 8 138 C18 112 8 92 28 78 Z" fill="${CREAM}" ${LINE}/>
      <path d="M36 86 C78 62 116 100 100 138 C64 122 52 148 22 130 Z" fill="${SUN}" ${THIN}/>
      <path d="M108 148 C96 128 118 118 128 136" fill="${PAPER}" ${THIN}/>
    </g>
  `, { cx: 400, cy: 540, rx: 250, ry: 16 }),

  B002ZNDY4O: stage('passport', `
    <g transform="rotate(-6 280 320)">
      <rect x="90" y="90" width="280" height="400" rx="8" fill="${CREAM}" ${LINE}/>
      <rect x="114" y="120" width="232" height="20" rx="3" fill="${GREEN}"/>
      ${stamp(180, 230, -12, RUST, 'JUL 12')}
      ${stamp(270, 280, 8, SKY, 'AUG 03')}
      ${stamp(200, 360, -4, GREEN, 'SEP 19')}
    </g>
    <g transform="rotate(7 520 310)">
      <rect x="390" y="80" width="290" height="410" rx="8" fill="#F7F1E4" ${LINE}/>
      <rect x="414" y="110" width="242" height="20" rx="3" fill="${LEATHER}"/>
      ${stamp(500, 230, 10, GREEN, 'OCT 02')}
      ${stamp(590, 300, -14, RUST, 'NOV 21')}
      ${stamp(520, 380, 6, SKY, 'DEC 08')}
    </g>
    <rect x="330" y="430" width="140" height="70" rx="8" fill="${LEATHER}" ${LINE}/>
    <rect x="348" y="446" width="104" height="38" rx="4" fill="${RUST}" ${THIN}/>
  `, { cx: 400, cy: 540, rx: 250, ry: 16 }),

  '1464262217': stage('calendar', `
    <rect x="150" y="70" width="500" height="470" rx="8" fill="${CREAM}" ${LINE}/>
    <rect x="150" y="70" width="500" height="180" fill="url(#sky-calendar)" ${LINE}/>
    ${sun(560, 130, 26)}
    ${mountain(180, 220, 140, 90, PINE)}
    ${mountain(300, 220, 180, 120, GREEN)}
    ${pine(560, 222, 1, FOREST)}
    <rect x="360" y="42" width="80" height="40" rx="8" fill="${LEATHER}" ${LINE}/>
    <circle cx="400" cy="42" r="10" fill="${GOLD}" ${THIN}/>
    <text x="400" y="292" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="${GREEN}">2027</text>
    ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6].map((c) => {
      const x = 186 + c * 62;
      const y = 318 + r * 50;
      return `<rect x="${x}" y="${y}" width="48" height="38" rx="4" fill="${(r + c) % 6 === 0 ? GOLD : PAPER}" ${THIN}/>`;
    }).join('')).join('')}
  `, { cx: 400, cy: 556, rx: 230, ry: 16 }),

  '1426220103': stage('ideabook', `
    <path d="M80 120 C200 88 320 120 400 150 C480 120 600 88 720 120 V500 C600 468 480 500 400 530 C320 500 200 468 80 500 Z" fill="${CREAM}" ${LINE}/>
    <path d="M400 150 V530" ${LINE}/>
    ${sun(200, 210, 20)}
    <path d="M140 280 H340 M140 316 H320 M140 352 H330" ${THIN}/>
    <rect x="150" y="390" width="180" height="50" rx="6" fill="${SKY}" ${THIN}/>
    ${mountain(460, 300, 100, 70, PINE)}
    ${pine(600, 302, 0.9)}
    <path d="M450 350 H680 M450 386 H640 M450 422 H620" ${THIN}/>
    <rect x="460" y="450" width="180" height="28" rx="4" fill="${GOLD}" ${THIN}/>
  `, { cx: 400, cy: 548, rx: 270, ry: 16 }),

  '1426222335': stage('reference', `
    <rect x="230" y="48" width="340" height="510" rx="5" fill="${BROWN}" ${LINE}/>
    <rect x="254" y="72" width="292" height="462" fill="${LEATHER}" ${LINE}/>
    <rect x="230" y="48" width="32" height="510" fill="${FOREST}" ${LINE}/>
    <rect x="300" y="120" width="200" height="150" fill="url(#sky-reference)" ${THIN}/>
    ${mountain(312, 240, 80, 70, SKY)}
    ${mountain(370, 240, 100, 96, CREAM)}
    ${mountain(450, 240, 70, 60, '#D9E2E6')}
    <rect x="310" y="300" width="180" height="16" rx="3" fill="${GOLD}"/>
    <rect x="330" y="332" width="140" height="10" rx="3" fill="${SUN}"/>
    ${pine(400, 430, 1.1, GREEN)}
    <rect x="310" y="500" width="180" height="10" rx="3" fill="${GOLD}" opacity="0.8"/>
  `, { cx: 400, cy: 566, rx: 180, ry: 16 }),

  '142622057X': stage('atlas', `
    <path d="M60 120 C200 80 320 120 400 156 C480 120 600 80 740 120 V500 C600 460 480 500 400 536 C320 500 200 460 60 500 Z" fill="${CREAM}" ${LINE}/>
    <path d="M400 156 V536" ${LINE}/>
    <rect x="100" y="180" width="260" height="230" fill="${SKY}" ${THIN}/>
    ${usaAt(112, 196, 0.52, PINE)}
    <circle cx="168" cy="248" r="7" fill="${GOLD}"/>
    <circle cx="230" cy="270" r="7" fill="${RUST}"/>
    <rect x="440" y="180" width="260" height="230" fill="${PAPER}" ${THIN}/>
    ${sun(640, 220, 18)}
    ${mountain(460, 360, 90, 70, GREEN)}
    ${mountain(540, 360, 120, 96, PINE)}
    ${pine(660, 362, 0.75)}
    <path d="M110 440 H350 M450 440 H690" ${THIN}/>
  `, { cx: 400, cy: 552, rx: 280, ry: 16 }),

  B0DVSMHFTP: stage('guidebook', `
    <g transform="rotate(-8 360 310)">
      <rect x="200" y="50" width="300" height="490" rx="6" fill="${RUST}" ${LINE}/>
      <rect x="224" y="74" width="252" height="442" fill="${CREAM}" ${LINE}/>
      <rect x="224" y="74" width="252" height="180" fill="url(#sky-guidebook)" ${THIN}/>
      <rect x="330" y="150" width="28" height="90" fill="${CREAM}" ${LINE}/>
      <polygon points="344,118 318,150 370,150" fill="${RUST}" ${LINE}/>
      <rect x="336" y="168" width="16" height="16" fill="${GOLD}"/>
      <path d="M250 230 C300 210 360 220 430 236" stroke="${SKY}" stroke-width="10" fill="none"/>
      ${mountain(240, 240, 70, 40, PINE)}
      <rect x="250" y="280" width="200" height="14" rx="3" fill="${FOREST}"/>
      <path d="M250 324 H450 M250 356 H420 M250 388 H444 M250 420 H400" ${THIN}/>
    </g>
    <path d="M500 90 C540 190 540 320 496 410" stroke="${GOLD}" stroke-width="10" stroke-linecap="round"/>
  `, { cx: 390, cy: 556, rx: 190, ry: 16 }),

  '1426221665': stage('fieldguide', `
    <rect x="210" y="70" width="300" height="450" rx="10" fill="${PINE}" ${LINE}/>
    <rect x="234" y="94" width="252" height="402" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="258" y="120" width="204" height="160" fill="#1B2A3A" ${THIN}/>
    <circle cx="400" cy="168" r="22" fill="${SUN}" ${THIN}/>
    <circle cx="300" cy="150" r="2.5" fill="${CREAM}"/>
    <circle cx="340" cy="138" r="2" fill="${CREAM}"/>
    <circle cx="450" cy="146" r="2.2" fill="${CREAM}"/>
    ${mountain(270, 260, 80, 50, '#3E5A48')}
    ${mountain(340, 260, 100, 70, GREEN)}
    <path d="M258 320 H462 M258 352 H430 M258 384 H450" ${THIN}/>
    <g transform="rotate(16 560 400)">
      <rect x="470" y="330" width="180" height="130" rx="4" fill="${GOLD}" ${LINE}/>
      <path d="M494 368 H620 M494 396 H590" ${THIN}/>
      <circle cx="600" cy="424" r="10" fill="${RUST}" ${THIN}/>
    </g>
  `, { cx: 400, cy: 548, rx: 210, ry: 16 }),

  B0HPT3YHMH: stage('nameorn', `
    <path d="M400 48 C400 48 400 92 400 92" ${LINE}/>
    <circle cx="400" cy="42" r="10" fill="${GOLD}" ${THIN}/>
    <path d="M360 92 H440" ${LINE}/>
    <circle cx="400" cy="300" r="188" fill="#C4A574" ${LINE}/>
    <circle cx="400" cy="300" r="158" fill="#D7BC8A" ${LINE}/>
    <path d="M250 300 H550" stroke="${BROWN}" stroke-width="1.2" opacity="0.35"/>
    <path d="M270 250 H530" stroke="${BROWN}" stroke-width="1.2" opacity="0.3"/>
    ${mountain(300, 330, 90, 60, PINE)}
    ${mountain(370, 330, 110, 80, GREEN)}
    ${pine(330, 300, 0.9, FOREST)}
    ${pine(470, 304, 1, FOREST)}
    <rect x="292" y="360" width="216" height="42" rx="6" fill="${CREAM}" ${LINE}/>
    <path d="M316 381 H484" ${THIN}/>
    ${pine(560, 430, 0.7, GREEN)}
    <path d="M548 470 C580 450 610 470 600 500" fill="${PINE}" ${THIN}/>
  `, { cx: 400, cy: 530, rx: 180, ry: 16 }),

  B0H7T1WRH3: stage('bisonorn', `
    <path d="M400 40 V86" ${LINE}/>
    <circle cx="400" cy="34" r="10" fill="${RUST}" ${THIN}/>
    <circle cx="400" cy="300" r="196" fill="#C4A574" ${LINE}/>
    <circle cx="400" cy="300" r="166" fill="#D7BC8A" ${LINE}/>
    <path d="M250 250 H550 M246 300 H554 M258 350 H542" stroke="${BROWN}" stroke-width="1.3" opacity="0.35"/>
    <ellipse cx="400" cy="168" rx="18" ry="10" fill="${CREAM}" ${THIN}/>
    <ellipse cx="400" cy="148" rx="14" ry="12" fill="${CREAM}" ${THIN}/>
    <ellipse cx="400" cy="126" rx="10" ry="12" fill="${SKY}" opacity="0.85"/>
    <path d="M400 188 V176" stroke="${CREAM}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="410" cy="340" rx="78" ry="40" fill="${BROWN}" ${LINE}/>
    <path d="M340 334 C348 292 386 282 412 304 C434 282 470 292 480 330 C456 324 438 348 410 344 C382 348 360 328 340 334 Z" fill="${LEATHER}" ${LINE}/>
    <circle cx="366" cy="318" r="4" fill="${INK}"/>
    <path d="M348 356 L338 380 M368 362 L362 386 M450 362 L458 386 M470 354 L484 376" ${THIN}/>
    ${pine(280, 360, 0.7, FOREST)}
    ${pine(520, 364, 0.75, GREEN)}
  `, { cx: 400, cy: 530, rx: 180, ry: 16 }),

  B09QY76QRN: stage('posterset', `
    ${miniPoster(230, 310, -16, {
      sky: SKY,
      band: FOREST,
      draw: `<path d="M-20 20 C-24 -20 -4 -50 -10 -78 C8 -48 -4 -16 6 20" fill="${CREAM}" ${THIN}/>
        ${mountain(-50, 40, 50, 36, PINE)}
        ${mountain(-10, 40, 60, 48, GREEN)}`,
    }, 'PARKS')}
    ${miniPoster(400, 290, 2, {
      sky: '#E7C48A',
      band: RUST,
      draw: `<path d="M-40 36 C-20 -10 20 -16 40 36" fill="${LEATHER}" ${LINE}/>
        <path d="M-12 36 C-6 10 10 10 16 36" fill="${PAPER}" ${THIN}/>
        ${pine(-48, 40, 0.45, FOREST)}`,
    }, 'TRAILS')}
    ${miniPoster(560, 320, 14, {
      sky: '#D9E2E6',
      band: GREEN,
      draw: `${mountain(-54, 42, 60, 50, SKY)}
        ${mountain(-10, 42, 70, 68, CREAM)}
        ${pine(40, 44, 0.4, FOREST)}`,
    }, 'PARKS')}
  `, { cx: 400, cy: 540, rx: 250, ry: 18 }),

  '144021395X': stage('coins', `
    <rect x="80" y="70" width="640" height="460" rx="10" fill="${LEATHER}" ${LINE}/>
    <rect x="108" y="98" width="584" height="404" rx="6" fill="${CREAM}" ${LINE}/>
    <path d="M400 98 V502" ${LINE}/>
    ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => {
      const left = 170 + c * 72;
      const right = 470 + c * 72;
      const y = 160 + r * 84;
      const filled = r === 1 && c === 1;
      return `<circle cx="${left}" cy="${y}" r="28" fill="${PAPER}" ${LINE}/>
        <circle cx="${left}" cy="${y}" r="18" fill="none" ${THIN}/>
        <circle cx="${right}" cy="${y}" r="28" fill="${filled ? GOLD : PAPER}" ${LINE}/>
        <circle cx="${right}" cy="${y}" r="18" fill="none" ${THIN}/>`;
    }).join('')).join('')}
  `, { cx: 400, cy: 548, rx: 270, ry: 16 }),
};

function dieCut(x, y, fill, kind) {
  const icon =
    kind === 'bear'
      ? `<ellipse cx="${x}" cy="${y + 6}" rx="16" ry="12" fill="${FOREST}"/><circle cx="${x}" cy="${y - 8}" r="10" fill="${FOREST}"/>`
      : kind === 'pine'
        ? pine(x, y + 4, 0.45, FOREST)
        : kind === 'tent'
          ? `<polygon points="${x - 18},${y + 14} ${x},${y - 16} ${x + 18},${y + 14}" fill="${FOREST}" ${THIN}/>`
          : kind === 'arch'
            ? `<path d="M${x - 18} ${y + 12} C${x - 10} ${y - 16} ${x + 10} ${y - 16} ${x + 18} ${y + 12}" fill="${LEATHER}" ${THIN}/>`
            : kind === 'geyser'
              ? `<path d="M${x} ${y + 16} C${x - 4} ${y - 4} ${x + 6} ${y - 18} ${x} ${y - 28}" fill="${CREAM}" ${THIN}/>`
              : kind === 'peak'
                ? mountain(x - 18, y + 14, 36, 28, FOREST)
                : `<circle cx="${x}" cy="${y}" r="12" fill="${SUN}" ${THIN}/>`;
  return `<g>
    <circle cx="${x}" cy="${y}" r="34" fill="${CREAM}" ${LINE}/>
    <circle cx="${x}" cy="${y}" r="26" fill="${fill}" ${THIN}/>
    ${icon}
  </g>`;
}

const hero = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" fill="none">
  ${defs('hero')}
  <rect width="800" height="600" fill="${PAPER}"/>
  <rect width="800" height="600" filter="url(#grain-hero)" opacity="0.55"/>
  <ellipse cx="400" cy="530" rx="290" ry="22" fill="${INK}" opacity="0.12"/>
  <g transform="rotate(-14 230 310)">
    <path d="M70 140 C160 110 250 140 330 168 C300 300 280 400 250 500 C160 470 90 490 50 470 Z" fill="${CREAM}" ${LINE}/>
    <rect x="86" y="168" width="210" height="180" fill="url(#sky-hero)" ${THIN}/>
    ${usaAt(96, 188, 0.42, PINE)}
    <circle cx="140" cy="230" r="7" fill="${GOLD}"/>
    <circle cx="190" cy="252" r="7" fill="${RUST}"/>
    <path d="M100 370 H280 M100 398 H240" ${THIN}/>
  </g>
  <g transform="rotate(8 430 300)">
    <rect x="300" y="120" width="250" height="340" rx="8" fill="${CREAM}" ${LINE}/>
    <rect x="324" y="148" width="202" height="18" rx="3" fill="${GREEN}"/>
    ${stamp(380, 240, -10, RUST, 'JUN 14')}
    ${stamp(470, 290, 12, SKY, 'JUL 02')}
    ${stamp(400, 360, -4, GREEN, 'AUG 21')}
    <path d="M520 140 C548 230 548 340 518 430" stroke="${RUST}" stroke-width="8" fill="none"/>
  </g>
  <rect x="560" y="150" width="130" height="300" rx="40" fill="${PINE}" ${LINE}/>
  <rect x="584" y="122" width="82" height="36" rx="14" fill="${FOREST}" ${LINE}/>
  <rect x="584" y="196" width="82" height="190" rx="18" fill="${GREEN}" ${THIN}/>
  ${pine(625, 300, 0.8, SUN)}
  <g transform="translate(590 250) rotate(-12)">
    <circle r="22" fill="${CREAM}" ${LINE}/>
    <circle r="15" fill="${GOLD}" ${THIN}/>
  </g>
  <g transform="translate(640 330) rotate(10)">
    <circle r="18" fill="${CREAM}" ${LINE}/>
    <circle r="12" fill="${RUST}" ${THIN}/>
  </g>
  <g transform="translate(168 470) rotate(-16)">
    <circle r="36" fill="${CREAM}" ${LINE}/>
    <circle r="26" fill="${LEATHER}" ${THIN}/>
    <circle r="8" fill="${GOLD}" ${THIN}/>
    <path d="M0 -26 V-16 M0 16 V26 M-26 0 H-16 M16 0 H26" stroke="${INK}" stroke-width="2"/>
  </g>
  <g transform="translate(700 470)">
    ${pine(0, 0, 1.1, GREEN)}
    <path d="M-10 50 C20 30 50 50 36 78" fill="${PINE}" ${THIN}/>
  </g>
  <g transform="translate(250 500) rotate(8)">
    <circle r="24" fill="${CREAM}" ${LINE}/>
    <circle r="16" fill="${SKY}" ${THIN}/>
  </g>
</svg>
`;

mkdirSync(OUT, { recursive: true });
mkdirSync(join(ROOT, 'public/shop'), { recursive: true });

let failed = false;
for (const [asin, content] of Object.entries(illustrations)) {
  const file = join(OUT, `${asin}.svg`);
  writeFileSync(file, content);
  const kb = Buffer.byteLength(content) / 1024;
  if (kb > 15) {
    console.warn(`${asin}.svg is ${kb.toFixed(1)} KB`);
    failed = true;
  }
}

writeFileSync(join(ROOT, 'public/shop/hero-flatlay.svg'), hero);
const heroKb = Buffer.byteLength(hero) / 1024;
if (heroKb > 15) {
  console.warn(`hero-flatlay.svg is ${heroKb.toFixed(1)} KB`);
  failed = true;
}

console.log(`Wrote ${Object.keys(illustrations).length} product illustrations and hero flat-lay`);
if (failed) process.exitCode = 1;

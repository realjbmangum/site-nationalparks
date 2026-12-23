/**
 * Original Park Shop SVG illustrations.
 * Generic product depictions only — no seller artwork, publisher logos,
 * or NPS arrowhead. Run: node scripts/generate-shop-illustrations.mjs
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
const LINE_THIN = `stroke="${INK}" stroke-opacity="0.8" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"`;

function svg(body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" fill="none">
  <rect width="800" height="600" fill="${PAPER}"/>
  <ellipse cx="400" cy="492" rx="176" ry="18" fill="${INK}" opacity="0.10"/>
  ${body}
</svg>
`;
}

function pine(x, y, s = 1, fill = GREEN) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-28 12,-8 6,-8 16,10 8,10 18,28 -18,28 -8,10 -16,10 -6,-8 -12,-8" fill="${fill}" ${LINE}/>
    <rect x="-3" y="28" width="6" height="10" fill="${BROWN}" ${LINE_THIN}/>
  </g>`;
}

function mountain(x, y, w, h, fill = PINE) {
  return `<polygon points="${x},${y} ${x + w / 2},${y - h} ${x + w},${y}" fill="${fill}" ${LINE}/>`;
}

function scratchDots(x, y, cols, rows, gap, revealed = []) {
  let out = '';
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x + c * gap;
      const cy = y + r * gap;
      const open = revealed.includes(i);
      out += `<circle cx="${cx}" cy="${cy}" r="7" fill="${open ? GOLD : '#C9C2B2'}" ${LINE_THIN}/>`;
      i++;
    }
  }
  return out;
}

const illustrations = {
  B0CJVHVW7D: svg(`
    <rect x="248" y="92" width="304" height="392" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="268" y="112" width="264" height="168" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(286, 250, 90, 70, PINE)}
    ${mountain(350, 250, 110, 96, GREEN)}
    ${pine(300, 248, 0.7)}
    ${pine(470, 252, 0.85, FOREST)}
    <rect x="268" y="296" width="264" height="156" fill="${CREAM}" ${LINE_THIN}/>
    ${scratchDots(292, 322, 6, 4, 40, [1, 4, 8, 14])}
    <path d="M520 92 L552 124 L520 124 Z" fill="${GOLD}" ${LINE}/>
  `),

  B0CJVHSSMG: svg(`
    <rect x="214" y="86" width="372" height="412" rx="4" fill="${LEATHER}" ${LINE}/>
    <rect x="236" y="108" width="328" height="368" fill="${BROWN}" ${LINE}/>
    <rect x="252" y="124" width="296" height="336" fill="${CREAM}" ${LINE}/>
    <rect x="270" y="142" width="260" height="150" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(286, 268, 88, 64, PINE)}
    ${mountain(352, 268, 108, 90, GREEN)}
    ${pine(468, 270, 0.8, FOREST)}
    ${scratchDots(292, 326, 6, 3, 40, [2, 7, 11])}
    <path d="M300 86 C340 58 460 58 500 86" ${LINE} fill="none"/>
    <circle cx="400" cy="62" r="6" fill="${GOLD}" ${LINE_THIN}/>
  `),

  B07H44M4S4: svg(`
    <g transform="rotate(-8 300 300)">
      <rect x="168" y="128" width="280" height="340" rx="5" fill="${CREAM}" ${LINE}/>
      <path d="M210 250 C230 210 270 200 300 230 C330 200 370 214 392 248 C400 290 370 330 330 338 C290 350 230 330 210 290 Z" fill="${SKY}" ${LINE_THIN}/>
      <circle cx="268" cy="268" r="8" fill="${GOLD}" ${LINE_THIN}/>
      <circle cx="318" cy="292" r="8" fill="#C9C2B2" ${LINE_THIN}/>
      <circle cx="292" cy="312" r="8" fill="${GOLD}" ${LINE_THIN}/>
    </g>
    <g transform="rotate(7 500 300)">
      <rect x="372" y="118" width="250" height="330" rx="5" fill="${CREAM}" ${LINE}/>
      <rect x="392" y="140" width="210" height="120" fill="${PINE}" ${LINE_THIN}/>
      ${mountain(408, 240, 70, 52, GREEN)}
      ${mountain(460, 240, 90, 72, FOREST)}
      ${scratchDots(412, 292, 5, 3, 36, [0, 6, 9])}
    </g>
    <rect x="548" y="392" width="18" height="92" rx="8" fill="${GOLD}" transform="rotate(28 557 438)" ${LINE}/>
    <polygon points="572,478 586,492 560,500" fill="${INK}" opacity="0.8"/>
  `),

  B0F3K13QL6: svg(`
    <rect x="196" y="108" width="408" height="368" rx="10" fill="${LEATHER}" ${LINE}/>
    <rect x="214" y="126" width="372" height="332" rx="6" fill="#C4A574" ${LINE}/>
    <path d="M268 248 C276 214 318 206 348 222 C372 196 430 198 458 224 C500 214 536 236 542 268 C548 304 522 328 492 322 C478 348 430 356 392 340 C350 356 300 340 286 312 C262 304 256 274 268 248 Z" fill="${PINE}" ${LINE}/>
    <path d="M292 268 C310 250 338 252 352 270" fill="none" ${LINE_THIN}/>
    <circle cx="318" cy="268" r="7" fill="${GOLD}" ${LINE_THIN}/>
    <circle cx="392" cy="292" r="7" fill="${RUST}" ${LINE_THIN}/>
    <circle cx="454" cy="258" r="7" fill="${GOLD}" ${LINE_THIN}/>
    <circle cx="360" cy="318" r="7" fill="${CREAM}" ${LINE_THIN}/>
    <rect x="248" y="392" width="304" height="42" rx="4" fill="${CREAM}" ${LINE_THIN}/>
    <path d="M266 413 H400 M266 424 H360" ${LINE_THIN}/>
    <circle cx="318" cy="248" r="5" fill="${RUST}"/>
    <rect x="316" y="214" width="4" height="34" fill="${INK}" opacity="0.8"/>
    <circle cx="454" cy="238" r="5" fill="${GOLD}"/>
    <rect x="452" y="204" width="4" height="34" fill="${INK}" opacity="0.8"/>
  `),

  B08KPWZTFG: svg(`
    <rect x="214" y="108" width="292" height="372" rx="4" fill="#3D4650" ${LINE}/>
    <rect x="232" y="126" width="256" height="148" fill="#5C6B73" ${LINE_THIN}/>
    ${mountain(248, 250, 80, 58, SKY)}
    ${mountain(310, 250, 100, 78, '#8AA0A8')}
    ${pine(430, 252, 0.7, '#D9E2E6')}
    ${scratchDots(252, 304, 5, 4, 42, [3, 8, 12])}
    <rect x="530" y="168" width="54" height="268" rx="26" fill="${LEATHER}" ${LINE}/>
    <ellipse cx="557" cy="168" rx="27" ry="12" fill="${BROWN}" ${LINE}/>
    <ellipse cx="557" cy="436" rx="27" ry="12" fill="${BROWN}" ${LINE}/>
    <rect x="548" y="214" width="18" height="150" rx="4" fill="${GOLD}" ${LINE_THIN}/>
    <rect x="188" y="430" width="16" height="78" rx="7" fill="${SUN}" transform="rotate(-32 196 469)" ${LINE}/>
  `),

  B0BH85NL27: svg(`
    <rect x="168" y="96" width="464" height="392" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="188" y="116" width="424" height="52" fill="${GREEN}" ${LINE_THIN}/>
    <rect x="208" y="132" width="180" height="18" rx="3" fill="${GOLD}"/>
    ${[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((c) => {
        const x = 208 + c * 100;
        const y = 188 + r * 92;
        const fills = [SKY, GOLD, PINE, RUST];
        return `<rect x="${x}" y="${y}" width="84" height="76" rx="4" fill="${fills[(r + c) % 4]}" ${LINE_THIN}/>
          ${mountain(x + 10, y + 58, 34, 26, GREEN)}
          ${pine(x + 58, y + 56, 0.42, FOREST)}`;
      }).join('')
    ).join('')}
  `),

  B09TS55VXG: svg(`
    <rect x="230" y="88" width="340" height="408" rx="5" fill="${CREAM}" ${LINE}/>
    <rect x="250" y="108" width="300" height="44" fill="${FOREST}" ${LINE_THIN}/>
    <circle cx="400" cy="130" r="12" fill="${GOLD}" ${LINE_THIN}/>
    <rect x="268" y="170" width="264" height="200" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(286, 330, 90, 70, PINE)}
    ${mountain(360, 330, 120, 100, GREEN)}
    ${pine(500, 332, 0.75)}
    ${scratchDots(292, 396, 6, 2, 40, [2, 5, 9])}
    <circle cx="548" cy="430" r="28" fill="${LEATHER}" ${LINE}/>
    <circle cx="548" cy="430" r="16" fill="${GOLD}" ${LINE_THIN}/>
  `),

  B0CN61L5CD: svg(`
    <rect x="250" y="168" width="300" height="250" rx="16" fill="${CREAM}" ${LINE}/>
    <rect x="274" y="192" width="252" height="36" rx="6" fill="${GREEN}"/>
    ${[
      [210, 150, GOLD, 18],
      [560, 168, RUST, -12],
      [188, 300, SKY, 22],
      [590, 320, PINE, -18],
      [230, 430, LEATHER, 8],
      [540, 440, SUN, -24],
      [320, 140, GREEN, 6],
      [470, 128, RUST, -8],
    ].map(([x, y, fill, rot]) =>
      `<g transform="translate(${x} ${y}) rotate(${rot})">
        <rect x="-28" y="-22" width="56" height="44" rx="8" fill="${fill}" ${LINE}/>
        ${mountain(-16, 12, 22, 16, FOREST)}
      </g>`
    ).join('')}
    ${pine(400, 330, 1.1)}
  `),

  B0DH86XR8M: svg(`
    <rect x="188" y="92" width="424" height="400" rx="8" fill="${CREAM}" ${LINE}/>
    <rect x="208" y="112" width="384" height="40" fill="${PINE}" ${LINE_THIN}/>
    ${Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 9 }, (_, c) => {
        const cx = 232 + c * 40;
        const cy = 184 + r * 40;
        const fills = [GREEN, GOLD, SKY, RUST, PINE, LEATHER];
        return `<circle cx="${cx}" cy="${cy}" r="15" fill="${fills[(r + c) % 6]}" ${LINE_THIN}/>`;
      }).join('')
    ).join('')}
  `),

  B0G64CWP2H: svg(`
    <g transform="rotate(-16 340 310)">
      <rect x="230" y="150" width="250" height="310" rx="10" fill="${CREAM}" ${LINE}/>
      <circle cx="300" cy="230" r="28" fill="${GOLD}" ${LINE}/>
      <circle cx="390" cy="250" r="28" fill="${SKY}" ${LINE}/>
      <circle cx="320" cy="320" r="28" fill="${PINE}" ${LINE}/>
      <circle cx="410" cy="340" r="28" fill="${RUST}" ${LINE}/>
    </g>
    <g transform="rotate(10 470 300)">
      <rect x="340" y="140" width="250" height="310" rx="10" fill="#F7F1E4" ${LINE}/>
      <circle cx="410" cy="220" r="28" fill="${GREEN}" ${LINE}/>
      <circle cx="500" cy="246" r="28" fill="${SUN}" ${LINE}/>
      <circle cx="430" cy="318" r="28" fill="${LEATHER}" ${LINE}/>
      <circle cx="520" cy="338" r="28" fill="${SKY}" ${LINE}/>
    </g>
    <g transform="translate(560 400) rotate(18)">
      <rect x="-36" y="-28" width="72" height="56" rx="10" fill="${GOLD}" ${LINE}/>
      ${mountain(-18, 16, 24, 18, FOREST)}
    </g>
  `),

  B0CJT4VQ65: svg(`
    <rect x="332" y="118" width="136" height="28" rx="8" fill="${FOREST}" ${LINE}/>
    <rect x="348" y="96" width="104" height="28" rx="10" fill="${GREEN}" ${LINE}/>
    <rect x="318" y="146" width="164" height="320" rx="36" fill="${PINE}" ${LINE}/>
    <rect x="338" y="176" width="124" height="250" rx="20" fill="${GREEN}" ${LINE_THIN}/>
    <path d="M356 220 H444 M356 248 H430 M356 276 H444 M356 304 H418" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
    ${pine(400, 360, 0.7, SUN)}
    <g transform="translate(500 250) rotate(12)">
      <circle r="26" fill="${GOLD}" ${LINE}/>
    </g>
    <g transform="translate(286 310) rotate(-16)">
      <rect x="-24" y="-18" width="48" height="36" rx="8" fill="${SKY}" ${LINE}/>
    </g>
    <g transform="translate(512 360) rotate(8)">
      <circle r="20" fill="${RUST}" ${LINE}/>
    </g>
  `),

  B0CLT6599Q: svg(`
    <path d="M372 108 C372 88 428 88 428 108" ${LINE} fill="none"/>
    <rect x="338" y="108" width="124" height="26" rx="10" fill="${SKY}" ${LINE}/>
    <rect x="322" y="134" width="156" height="330" rx="40" fill="#4F7C8A" ${LINE}/>
    <rect x="342" y="168" width="116" height="250" rx="22" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(356, 300, 50, 40, GREEN)}
    ${mountain(392, 300, 54, 52, FOREST)}
    <g transform="translate(500 220) rotate(-10)">
      <circle r="24" fill="${GOLD}" ${LINE}/>
      ${pine(0, 8, 0.4, FOREST)}
    </g>
    <g transform="translate(286 280) rotate(14)">
      <rect x="-26" y="-20" width="52" height="40" rx="8" fill="${SUN}" ${LINE}/>
    </g>
    <g transform="translate(508 360)">
      <circle r="18" fill="${PINE}" ${LINE}/>
    </g>
  `),

  B0FN7T5SVW: svg(`
    <rect x="300" y="150" width="150" height="300" rx="34" fill="${GREEN}" ${LINE}/>
    <rect x="318" y="178" width="114" height="230" rx="18" fill="${PINE}" ${LINE_THIN}/>
    ${pine(375, 300, 0.85, SUN)}
    <rect x="318" y="118" width="114" height="36" rx="12" fill="${FOREST}" ${LINE}/>
    <rect x="360" y="86" width="16" height="40" rx="6" fill="${SKY}" ${LINE}/>
    <rect x="470" y="168" width="78" height="28" rx="12" fill="${LEATHER}" ${LINE}/>
    <rect x="492" y="148" width="34" height="24" rx="8" fill="${BROWN}" ${LINE}/>
    <rect x="214" y="300" width="78" height="96" rx="8" fill="${CREAM}" ${LINE}/>
    <circle cx="236" cy="328" r="12" fill="${GOLD}" ${LINE_THIN}/>
    <circle cx="268" cy="328" r="12" fill="${SKY}" ${LINE_THIN}/>
    <circle cx="236" cy="364" r="12" fill="${RUST}" ${LINE_THIN}/>
    <circle cx="268" cy="364" r="12" fill="${PINE}" ${LINE_THIN}/>
    <rect x="500" y="320" width="78" height="96" rx="8" fill="${CREAM}" ${LINE}/>
    <circle cx="522" cy="348" r="12" fill="${GREEN}" ${LINE_THIN}/>
    <circle cx="554" cy="348" r="12" fill="${SUN}" ${LINE_THIN}/>
    <circle cx="522" cy="384" r="12" fill="${LEATHER}" ${LINE_THIN}/>
    <circle cx="554" cy="384" r="12" fill="${SKY}" ${LINE_THIN}/>
  `),

  B0BZZTDKPJ: svg(`
    <path d="M188 214 L400 168 L612 214 L612 250 L400 214 L188 250 Z" fill="${BROWN}" ${LINE}/>
    <path d="M188 250 L400 214 L400 470 L188 430 Z" fill="${LEATHER}" ${LINE}/>
    <path d="M612 250 L400 214 L400 470 L612 430 Z" fill="#7A4E34" ${LINE}/>
    <rect x="236" y="268" width="132" height="148" rx="4" fill="${CREAM}" transform="rotate(-6 302 342)" ${LINE}/>
    <rect x="252" y="292" width="100" height="14" fill="${GREEN}"/>
    <path d="M256 328 H340 M256 348 H328 M256 368 H336" ${LINE_THIN}/>
    <rect x="392" y="276" width="128" height="88" rx="3" fill="${GOLD}" transform="rotate(8 456 320)" ${LINE}/>
    <rect x="410" y="298" width="92" height="42" fill="${SKY}" ${LINE_THIN}/>
    <rect x="430" y="360" width="96" height="72" rx="4" fill="${FOREST}" transform="rotate(-5 478 396)" ${LINE}/>
    <circle cx="478" cy="394" r="14" fill="${GOLD}" ${LINE_THIN}/>
  `),

  B0GW7GXRZW: svg(`
    <rect x="188" y="128" width="424" height="328" rx="8" fill="${CREAM}" ${LINE}/>
    <rect x="188" y="128" width="28" height="328" fill="${LEATHER}" ${LINE}/>
    <path d="M400 128 V456" ${LINE}/>
    <path d="M236 176 H372 M236 204 H360 M236 232 H372" ${LINE_THIN}/>
    <rect x="236" y="260" width="18" height="18" rx="3" fill="${GOLD}" ${LINE_THIN}/>
    <rect x="236" y="292" width="18" height="18" rx="3" fill="none" ${LINE_THIN}/>
    <rect x="236" y="324" width="18" height="18" rx="3" fill="${PINE}" ${LINE_THIN}/>
    <rect x="430" y="176" width="140" height="100" rx="4" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(446, 256, 50, 36, GREEN)}
    ${pine(540, 258, 0.5)}
    <circle cx="470" cy="340" r="22" fill="${GOLD}" ${LINE}/>
    <circle cx="530" cy="368" r="18" fill="${RUST}" ${LINE}/>
    <rect x="448" y="392" width="70" height="28" rx="6" fill="${PINE}" ${LINE_THIN}/>
  `),

  B0FD2268ZL: svg(`
    <rect x="268" y="96" width="264" height="392" rx="6" fill="${FOREST}" ${LINE}/>
    <rect x="286" y="114" width="228" height="356" rx="3" fill="${GREEN}" ${LINE}/>
    <rect x="318" y="168" width="164" height="10" rx="3" fill="${GOLD}"/>
    <rect x="338" y="196" width="124" height="8" rx="3" fill="${SUN}" opacity="0.85"/>
    ${mountain(330, 340, 70, 54, PINE)}
    ${mountain(382, 340, 86, 72, '#3E7A4E')}
    ${pine(470, 342, 0.7, SUN)}
    <path d="M400 96 V488" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
    <path d="M400 430 C430 450 430 478 400 488 C370 478 370 450 400 430" fill="${RUST}" ${LINE}/>
  `),

  B0DQ2D4Q5B: svg(`
    <rect x="214" y="168" width="210" height="280" rx="10" fill="${FOREST}" ${LINE}/>
    <rect x="230" y="186" width="178" height="244" rx="6" fill="${GREEN}" ${LINE}/>
    <circle cx="319" cy="268" r="28" fill="${GOLD}" ${LINE}/>
    <rect x="262" y="318" width="114" height="10" rx="3" fill="${SUN}"/>
    <rect x="274" y="342" width="90" height="8" rx="3" fill="${CREAM}" opacity="0.8"/>
    <rect x="448" y="196" width="150" height="200" rx="8" fill="${CREAM}" ${LINE}/>
    <circle cx="486" cy="240" r="16" fill="${GOLD}" ${LINE_THIN}/>
    <circle cx="530" cy="240" r="16" fill="${SKY}" ${LINE_THIN}/>
    <circle cx="574" cy="240" r="16" fill="${PINE}" ${LINE_THIN}/>
    <circle cx="486" cy="292" r="16" fill="${RUST}" ${LINE_THIN}/>
    <circle cx="530" cy="292" r="16" fill="${LEATHER}" ${LINE_THIN}/>
    <circle cx="574" cy="292" r="16" fill="${GREEN}" ${LINE_THIN}/>
    <circle cx="508" cy="344" r="16" fill="${SUN}" ${LINE_THIN}/>
    <circle cx="552" cy="344" r="16" fill="${SKY}" ${LINE_THIN}/>
  `),

  B002ZNDY4O: svg(`
    <rect x="286" y="92" width="228" height="400" rx="12" fill="#243E4A" ${LINE}/>
    <rect x="304" y="112" width="192" height="360" rx="8" fill="#2F5363" ${LINE}/>
    <circle cx="400" cy="230" r="46" fill="none" stroke="${GOLD}" stroke-width="3"/>
    <circle cx="400" cy="230" r="28" fill="${GOLD}" ${LINE_THIN}/>
    <rect x="340" y="300" width="120" height="10" rx="3" fill="${SUN}"/>
    <rect x="356" y="324" width="88" height="8" rx="3" fill="${CREAM}" opacity="0.75"/>
    <circle cx="348" cy="400" r="16" fill="none" stroke="${GOLD}" stroke-opacity="0.9" stroke-width="1.75"/>
    <circle cx="400" cy="412" r="16" fill="none" stroke="${GOLD}" stroke-opacity="0.9" stroke-width="1.75"/>
    <circle cx="452" cy="400" r="16" fill="none" stroke="${GOLD}" stroke-opacity="0.9" stroke-width="1.75"/>
  `),

  '1464262217': svg(`
    <rect x="236" y="118" width="328" height="360" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="236" y="118" width="328" height="120" fill="${SKY}" ${LINE}/>
    ${mountain(260, 220, 90, 64, PINE)}
    ${mountain(330, 220, 120, 86, GREEN)}
    ${pine(500, 222, 0.8, FOREST)}
    <rect x="372" y="96" width="56" height="28" rx="6" fill="${LEATHER}" ${LINE}/>
    <circle cx="400" cy="96" r="8" fill="${GOLD}" ${LINE_THIN}/>
    ${Array.from({ length: 4 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) => {
        const x = 260 + c * 42;
        const y = 262 + r * 46;
        return `<rect x="${x}" y="${y}" width="32" height="32" rx="4" fill="${(r + c) % 5 === 0 ? GOLD : PAPER}" ${LINE_THIN}/>`;
      }).join('')
    ).join('')}
  `),

  '1426220103': svg(`
    <path d="M168 168 C250 148 330 168 400 188 C470 168 550 148 632 168 V430 C550 410 470 430 400 450 C330 430 250 410 168 430 Z" fill="${CREAM}" ${LINE}/>
    <path d="M400 188 V450" ${LINE}/>
    <circle cx="284" cy="246" r="22" fill="${GOLD}" ${LINE}/>
    <path d="M284 224 V210 M262 246 H248 M306 246 H320 M270 228 L260 218 M298 228 L308 218" ${LINE_THIN}/>
    <path d="M230 300 H360 M230 328 H340 M230 356 H350" ${LINE_THIN}/>
    <rect x="236" y="378" width="118" height="28" rx="4" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(450, 292, 70, 50, PINE)}
    ${pine(540, 294, 0.7)}
    <path d="M440 328 H590 M440 356 H560 M440 384 H548" ${LINE_THIN}/>
    <rect x="448" y="400" width="120" height="18" rx="4" fill="${GOLD}" ${LINE_THIN}/>
  `),

  '1426222335': svg(`
    <rect x="292" y="86" width="216" height="412" rx="4" fill="${BROWN}" ${LINE}/>
    <rect x="308" y="102" width="184" height="380" fill="${LEATHER}" ${LINE}/>
    <rect x="292" y="86" width="22" height="412" fill="${FOREST}" ${LINE}/>
    <rect x="338" y="168" width="124" height="12" rx="3" fill="${GOLD}"/>
    <rect x="354" y="196" width="92" height="8" rx="3" fill="${SUN}"/>
    ${mountain(340, 340, 70, 56, GREEN)}
    ${mountain(392, 340, 80, 74, PINE)}
    ${pine(470, 342, 0.65, FOREST)}
    <rect x="338" y="400" width="124" height="8" rx="3" fill="${GOLD}" opacity="0.8"/>
  `),

  '142622057X': svg(`
    <path d="M140 176 C240 150 330 176 400 198 C470 176 560 150 660 176 V430 C560 404 470 430 400 452 C330 430 240 404 140 430 Z" fill="${CREAM}" ${LINE}/>
    <path d="M400 198 V452" ${LINE}/>
    <rect x="176" y="214" width="190" height="170" fill="${SKY}" ${LINE_THIN}/>
    <path d="M196 300 C220 260 250 250 280 280 C310 250 340 262 356 300 C350 340 310 360 270 356 C220 360 190 336 196 300 Z" fill="${PINE}" ${LINE_THIN}/>
    <circle cx="250" cy="300" r="6" fill="${GOLD}"/>
    <circle cx="300" cy="322" r="6" fill="${RUST}"/>
    <rect x="434" y="214" width="190" height="170" fill="${PAPER}" ${LINE_THIN}/>
    ${mountain(450, 340, 70, 54, GREEN)}
    ${mountain(510, 340, 90, 74, PINE)}
    ${pine(590, 342, 0.6)}
    <path d="M176 404 H360 M434 404 H610" ${LINE_THIN}/>
  `),

  B0DVSMHFTP: svg(`
    <g transform="rotate(-6 360 300)">
      <rect x="268" y="108" width="230" height="370" rx="5" fill="${RUST}" ${LINE}/>
      <rect x="286" y="126" width="194" height="334" fill="${CREAM}" ${LINE}/>
      <rect x="286" y="126" width="194" height="88" fill="${GREEN}" ${LINE_THIN}/>
      ${mountain(304, 200, 70, 48, PINE)}
      ${pine(430, 202, 0.55, SUN)}
      <rect x="310" y="240" width="146" height="10" rx="3" fill="${FOREST}"/>
      <path d="M310 276 H450 M310 300 H430 M310 324 H446 M310 348 H418" ${LINE_THIN}/>
    </g>
    <path d="M470 150 C500 210 500 300 468 360" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>
  `),

  '1426221665': svg(`
    <rect x="292" y="128" width="216" height="330" rx="8" fill="${PINE}" ${LINE}/>
    <rect x="308" y="146" width="184" height="294" rx="4" fill="${CREAM}" ${LINE}/>
    <rect x="328" y="168" width="144" height="90" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(340, 240, 54, 40, GREEN)}
    ${pine(430, 242, 0.5)}
    <path d="M328 286 H472 M328 310 H450 M328 334 H464" ${LINE_THIN}/>
    <g transform="rotate(18 520 390)">
      <rect x="468" y="348" width="108" height="78" rx="3" fill="${GOLD}" ${LINE}/>
      <path d="M484 372 H556 M484 390 H540" ${LINE_THIN}/>
      <circle cx="548" cy="404" r="6" fill="${RUST}" ${LINE_THIN}/>
    </g>
  `),

  B0HPT3YHMH: svg(`
    <path d="M400 92 C400 92 400 128 400 128" ${LINE}/>
    <circle cx="400" cy="86" r="8" fill="${GOLD}" ${LINE_THIN}/>
    <path d="M368 128 H432" ${LINE}/>
    <circle cx="400" cy="292" r="148" fill="#C4A574" ${LINE}/>
    <circle cx="400" cy="292" r="124" fill="#D7BC8A" ${LINE}/>
    ${pine(400, 250, 1.15, GREEN)}
    <circle cx="332" cy="300" r="18" fill="${CREAM}" ${LINE_THIN}/>
    <circle cx="400" cy="348" r="18" fill="${CREAM}" ${LINE_THIN}/>
    <circle cx="468" cy="300" r="18" fill="${GOLD}" ${LINE_THIN}/>
    <rect x="352" y="392" width="96" height="16" rx="4" fill="${BROWN}" ${LINE_THIN}/>
  `),

  B0H7T1WRH3: svg(`
    <path d="M400 88 V126" ${LINE}/>
    <circle cx="400" cy="82" r="8" fill="${RUST}" ${LINE_THIN}/>
    <path d="M250 250 C250 150 550 150 550 250 C550 360 470 430 400 448 C330 430 250 360 250 250 Z" fill="#C4A574" ${LINE}/>
    <path d="M286 268 C286 188 514 188 514 268 C500 250 470 300 400 292 C330 300 300 250 286 268 Z" fill="${SKY}" ${LINE_THIN}/>
    ${pine(318, 300, 0.7, FOREST)}
    ${pine(482, 304, 0.75, GREEN)}
    <ellipse cx="404" cy="322" rx="50" ry="26" fill="${BROWN}" ${LINE}/>
    <path d="M356 318 C360 292 384 286 400 300 C414 286 438 292 444 316 C430 312 418 328 400 326 C382 328 368 314 356 318 Z" fill="${LEATHER}" ${LINE}/>
    <circle cx="372" cy="308" r="3.5" fill="${INK}"/>
    <path d="M358 332 L350 348 M372 336 L368 352 M430 336 L436 352 M444 330 L454 346" ${LINE_THIN}/>
    <path d="M400 250 C392 220 408 200 400 176 C416 200 404 224 412 248" fill="${CREAM}" ${LINE_THIN}/>
    <path d="M300 360 H500" ${LINE_THIN}/>
  `),

  B09QY76QRN: svg(`
    ${[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3].map((c) => {
        const x = 196 + c * 108;
        const y = 96 + r * 108;
        const fills = [SKY, GOLD, PINE, RUST, LEATHER, GREEN];
        const fill = fills[(r * 4 + c) % 6];
        return `<rect x="${x}" y="${y}" width="92" height="92" rx="3" fill="${CREAM}" ${LINE}/>
          <rect x="${x + 8}" y="${y + 8}" width="76" height="52" fill="${fill}" ${LINE_THIN}/>
          ${mountain(x + 16, y + 54, 28, 20, FOREST)}`;
      }).join('')
    ).join('')}
  `),

  '144021395X': svg(`
    <rect x="176" y="120" width="448" height="344" rx="8" fill="${LEATHER}" ${LINE}/>
    <rect x="196" y="140" width="408" height="304" rx="4" fill="${CREAM}" ${LINE}/>
    <path d="M400 140 V444" ${LINE}/>
    ${[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => {
        const left = 236 + c * 52;
        const right = 444 + c * 52;
        const y = 196 + r * 78;
        return `<circle cx="${left}" cy="${y}" r="22" fill="${PAPER}" ${LINE}/>
          <circle cx="${left}" cy="${y}" r="14" fill="none" ${LINE_THIN}/>
          <circle cx="${right}" cy="${y}" r="22" fill="${r === 1 && c === 1 ? GOLD : PAPER}" ${LINE}/>
          <circle cx="${right}" cy="${y}" r="14" fill="none" ${LINE_THIN}/>`;
      }).join('')
    ).join('')}
  `),
};

const hero = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" fill="none">
  <rect width="800" height="600" fill="${PAPER}"/>
  <ellipse cx="400" cy="508" rx="250" ry="22" fill="${INK}" opacity="0.10"/>
  <g transform="rotate(-12 250 300)">
    <rect x="118" y="150" width="250" height="310" rx="6" fill="${CREAM}" ${LINE}/>
    <rect x="138" y="172" width="210" height="130" fill="${SKY}" ${LINE_THIN}/>
    ${mountain(154, 280, 70, 52, PINE)}
    ${mountain(210, 280, 90, 72, GREEN)}
    ${pine(300, 282, 0.6, FOREST)}
    ${scratchDots(158, 330, 5, 3, 36, [1, 6, 10])}
  </g>
  <g transform="rotate(8 470 310)">
    <rect x="360" y="168" width="210" height="280" rx="6" fill="${FOREST}" ${LINE}/>
    <rect x="376" y="186" width="178" height="244" rx="3" fill="${GREEN}" ${LINE}/>
    <rect x="404" y="230" width="122" height="8" rx="3" fill="${GOLD}"/>
    ${mountain(400, 340, 60, 46, PINE)}
    ${pine(500, 342, 0.55, SUN)}
    <path d="M465 168 V430" stroke="${GOLD}" stroke-width="5"/>
  </g>
  <rect x="548" y="214" width="92" height="210" rx="28" fill="${PINE}" ${LINE}/>
  <rect x="562" y="196" width="64" height="24" rx="10" fill="${FOREST}" ${LINE}/>
  <rect x="566" y="248" width="56" height="130" rx="12" fill="${GREEN}" ${LINE_THIN}/>
  ${pine(594, 318, 0.55, SUN)}
  <g transform="translate(214 430) rotate(-18)">
    <circle r="28" fill="${GOLD}" ${LINE}/>
    ${mountain(-14, 10, 20, 14, FOREST)}
  </g>
  <g transform="translate(292 456) rotate(12)">
    <rect x="-30" y="-22" width="60" height="44" rx="8" fill="${SKY}" ${LINE}/>
    ${pine(0, 8, 0.4, FOREST)}
  </g>
  <g transform="translate(620 430) rotate(-8)">
    <path d="M-34 -8 L0 -28 L34 -8 L28 24 L-28 24 Z" fill="${RUST}" ${LINE}/>
    ${pine(0, 10, 0.38, CREAM)}
  </g>
  <g transform="translate(668 392) rotate(16)">
    <circle r="22" fill="${LEATHER}" ${LINE}/>
    <circle r="10" fill="${GOLD}" ${LINE_THIN}/>
  </g>
  <g transform="translate(176 392) rotate(-6)">
    <path d="M-30 -6 L0 -24 L30 -6 L24 22 L-24 22 Z" fill="${GREEN}" ${LINE}/>
  </g>
</svg>
`;

mkdirSync(OUT, { recursive: true });
mkdirSync(join(ROOT, 'public/shop'), { recursive: true });

for (const [asin, content] of Object.entries(illustrations)) {
  const file = join(OUT, `${asin}.svg`);
  writeFileSync(file, content);
  const kb = Buffer.byteLength(content) / 1024;
  if (kb > 15) {
    console.warn(`${asin}.svg is ${kb.toFixed(1)} KB`);
  }
}

writeFileSync(join(ROOT, 'public/shop/hero-flatlay.svg'), hero);
console.log(`Wrote ${Object.keys(illustrations).length} product illustrations and hero flat-lay`);

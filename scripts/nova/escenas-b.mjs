// NOVA · escenas 04–05
import { page, coinDisk, sparkle, particulas } from "./base.mjs";
import { robot } from "./robot.mjs";

/* 04 · FUERZA ------------------------------------------------------- */
export function s04() {
  const nova = robot({
    hip: [525, 1038],
    neck: [525, 870],
    armR: { hand: [700, 800], side: -1 },
    armL: { hand: [395, 850], side: -1 },
    legL: { ankle: [420, 1272], toe: [374, 1280], side: 1 },
    legR: { ankle: [660, 1272], toe: [706, 1280], side: -1 },
    eyes: "enfoque",
    bufanda: { side: 1, len: 0.9, lift: 1.2 },
  });

  const chispa = (x, y, r, op = 1) =>
    `<path d="M ${x} ${y - r} L ${x + r * 0.28} ${y - r * 0.28} L ${x + r} ${y} L ${x + r * 0.28} ${y + r * 0.28} L ${x} ${y + r} L ${x - r * 0.28} ${y + r * 0.28} L ${x - r} ${y} L ${x - r * 0.28} ${y - r * 0.28} Z" fill="#ffe6a6" opacity="${op}"/>`;

  const rayos = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + 0.1;
    const r1 = 330 + (i % 2) * 30, r2 = r1 + 90 + (i % 3) * 40;
    return `<line x1="${(530 + Math.cos(a) * r1).toFixed(1)}" y1="${(820 + Math.sin(a) * r1).toFixed(1)}" x2="${(530 + Math.cos(a) * r2).toFixed(1)}" y2="${(820 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffb347" stroke-width="${i % 3 === 0 ? 10 : 5}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.5 : 0.28}"/>`;
  }).join("");

  const pesa = `
  <g transform="translate(700 800) rotate(-28)">
    <ellipse cx="0" cy="0" rx="190" ry="120" fill="#ffbf5e" opacity="0.25" filter="url(#fGlowXL)"/>
    <rect x="-128" y="-15" width="256" height="30" rx="10" fill="url(#gOroSide)" stroke="#0a0b12" stroke-width="7"/>
    <rect x="-74" y="-21" width="152" height="42" rx="10" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="6"/>
    <line x1="-60" y1="-9" x2="60" y2="-9" stroke="#fff8e2" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    <rect x="-146" y="-46" width="30" height="92" rx="14" fill="url(#gOro)" stroke="#0a0b12" stroke-width="7"/>
    <rect x="-126" y="-72" width="58" height="144" rx="24" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="8"/>
    <circle cx="-97" cy="-24" r="16" fill="none" stroke="#7a4a10" stroke-width="5" opacity="0.5"/>
    <rect x="116" y="-46" width="30" height="92" rx="14" fill="url(#gOro)" stroke="#0a0b12" stroke-width="7"/>
    <rect x="68" y="-72" width="58" height="144" rx="24" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="8"/>
    <circle cx="97" cy="-24" r="16" fill="none" stroke="#7a4a10" stroke-width="5" opacity="0.5"/>
    <path d="M -118 -46 Q -98 -60 -76 -52" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
    <path d="M 76 -52 Q 98 -60 118 -46" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
  </g>`;

  const svg = `
  <circle cx="530" cy="810" r="380" fill="#ff9a45" opacity="0.3" filter="url(#fGlowXL)"/>
  <circle cx="530" cy="810" r="250" fill="url(#gSol)" opacity="0.85"/>
  ${rayos}
  <path d="M 0 1296 Q 540 1256 1080 1296 L 1080 1920 L 0 1920 Z" fill="url(#gArena)"/>
  <path d="M 0 1296 Q 540 1256 1080 1296" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.45"/>
  <ellipse cx="540" cy="1292" rx="320" ry="38" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  <ellipse cx="540" cy="1292" rx="250" ry="24" fill="none" stroke="#ffd27a" stroke-width="4" opacity="0.4"/>
  <ellipse cx="540" cy="1292" rx="250" ry="24" fill="none" stroke="#ffd27a" stroke-width="14" opacity="0.28" filter="url(#fGlowS)"/>
  ${pesa}
  ${nova}
  <g>
    ${chispa(770, 682, 30)}${chispa(640, 742, 18)}${chispa(806, 760, 16, 0.85)}${chispa(716, 652, 12, 0.8)}
    <path d="M 742 668 L 786 620 M 772 692 L 826 664 M 660 730 L 626 692" stroke="#ffe6a6" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  </g>
  ${particulas(44, 34, 40, 1040, 130, 1240, "#ffe2b0")}
  ${sparkle(252, 620, 24)}${sparkle(850, 430, 20)}${sparkle(190, 980, 16)}${sparkle(912, 1060, 18)}${sparkle(880, 960, 14)}`;

  page({
    file: "04-fuerza.html",
    kicker: "NOVA 04",
    titulo: "FUERZA",
    sub: "SE ENTRENA CADA DÍA",
    bg: "radial-gradient(ellipse 70% 48% at 50% 44%, #5a1c16 0%, rgba(12,7,9,0) 68%), linear-gradient(180deg,#140a10 0%,#1c0c0c 45%,#08060a 100%)",
    svg: `<defs>
      <linearGradient id="gArena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a12"/><stop offset="0.4" stop-color="#190c0a"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 05 · AHORRO ------------------------------------------------------- */
export function s05() {
  const nova = robot({
    hip: [380, 1000],
    neck: [452, 852],
    armR: { hand: [590, 790], side: 1 },
    armL: { hand: [310, 990], side: 1 },
    legL: { ankle: [310, 1238], toe: [265, 1246], side: 1 },
    legR: { ankle: [438, 1238], toe: [486, 1246], side: -1 },
    eyes: "feliz",
    bufanda: { side: -1, len: 0.9, lift: 0.9 },
  });

  const monedas = [
    [600, 1185, 46], [690, 1195, 48], [775, 1180, 42], [640, 1125, 46], [735, 1118, 44],
    [795, 1110, 34], [588, 1078, 36], [675, 1052, 44], [752, 1036, 34], [690, 985, 36], [612, 1012, 28],
  ].map(([x, y, r]) => coinDisk(x, y, r)).join("");

  const svg = `
  <circle cx="675" cy="880" r="330" fill="#f2b544" opacity="0.24" filter="url(#fGlowXL)"/>
  <circle cx="675" cy="760" r="180" fill="#ffd27a" opacity="0.2" filter="url(#fGlow)"/>
  <path d="M 0 1245 L 1080 1245 L 1080 1920 L 0 1920 Z" fill="url(#gPiso)"/>
  <line x1="0" y1="1245" x2="1080" y2="1245" stroke="#ffd98a" stroke-width="4" opacity="0.4"/>
  <ellipse cx="675" cy="1252" rx="230" ry="20" fill="#ffcf7a" opacity="0.16" filter="url(#fGlowS)"/>
  <clipPath id="clipTar"><rect x="536" y="800" width="278" height="436" rx="50"/></clipPath>
  <rect x="525" y="772" width="300" height="473" rx="58" fill="url(#gVidrio)" stroke="#cfe3f2" stroke-width="7"/>
  <g clip-path="url(#clipTar)">
    <rect x="525" y="960" width="300" height="285" fill="#ffb347" opacity="0.22"/>
    ${monedas}
  </g>
  <rect x="525" y="772" width="300" height="473" rx="58" fill="none" stroke="#e6f3fb" stroke-width="7" opacity="0.85"/>
  <path d="M 556 840 Q 552 990 560 1130" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.28"/>
  <path d="M 566 850 Q 563 910 565 970" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.3"/>
  <path d="M 804 880 Q 810 1010 800 1170" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.14"/>
  <rect x="512" y="752" width="326" height="40" rx="20" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="8"/>
  <rect x="530" y="760" width="290" height="8" rx="4" fill="#fff8e2" opacity="0.55"/>
  <circle cx="675" cy="772" r="36" fill="#ffd27a" opacity="0.3" filter="url(#fGlowS)"/>
  <ellipse cx="380" cy="1248" rx="150" ry="15" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  ${nova}
  <g>
    <line x1="612" y1="806" x2="618" y2="822" stroke="#ffe6a6" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    <line x1="624" y1="852" x2="624" y2="960" stroke="#ffe6a6" stroke-width="5" stroke-linecap="round" opacity="0.3" stroke-dasharray="2 14"/>
    ${coinDisk(618, 850, 34)}
    ${sparkle(640, 800, 20)}${sparkle(700, 742, 26)}${sparkle(760, 726, 16)}${sparkle(560, 730, 14)}
  </g>
  ${particulas(55, 36, 40, 1040, 130, 1200, "#ffe2b0")}
  ${sparkle(250, 620, 20)}${sparkle(880, 560, 22)}${sparkle(210, 1010, 16)}${sparkle(920, 1040, 18)}${sparkle(820, 900, 14)}`;

  page({
    file: "05-ahorro.html",
    kicker: "NOVA 05",
    titulo: "AHORRO",
    sub: "CADA MONEDA CUENTA",
    bg: "radial-gradient(ellipse 66% 48% at 64% 44%, #0f3a3c 0%, rgba(6,10,16,0) 66%), linear-gradient(180deg,#051016 0%,#071018 55%,#05070c 100%)",
    svg: `<defs>
      <linearGradient id="gPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12262e"/><stop offset="0.4" stop-color="#0a1219"/><stop offset="1" stop-color="#05070b"/></linearGradient>
      <linearGradient id="gVidrio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe4ff" stop-opacity="0.22"/><stop offset="0.5" stop-color="#8fc7e8" stop-opacity="0.07"/><stop offset="1" stop-color="#bfe4ff" stop-opacity="0.16"/></linearGradient>
    </defs>${svg}`,
  });
}

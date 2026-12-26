// NOVA · escenas 01–03
import { C, page, coinDisk, sparkle, particulas, rnd } from "./base.mjs";
import { robot } from "./robot.mjs";

/* 01 · CONSTANCIA --------------------------------------------------- */
export function s01() {
  const nova = robot({
    hip: [320, 1050],
    neck: [432, 912],
    armR: { hand: [598, 925], side: 1 },
    armL: { hand: [382, 1050], side: -1 },
    legR: { ankle: [432, 1212], toe: [480, 1220], side: -1 },
    legL: { ankle: [300, 1252], toe: [346, 1260], side: 1 },
    eyes: "enfoque",
    bufanda: { side: -1, len: 1.05, lift: 0.9 },
  });

  const svg = `
  <circle cx="820" cy="520" r="330" fill="#ffbf5e" opacity="0.24" filter="url(#fGlowXL)"/>
  <circle cx="860" cy="560" r="170" fill="url(#gSol)" opacity="0.9"/>
  <path d="M 0 1352 L 1080 1000 L 1080 1920 L 0 1920 Z" fill="url(#gSuelo)"/>
  <line x1="0" y1="1352" x2="1080" y2="1000" stroke="#ffd98a" stroke-width="5" opacity="0.55"/>
  <line x1="0" y1="1352" x2="1080" y2="1000" stroke="#ffd98a" stroke-width="22" opacity="0.3" filter="url(#fGlowS)"/>
  <line x1="965" y1="1038" x2="965" y2="790" stroke="#ffe2a0" stroke-width="8" stroke-linecap="round"/>
  <path d="M 965 792 L 1064 826 L 965 860 Z" fill="url(#gOroV)" stroke="#fff2cf" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="965" cy="784" r="11" fill="#ffe6a6"/>
  <circle cx="754" cy="891" r="195" fill="url(#gOroSide)" stroke="#0a0b12" stroke-width="8"/>
  <circle cx="754" cy="891" r="180" fill="none" stroke="#5c360c" stroke-width="5" opacity="0.5" stroke-dasharray="6 14"/>
  ${coinDisk(725, 905, 195)}
  <ellipse cx="725" cy="1112" rx="170" ry="16" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  <ellipse cx="372" cy="1258" rx="132" ry="14" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  ${nova}
  <g fill="#ffe6a6" opacity="0.85">
    <circle cx="596" cy="906" r="6"/><circle cx="571" cy="884" r="4"/><circle cx="615" cy="872" r="3.5"/>
    <circle cx="268" cy="1236" r="6" opacity="0.7"/><circle cx="232" cy="1268" r="4" opacity="0.55"/>
    <circle cx="470" cy="1198" r="5" opacity="0.65"/><circle cx="498" cy="1222" r="3.5" opacity="0.5"/>
  </g>
  ${particulas(11, 40, 40, 1040, 140, 1300, "#ffe2b0")}
  ${sparkle(560, 760, 26)}${sparkle(920, 700, 20)}${sparkle(680, 620, 16)}${sparkle(250, 800, 18)}${sparkle(870, 1140, 16)}${sparkle(150, 1090, 14)}`;

  page({
    file: "01-constancia.html",
    kicker: "NOVA 01",
    titulo: "CONSTANCIA",
    sub: "CADA DÍA, UN EMPUJÓN MÁS",
    bg: "radial-gradient(ellipse 70% 50% at 80% 28%, #4a3110 0%, rgba(10,10,15,0) 64%), linear-gradient(180deg,#080910 0%,#0a0907 55%,#080604 100%)",
    svg: `<defs>
      <linearGradient id="gSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a0c"/><stop offset="0.35" stop-color="#150e09"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 02 · DISCIPLINA --------------------------------------------------- */
export function s02() {
  const nova = robot({
    hip: [540, 1014],
    neck: [540, 846],
    armL: { hand: [416, 1018], side: 1 },
    armR: { hand: [664, 1018], side: -1 },
    legL: { ankle: [508, 1088], toe: [562, 1092], side: 1 },
    legR: { ankle: [572, 1088], toe: [518, 1092], side: -1 },
    eyes: "cerrado",
    bufanda: { side: -1, len: 0.95, lift: 0.8 },
  });

  const rayos = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2 + 0.12;
    const r1 = 270 + (i % 2) * 26;
    const r2 = r1 + 70 + (i % 3) * 26;
    return `<line x1="${(540 + Math.cos(a) * r1).toFixed(1)}" y1="${(895 + Math.sin(a) * r1).toFixed(1)}" x2="${(540 + Math.cos(a) * r2).toFixed(1)}" y2="${(895 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 8 : 4}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.5 : 0.3}"/>`;
  }).join("");

  const shards = [
    [250, 760, 16, 0.7], [836, 690, 20, 0.8], [176, 1030, 12, 0.6], [884, 1090, 14, 0.7],
    [736, 520, 11, 0.6], [340, 540, 13, 0.65], [650, 1210, 10, 0.5], [420, 1180, 9, 0.45],
  ].map(([x, y, r, op]) => `<path d="M ${x} ${y - r} L ${x + r * 0.62} ${y} L ${x} ${y + r} L ${x - r * 0.62} ${y} Z" fill="url(#gOroV)" opacity="${op}"/>`).join("");

  const svg = `
  <circle cx="540" cy="890" r="390" fill="#f2b544" opacity="0.26" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="540" cy="895" r="252" fill="none" stroke="#ffd27a" stroke-width="4" opacity="0.42"/>
  <circle cx="540" cy="895" r="252" fill="none" stroke="#ffd27a" stroke-width="16" opacity="0.2" filter="url(#fGlowS)"/>
  <circle cx="540" cy="895" r="348" fill="none" stroke="#ffd27a" stroke-width="3" opacity="0.26" stroke-dasharray="4 20" stroke-linecap="round"/>
  <circle cx="540" cy="895" r="440" fill="none" stroke="#ffd27a" stroke-width="3" opacity="0.15"/>
  <ellipse cx="540" cy="1268" rx="250" ry="28" fill="rgba(0,0,0,0.6)" filter="url(#fSombra)"/>
  <ellipse cx="540" cy="1268" rx="190" ry="18" fill="#ffcf7a" opacity="0.22" filter="url(#fGlowS)"/>
  <ellipse cx="540" cy="1146" rx="214" ry="26" fill="none" stroke="#ffd27a" stroke-width="4" opacity="0.35"/>
  <ellipse cx="540" cy="1146" rx="214" ry="26" fill="none" stroke="#ffd27a" stroke-width="14" opacity="0.25" filter="url(#fGlowS)"/>
  ${shards}
  ${nova}
  ${particulas(22, 46, 40, 1040, 130, 1300, "#ffe6b0")}
  ${sparkle(540, 610, 28)}${sparkle(298, 640, 20)}${sparkle(800, 640, 18)}${sparkle(238, 900, 16)}${sparkle(846, 880, 18)}${sparkle(700, 1180, 14)}`;

  page({
    file: "02-disciplina.html",
    kicker: "NOVA 02",
    titulo: "DISCIPLINA",
    sub: "LO QUE HACES CUANDO NADIE MIRA",
    bg: "radial-gradient(ellipse 62% 46% at 50% 47%, #4a3614 0%, rgba(10,10,16,0) 66%), linear-gradient(180deg,#0a0916 0%,#07060d 100%)",
    svg,
  });
}

/* 03 · CURIOSIDAD --------------------------------------------------- */
export function s03() {
  const nova = robot({
    hip: [385, 1045],
    neck: [435, 890],
    armR: { hand: [578, 811], side: 1 },
    armL: { hand: [505, 845], side: 1 },
    legR: { ankle: [430, 1256], toe: [476, 1264], side: -1 },
    legL: { ankle: [344, 1258], toe: [390, 1266], side: 1 },
    eyes: "feliz",
    bufanda: { side: -1, len: 1, lift: 0.85 },
  });

  const estrellas = Array.from({ length: 90 }, (_, i) => {
    const r = rnd(300 + i);
    const x = 30 + r() * 1020, y = 110 + r() * 1000;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.9 + r() * 2.2).toFixed(1)}" fill="#fff3d6" opacity="${(0.25 + r() * 0.65).toFixed(2)}"/>`;
  }).join("");

  const tuboN = [-161 / 323, -280 / 323];
  const banda = (t) => {
    const x = 535 + 280 * t, y = 836 - 161 * t;
    const nx = Math.abs(tuboN[0]) * 0 + (-tuboN[0] === 0 ? 0 : 0.498);
    const px = -0.498, py = -0.867;
    return `<line x1="${(x - px * 34).toFixed(1)}" y1="${(y - py * 34).toFixed(1)}" x2="${(x + px * 34).toFixed(1)}" y2="${(y + py * 34).toFixed(1)}" stroke="#0a0b12" stroke-width="26" stroke-linecap="round"/><line x1="${(x - px * 34).toFixed(1)}" y1="${(y - py * 34).toFixed(1)}" x2="${(x + px * 34).toFixed(1)}" y2="${(y + py * 34).toFixed(1)}" stroke="#f2b544" stroke-width="15" stroke-linecap="round"/><line x1="${(x - px * 34).toFixed(1)}" y1="${(y - py * 34).toFixed(1)}" x2="${(x + px * 34).toFixed(1)}" y2="${(y + py * 34).toFixed(1)}" stroke="#ffe9b8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`;
  };

  const svg = `
  ${estrellas}
  <circle cx="800" cy="360" r="230" fill="#ffbf5e" opacity="0.16" filter="url(#fGlowXL)"/>
  <g transform="rotate(-22 800 360)">
    <ellipse cx="800" cy="360" rx="188" ry="44" fill="none" stroke="#0c0a10" stroke-width="30" opacity="0.7"/>
    <ellipse cx="800" cy="360" rx="188" ry="44" fill="none" stroke="url(#gOroV)" stroke-width="16"/>
    <ellipse cx="800" cy="360" rx="150" ry="32" fill="none" stroke="#ffe9b8" stroke-width="5" opacity="0.6"/>
  </g>
  <circle cx="800" cy="360" r="104" fill="url(#gPlaneta)" stroke="#fff6dd" stroke-width="6"/>
  <path d="M 728 318 Q 780 270 852 300" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0.35"/>
  <ellipse cx="760" cy="410" rx="42" ry="14" fill="#c27a22" opacity="0.35"/>
  <ellipse cx="836" cy="330" rx="26" ry="10" fill="#c27a22" opacity="0.3"/>
  <path d="M 196 392 A 82 82 0 1 0 196 556 A 64 64 0 1 1 196 392 Z" fill="url(#gOroV)" opacity="0.95"/>
  <circle cx="230" cy="380" r="150" fill="#ffcf7a" opacity="0.14" filter="url(#fGlowXL)"/>
  <path d="M 0 1300 Q 300 1240 620 1270 Q 860 1290 1080 1240 L 1080 1920 L 0 1920 Z" fill="url(#gColina)"/>
  <path d="M 0 1300 Q 300 1240 620 1270 Q 860 1290 1080 1240" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  <g>
    <line x1="585" y1="1262" x2="672" y2="762" stroke="#0a0b12" stroke-width="20" stroke-linecap="round"/>
    <line x1="585" y1="1262" x2="672" y2="762" stroke="#2b3650" stroke-width="11" stroke-linecap="round"/>
    <line x1="750" y1="1255" x2="676" y2="762" stroke="#0a0b12" stroke-width="20" stroke-linecap="round"/>
    <line x1="750" y1="1255" x2="676" y2="762" stroke="#2b3650" stroke-width="11" stroke-linecap="round"/>
    <line x1="672" y1="1228" x2="676" y2="762" stroke="#0a0b12" stroke-width="18" stroke-linecap="round"/>
    <line x1="672" y1="1228" x2="676" y2="762" stroke="#1f283c" stroke-width="9" stroke-linecap="round"/>
  </g>
  <line x1="535" y1="836" x2="815" y2="675" stroke="#0a0b12" stroke-width="76" stroke-linecap="round"/>
  <line x1="535" y1="836" x2="815" y2="675" stroke="url(#gTubo)" stroke-width="58" stroke-linecap="round"/>
  <line x1="550" y1="820" x2="792" y2="681" stroke="#a9c0e2" stroke-width="11" stroke-linecap="round" opacity="0.35"/>
  ${banda(0.14)}${banda(0.52)}${banda(0.86)}
  <line x1="500" y1="856" x2="540" y2="833" stroke="#0a0b12" stroke-width="46" stroke-linecap="round"/>
  <line x1="500" y1="856" x2="540" y2="833" stroke="#3a4a68" stroke-width="30" stroke-linecap="round"/>
  <line x1="508" y1="847" x2="514" y2="843" stroke="#f2b544" stroke-width="34" stroke-linecap="round"/>
  <circle cx="815" cy="675" r="52" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="8"/>
  <circle cx="815" cy="675" r="35" fill="#0a1220"/>
  <path d="M 794 668 A 24 24 0 0 1 818 650" fill="none" stroke="#9fd8ff" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
  <circle cx="675" cy="757" r="22" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="6"/>
  <ellipse cx="516" cy="1130" rx="0" ry="0" fill="none"/>
  ${nova}
  ${particulas(33, 30, 40, 1040, 140, 1200, "#ffe6b0")}
  ${sparkle(628, 420, 26)}${sparkle(920, 250, 20)}${sparkle(700, 250, 14)}${sparkle(360, 330, 16)}${sparkle(940, 560, 18)}${sparkle(120, 700, 14)}`;

  page({
    file: "03-curiosidad.html",
    kicker: "NOVA 03",
    titulo: "CURIOSIDAD",
    sub: "NUNCA DEJES DE PREGUNTAR",
    bg: "radial-gradient(ellipse 70% 46% at 70% 24%, #1c2c55 0%, rgba(6,8,18,0) 64%), linear-gradient(180deg,#05070f 0%,#070b18 55%,#05060c 100%)",
    svg: `<defs>
      <radialGradient id="gPlaneta" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#fffaf0"/><stop offset="0.42" stop-color="#ffd27a"/><stop offset="0.8" stop-color="#e59633"/><stop offset="1" stop-color="#a8611a"/></radialGradient>
      <linearGradient id="gColina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161a2a"/><stop offset="0.4" stop-color="#0c0f1a"/><stop offset="1" stop-color="#05060b"/></linearGradient>
      <linearGradient id="gTubo" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#41527a"/><stop offset="0.5" stop-color="#2a3652"/><stop offset="1" stop-color="#141b2c"/></linearGradient>
    </defs>${svg}`,
  });
}

// Escenas 06–10 del pack de personajes.
import { C, coinDisk, hero, page, particulas, rnd, sparkle } from "./base.mjs";

/* 06 · SIEMBRA ------------------------------------------------------ */
export function s06() {
  const gotas = Array.from({ length: 11 }, (_, i) => {
    const t = 0.08 + i * 0.085;
    const x = (1 - t) ** 2 * 712 + 2 * (1 - t) * t * 792 + t ** 2 * 750;
    const y = (1 - t) ** 2 * 1112 + 2 * (1 - t) * t * 1180 + t ** 2 * 1392;
    const r = 4.5 + 3.5 * Math.sin(Math.PI * t);
    return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * 1.35).toFixed(1)}" fill="#bfe4ff" opacity="0.85"/>`;
  }).join("");

  const heroSvg = hero({
    hip: [330, 1160],
    neck: [352, 962],
    armF: { hand: [508, 1030], side: 1 },
    armB: { hand: [468, 1085], side: 1 },
    legF: { ankle: [400, 1400], toe: [446, 1408], side: -1 },
    legB: { ankle: [270, 1400], toe: [226, 1408], side: 1 },
    shadow: [335, 1416, 124, 15],
  });

  const svg = `
  <circle cx="742" cy="800" r="330" fill="#f2b544" opacity="0.26" filter="url(#fGlowXL)"/>
  <ellipse cx="640" cy="1408" rx="470" ry="62" fill="#1a110a"/>
  <ellipse cx="700" cy="1402" rx="230" ry="34" fill="#33200f"/>
  <g>
    <path d="M 700 1396 C 714 1260 706 1140 716 1000 L 774 1000 C 766 1140 786 1260 802 1396 Z" fill="url(#gTronco)"/>
    <path d="M 724 1380 C 732 1250 728 1140 734 1020" fill="none" stroke="#c98a3a" stroke-width="9" opacity="0.45" stroke-linecap="round"/>
    <line x1="742" y1="1050" x2="636" y2="920" stroke="#6b3f16" stroke-width="26" stroke-linecap="round"/>
    <line x1="752" y1="1030" x2="862" y2="925" stroke="#6b3f16" stroke-width="24" stroke-linecap="round"/>
    <line x1="744" y1="1000" x2="746" y2="880" stroke="#6b3f16" stroke-width="22" stroke-linecap="round"/>
  </g>
  <g>
    <circle cx="602" cy="884" r="128" fill="url(#gCopa)"/>
    <circle cx="888" cy="862" r="132" fill="url(#gCopa)"/>
    <circle cx="690" cy="690" r="118" fill="url(#gCopa)"/>
    <circle cx="852" cy="700" r="112" fill="url(#gCopa)"/>
    <circle cx="744" cy="800" r="198" fill="url(#gCopa)"/>
    <g fill="none" stroke="#fff3cf" stroke-width="7" stroke-linecap="round" opacity="0.4">
      <path d="M 606 742 q 42 -34 86 -10"/>
      <path d="M 782 676 q 44 -26 84 4"/>
      <path d="M 640 846 q 36 -28 76 -12"/>
      <path d="M 832 820 q 38 -22 72 2"/>
    </g>
  </g>
  ${coinDisk(646, 766, 36)}
  ${coinDisk(806, 688, 32)}
  ${coinDisk(890, 812, 35)}
  ${coinDisk(612, 902, 29)}
  ${coinDisk(758, 892, 37)}
  ${coinDisk(706, 638, 30)}
  ${heroSvg}
  <g filter="url(#fHero)">
    <path d="M 528 1008 C 532 960 594 960 598 1008" fill="none" stroke="#ffe6a6" stroke-width="10" stroke-linecap="round"/>
    <rect x="505" y="1004" width="118" height="86" rx="18" fill="url(#gOroV)" stroke="#fff2cf" stroke-width="6"/>
    <rect x="520" y="1018" width="18" height="50" rx="9" fill="#fff" opacity="0.35"/>
    <line x1="618" y1="1062" x2="704" y2="1104" stroke="#f2b544" stroke-width="18" stroke-linecap="round"/>
    <line x1="618" y1="1062" x2="704" y2="1104" stroke="#ffe9b8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    <circle cx="708" cy="1106" r="15" fill="#ffe6a6" stroke="#c98a3a" stroke-width="4"/>
  </g>
  ${gotas}
  ${particulas(66, 44, 40, 1040, 140, 1360, "#ffe2a0")}
  ${sparkle(926, 640, 24)}${sparkle(540, 700, 20)}${sparkle(960, 980, 18)}${sparkle(470, 880, 15)}${sparkle(660, 560, 16)}`;

  page({
    file: "06-siembra.html",
    kicker: "PERSONAJE 06",
    titulo: "SIEMBRA",
    sub: "LO QUE CUIDAS, CRECE",
    bg: "radial-gradient(ellipse 62% 50% at 68% 44%, #3f3312 0%, rgba(8,10,8,0) 64%), linear-gradient(180deg,#070b09 0%,#05060a 100%)",
    svg: `<defs>
      <radialGradient id="gCopa" cx="0.4" cy="0.3" r="0.75"><stop offset="0" stop-color="#fff3c8"/><stop offset="0.38" stop-color="#f8c455"/><stop offset="0.76" stop-color="#d18c25"/><stop offset="1" stop-color="#8f5212"/></radialGradient>
      <linearGradient id="gTronco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5624"/><stop offset="0.55" stop-color="#5c3616"/><stop offset="1" stop-color="#2e1a0b"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 07 · LA PUERTA ---------------------------------------------------- */
export function s07() {
  const heroSvg = hero({
    hip: [548, 1072],
    neck: [544, 872],
    armF: { hand: [355, 985], side: 1 },
    armB: { hand: [610, 1080], side: 1 },
    legF: { ankle: [604, 1272], toe: [648, 1280], side: -1 },
    legB: { ankle: [498, 1278], toe: [454, 1286], side: -1 },
  });

  const rayos = Array.from({ length: 12 }, (_, i) => {
    const a = -Math.PI + (i / 11) * Math.PI;
    const r1 = 200;
    const r2 = 760;
    const x1 = 540 + Math.cos(a) * r1;
    const y1 = 660 + Math.sin(a) * r1;
    const x2 = 540 + Math.cos(a) * r2;
    const y2 = 660 + Math.sin(a) * r2;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ffe2a0" stroke-width="${i % 3 === 0 ? 6 : 3}" opacity="${i % 2 === 0 ? 0.22 : 0.12}"/>`;
  }).join("");

  const svg = `
  <circle cx="540" cy="780" r="330" fill="#ffe2a0" opacity="0.38" filter="url(#fGlowXL)"/>
  ${rayos}
  <polygon points="378,1290 702,1290 1030,1480 50,1480" fill="url(#gRayo)" opacity="0.4"/>
  <path d="M 340 1290 L 340 600 A 200 200 0 0 1 740 600 L 740 1290 Z" fill="url(#gMarco)" stroke="#ffe9b8" stroke-width="8"/>
  <path d="M 362 1290 L 362 604 A 178 178 0 0 1 718 604 L 718 1290 Z" fill="none" stroke="#8a5312" stroke-width="5" opacity="0.65"/>
  <path d="M 378 1290 L 378 600 A 162 162 0 0 1 702 600 L 702 1290 Z" fill="url(#gPuerta)"/>
  <path d="M 430 1290 L 430 640 A 110 110 0 0 1 650 640 L 650 1290 Z" fill="#fffef8" opacity="0.55" filter="url(#fGlowS)"/>
  <g fill="#ffe9b8" opacity="0.9">
    <circle cx="358" cy="760" r="7"/><circle cx="358" cy="900" r="7"/><circle cx="358" cy="1040" r="7"/><circle cx="358" cy="1180" r="7"/>
    <circle cx="722" cy="760" r="7"/><circle cx="722" cy="900" r="7"/><circle cx="722" cy="1040" r="7"/><circle cx="722" cy="1180" r="7"/>
  </g>
  <g transform="rotate(45 540 420)"><rect x="520" y="400" width="40" height="40" rx="6" fill="url(#gOroV)" stroke="#fff2cf" stroke-width="4"/></g>
  <path d="M 378 1290 L 378 470 L 246 540 L 246 1360 Z" fill="url(#gOro)" stroke="#fff2cf" stroke-width="7" stroke-linejoin="round"/>
  <path d="M 356 600 L 356 1280 L 284 1320 L 284 630 Z" fill="none" stroke="#8a5312" stroke-width="6" opacity="0.55"/>
  <path d="M 356 820 L 356 1040 L 284 1060 L 284 840 Z" fill="#fff" opacity="0.18"/>
  <g>
    <rect x="300" y="1290" width="480" height="34" rx="10" fill="#2a1c0e" stroke="#ffd98a" stroke-width="2" opacity="0.95"/>
    <rect x="258" y="1324" width="564" height="36" rx="10" fill="#1e140b" stroke="#ffd98a" stroke-width="2" opacity="0.8"/>
    <rect x="210" y="1360" width="660" height="40" rx="10" fill="#140d07"/>
  </g>
  ${heroSvg}
  ${particulas(77, 48, 30, 1050, 120, 1380, "#ffe6b0")}
  ${sparkle(650, 520, 28)}${sparkle(410, 520, 22)}${sparkle(600, 760, 18)}${sparkle(740, 1080, 20)}${sparkle(300, 1130, 16)}${sparkle(840, 660, 18)}`;

  page({
    file: "07-la-puerta.html",
    kicker: "PERSONAJE 07",
    titulo: "LA PUERTA",
    sub: "ÁBRELA TÚ",
    bg: "radial-gradient(ellipse 58% 48% at 50% 40%, #5a3d14 0%, rgba(6,6,12,0) 68%), linear-gradient(180deg,#06070f 0%,#05050a 100%)",
    svg: `<defs>
      <linearGradient id="gMarco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0"/><stop offset="0.5" stop-color="#e6a63a"/><stop offset="1" stop-color="#9c6218"/></linearGradient>
      <linearGradient id="gPuerta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="#fff5d8"/><stop offset="1" stop-color="#ffd578"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 08 · EQUILIBRIO --------------------------------------------------- */
export function s08() {
  const heroSvg = hero({
    hip: [540, 770],
    neck: [538, 566],
    armF: { hand: [716, 608], side: 1 },
    armB: { hand: [352, 647], side: -1 },
    legF: { ankle: [585, 986], toe: [630, 994], side: 1 },
    legB: { ankle: [498, 988], toe: [452, 996], side: -1 },
  });

  const r = rnd(88);
  const colores = ["#ffd27a", "#6ee7d0", "#ff9a7a", "#9fc4ff", "#ffe6a6"];
  const bokeh = Array.from({ length: 26 }, (_, i) => {
    const x = 40 + r() * 1000;
    const y = 1210 + r() * 230;
    const rad = 8 + r() * 20;
    const c = colores[Math.floor(r() * colores.length)];
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(0)}" fill="${c}" opacity="${(0.25 + r() * 0.35).toFixed(2)}" filter="url(#fBokeh)"/>`;
  }).join("");

  const skyline = Array.from({ length: 14 }, (_, i) => {
    const w = 54 + Math.floor(r() * 60);
    const x = i * 82 - 20;
    const h = 70 + Math.floor(r() * 150);
    return `<rect x="${x}" y="${1440 - h}" width="${w}" height="${h}" fill="#081019" opacity="0.9"/>`;
  }).join("");

  const svg = `
  <circle cx="540" cy="800" r="360" fill="#3a86a8" opacity="0.16" filter="url(#fGlowXL)"/>
  ${skyline}
  ${bokeh}
  <path d="M -20 930 Q 540 1080 1100 930" fill="none" stroke="#ffe2a0" stroke-width="18" opacity="0.16" filter="url(#fGlowS)"/>
  <path d="M -20 930 Q 540 1080 1100 930" fill="none" stroke="#e6dcc4" stroke-width="6" stroke-linecap="round"/>
  ${heroSvg}
  <g filter="url(#fHero)">
    <line x1="190" y1="669" x2="888" y2="590" stroke="#f2b544" stroke-width="13" stroke-linecap="round"/>
    <line x1="190" y1="669" x2="888" y2="590" stroke="#fff2c8" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
  </g>
  ${coinDisk(190, 669, 46)}
  <g filter="url(#fHero)">
    <polygon points="858,548 918,548 888,592" fill="url(#gOroV)" stroke="#fff2cf" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="858,632 918,632 888,588" fill="url(#gOroV)" stroke="#fff2cf" stroke-width="4" stroke-linejoin="round"/>
    <rect x="850" y="538" width="76" height="12" rx="6" fill="#ffe6a6"/>
    <rect x="850" y="630" width="76" height="12" rx="6" fill="#ffe6a6"/>
    <path d="M 878 600 L 884 612 L 890 600 Z" fill="#fff8e2" opacity="0.85"/>
  </g>
  ${particulas(88, 50, 30, 1050, 130, 1200, "#ffe9c0")}
  ${sparkle(220, 560, 20)}${sparkle(850, 470, 16)}${sparkle(660, 740, 14)}${sparkle(140, 900, 14)}`;

  page({
    file: "08-equilibrio.html",
    kicker: "PERSONAJE 08",
    titulo: "EQUILIBRIO",
    sub: "NI DEUDAS NI EXCESOS",
    bg: "radial-gradient(ellipse 80% 40% at 50% 78%, #0d2a3a 0%, rgba(6,10,18,0) 70%), linear-gradient(180deg,#04070f 0%,#071019 55%,#04060b 100%)",
    svg,
  });
}

/* 09 · AVANZA ------------------------------------------------------- */
export function s09() {
  const heroSvg = hero({
    hip: [500, 1010],
    neck: [628, 842],
    armF: { hand: [778, 812], side: 1 },
    armB: { hand: [432, 962], side: 1 },
    legF: { ankle: [742, 1090], toe: [790, 1104], side: -1 },
    legB: { ankle: [300, 1220], toe: [252, 1248], side: 1 },
    shadow: [360, 1246, 96, 12],
  });

  const pista = [
    [-40, 80], [230, 300], [420, 520], [610, 740], [800, 960], [1020, 1130],
  ].map(([x1, x2]) => `<line x1="560" y1="1120" x2="${x2}" y2="1560" stroke="#ffd27a" stroke-width="${x2 === 200 || x2 === 740 ? 9 : 5}" opacity="0.5"/>`).join("");

  const lineasVel = [
    [40, 430, 860, 8, 0.5], [20, 330, 950, 13, 0.75], [70, 300, 1010, 6, 0.45],
    [30, 280, 1100, 10, 0.6], [90, 340, 1210, 7, 0.5], [50, 250, 1310, 9, 0.4],
  ].map(([x1, x2, y, w, op]) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#ffe9c0" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`).join("");

  const svg = `
  <circle cx="560" cy="1000" r="380" fill="#ffb347" opacity="0.34" filter="url(#fGlowXL)"/>
  <circle cx="560" cy="1010" r="330" fill="url(#gSol)"/>
  <g fill="#2a0f18" opacity="0.82">
    <rect x="200" y="1012" width="720" height="12"/>
    <rect x="220" y="1054" width="680" height="18"/>
    <rect x="250" y="1108" width="620" height="24"/>
    <rect x="290" y="1174" width="540" height="32"/>
  </g>
  <polygon points="0,1180 1080,1180 1080,1560 0,1560" fill="url(#gPista)"/>
  ${pista}
  <g stroke="#ffe9c0" stroke-width="4" opacity="0.22" stroke-linecap="round">
    <line x1="80" y1="1320" x2="240" y2="1320"/><line x1="760" y1="1320" x2="980" y2="1320"/>
    <line x1="40" y1="1420" x2="220" y2="1420"/><line x1="820" y1="1420" x2="1040" y2="1420"/>
  </g>
  ${lineasVel}
  ${heroSvg}
  <g fill="#ffe6a6">
    <circle cx="286" cy="1236" r="6" opacity="0.85"/><circle cx="244" cy="1206" r="4" opacity="0.7"/>
    <circle cx="320" cy="1262" r="5" opacity="0.6"/><circle cx="640" cy="1250" r="5" opacity="0.6"/>
    <circle cx="668" cy="1272" r="3.5" opacity="0.5"/>
  </g>
  ${particulas(99, 34, 40, 1040, 140, 1300, "#ffe2b0")}
  ${sparkle(820, 720, 22)}${sparkle(760, 1140, 18)}${sparkle(300, 760, 18)}${sparkle(880, 960, 16)}${sparkle(190, 1120, 16)}`;

  page({
    file: "09-avanza.html",
    kicker: "PERSONAJE 09",
    titulo: "AVANZA",
    sub: "EL QUE NO SE DETIENE, LLEGA",
    bg: "radial-gradient(ellipse 75% 42% at 50% 52%, #ffb347 0%, #c4492a 28%, rgba(30,10,14,0) 62%), linear-gradient(180deg,#1a0c1e 0%,#3a1320 35%,#12080c 75%,#05060a 100%)",
    svg: `<defs><linearGradient id="gPista" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a0c"/><stop offset="1" stop-color="#12080a"/></linearGradient></defs>${svg}`,
  });
}

/* 10 · MENTOR ------------------------------------------------------- */
export function s10() {
  const mentor = hero({
    hip: [790, 700],
    neck: [688, 548],
    armF: { hand: [650, 770], side: 1 },
    armB: { hand: [905, 612], side: -1 },
    legF: { ankle: [835, 1000], toe: [888, 1008], side: -1 },
    legB: { ankle: [738, 1000], toe: [692, 1008], side: 1 },
    shadow: [788, 1012, 132, 14],
  });

  const escalador = hero({
    hip: [455, 1070],
    neck: [500, 875],
    armF: { hand: [650, 770], side: 1 },
    armB: { hand: [372, 992], side: 1 },
    legF: { ankle: [530, 1390], toe: [578, 1398], side: -1 },
    legB: { ankle: [385, 1390], toe: [340, 1398], side: 1 },
    shadow: [460, 1404, 150, 15],
  });

  const svg = `
  <circle cx="190" cy="580" r="300" fill="#ffbf5e" opacity="0.3" filter="url(#fGlowXL)"/>
  <circle cx="190" cy="580" r="112" fill="url(#gSol)" opacity="0.95"/>
  <path d="M 0 1120 L 170 990 L 310 1080 L 470 968 L 600 1110 L 600 1560 L 0 1560 Z" fill="#1b1218" opacity="0.85"/>
  <path d="M 0 1300 L 140 1180 L 280 1300 L 400 1220 L 520 1320 L 520 1560 L 0 1560 Z" fill="#0d0a10" opacity="0.9"/>
  <ellipse cx="300" cy="1420" rx="360" ry="70" fill="#0a080c"/>
  <path d="M 0 1396 L 640 1396 L 640 1560 L 0 1560 Z" fill="#17110c"/>
  <path d="M 0 1396 L 622 1396" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  <path d="M 600 1000 L 1080 1000 L 1080 1560 L 566 1560 L 590 1330 L 578 1180 Z" fill="url(#gRoca)"/>
  <path d="M 600 1000 L 1080 1000" stroke="#ffd98a" stroke-width="7" opacity="0.9" stroke-linecap="round"/>
  <path d="M 600 1000 L 1080 1000" stroke="#ffd98a" stroke-width="24" opacity="0.35" filter="url(#fGlowS)"/>
  <path d="M 610 1040 L 700 1090 M 640 1130 L 760 1010 M 660 1250 L 800 1150 L 860 1260 M 690 1400 L 800 1320 L 900 1420 M 920 1040 L 980 1120 L 950 1200 M 960 1300 L 1030 1380" fill="none" stroke="#ffd2a0" stroke-width="4" opacity="0.22" stroke-linecap="round" stroke-linejoin="round"/>
  <g stroke="#ffe6b0" stroke-width="4" fill="none" opacity="0.7" stroke-linecap="round">
    <path d="M 330 380 q 14 -16 28 0 q 14 -16 28 0"/>
    <path d="M 800 330 q 11 -12 22 0 q 11 -12 22 0"/>
  </g>
  ${escalador}
  ${mentor}
  <g>
    ${sparkle(650, 770, 34, "#fff0c8")}
    <circle cx="650" cy="770" r="30" fill="#ffe2a0" opacity="0.55" filter="url(#fGlowS)"/>
  </g>
  ${particulas(110, 44, 30, 1050, 130, 1380, "#ffe2b0")}
  ${sparkle(330, 560, 22)}${sparkle(430, 760, 16)}${sparkle(900, 760, 18)}${sparkle(270, 930, 16)}${sparkle(760, 1180, 16)}`;

  page({
    file: "10-mentor.html",
    kicker: "PERSONAJE 10",
    titulo: "MENTOR",
    sub: "NADIE LLEGA SOLO",
    bg: "radial-gradient(ellipse 65% 45% at 22% 36%, #6a4416 0%, rgba(8,8,14,0) 62%), linear-gradient(180deg,#140d16 0%,#2a1614 30%,#0a080c 70%,#05060a 100%)",
    svg: `<defs>
      <linearGradient id="gRoca" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#5a4130"/><stop offset="0.35" stop-color="#2a1f19"/><stop offset="1" stop-color="#0c0a0c"/></linearGradient>
    </defs>${svg}`,
  });
}

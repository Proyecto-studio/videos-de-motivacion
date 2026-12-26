// Escenas 01–05 del pack de personajes.
import { C, coinDisk, coinTower, flecha, hero, page, particulas, sparkle } from "./base.mjs";

/* 01 · ESCALA ------------------------------------------------------- */
export function s01() {
  const pasos = [0, 1, 2, 3, 4].map((i) => ({ cx: 214 + i * 158, topY: 1404 - i * 148 }));

  const heroSvg = hero({
    hip: [455, 790],
    neck: [520, 610],
    armF: { hand: [668, 606], side: 1 },
    armB: { hand: [405, 730], side: 1 },
    legF: { ankle: [640, 952], toe: [692, 956], side: -1 },
    legB: { ankle: [466, 1100], toe: [420, 1107], side: -1 },
  });

  const svg = `
  <circle cx="846" cy="620" r="300" fill="#f2b544" opacity="0.34" filter="url(#fGlowXL)"/>
  <polygon points="771,812 921,812 1030,1440 560,1440" fill="url(#gRayo)" opacity="0.22"/>
  <path d="M 751 812 L 751 557 A 95 95 0 0 1 941 557 L 941 812" fill="none" stroke="#ffdf9a" stroke-width="10" opacity="0.9"/>
  <path d="M 771 812 L 771 547 A 75 75 0 0 1 921 547 L 921 812 Z" fill="url(#gOroV)" stroke="#fff6df" stroke-width="6"/>
  <path d="M 790 812 L 790 560 A 56 56 0 0 1 902 560 L 902 812 Z" fill="#fffdf3" opacity="0.55" filter="url(#fGlowS)"/>
  ${pasos.map((p) => coinTower(p.cx, p.topY)).join("")}
  <ellipse cx="644" cy="958" rx="62" ry="9" fill="rgba(0,0,0,0.45)"/>
  <ellipse cx="470" cy="1107" rx="58" ry="9" fill="rgba(0,0,0,0.45)"/>
  ${heroSvg}
  ${particulas(11, 46, 40, 1040, 120, 1380)}
  ${sparkle(806, 470, 26)}${sparkle(946, 640, 18)}${sparkle(660, 560, 14)}${sparkle(660, 990, 20)}${sparkle(180, 1120, 16)}
  ${sparkle(902, 1090, 22)}${sparkle(480, 880, 16)}`;

  page({
    file: "01-escala.html",
    kicker: "PERSONAJE 01",
    titulo: "ESCALA",
    sub: "UN ESCALÓN A LA VEZ",
    bg: "radial-gradient(ellipse 90% 60% at 78% 24%, #3a2a10 0%, rgba(10,10,15,0) 62%), linear-gradient(180deg,#070810 0%,#05060a 55%,#090705 100%)",
    svg,
  });
}

/* 02 · CUMBRE ------------------------------------------------------- */
export function s02() {
  const heroSvg = hero({
    hip: [540, 712],
    neck: [540, 506],
    armF: { hand: [412, 372], side: 1 },
    armB: { hand: [668, 372], side: -1 },
    legF: { ankle: [572, 1022], toe: [602, 1030], side: -1 },
    legB: { ankle: [508, 1022], toe: [478, 1030], side: 1 },
    shadow: [540, 1034, 105, 14],
  });

  const svg = `
  <circle cx="540" cy="1010" r="420" fill="#ffbe5a" opacity="0.32" filter="url(#fGlowXL)"/>
  <circle cx="540" cy="1010" r="250" fill="url(#gSol)"/>
  <rect x="250" y="1010" width="580" height="10" fill="#5a2320" opacity="0.55"/>
  <rect x="270" y="1052" width="540" height="16" fill="#5a2320" opacity="0.6"/>
  <rect x="300" y="1104" width="480" height="24" fill="#5a2320" opacity="0.65"/>
  <ellipse cx="250" cy="900" rx="190" ry="26" fill="#ffd9a0" opacity="0.32" filter="url(#fGlowS)"/>
  <ellipse cx="790" cy="960" rx="210" ry="28" fill="#ffd9a0" opacity="0.28" filter="url(#fGlowS)"/>
  <ellipse cx="420" cy="1180" rx="260" ry="30" fill="#ffbf7a" opacity="0.22" filter="url(#fGlowS)"/>
  <path d="M 0 1120 L 150 1000 L 280 1080 L 420 985 L 560 1090 L 700 1010 L 860 1100 L 1080 1000 L 1080 1560 L 0 1560 Z" fill="#3b1c26" opacity="0.85"/>
  <path d="M 0 1200 L 250 1040 L 430 1140 L 540 1030 L 660 1150 L 840 1040 L 1080 1210 L 1080 1560 L 0 1560 Z" fill="#130c13"/>
  <path d="M 250 1040 L 330 1110 L 430 1140 L 470 1088 Z" fill="#24131c" opacity="0.85"/>
  <path d="M 660 1150 L 760 1090 L 840 1040 L 940 1110 Z" fill="#24131c" opacity="0.85"/>
  <line x1="790" y1="1030" x2="790" y2="750" stroke="${C.line}" stroke-width="9" stroke-linecap="round"/>
  <path d="M 790 754 L 938 792 L 790 838 Z" fill="url(#gOroV)" stroke="#fff3d4" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="790" cy="742" r="12" fill="${C.oroHi}"/>
  <g stroke="#ffe6b0" stroke-width="4" fill="none" opacity="0.75" stroke-linecap="round">
    <path d="M 190 520 q 16 -18 32 0 q 16 -18 32 0"/>
    <path d="M 780 520 q 14 -16 28 0 q 14 -16 28 0"/>
    <path d="M 640 330 q 11 -12 22 0 q 11 -12 22 0"/>
  </g>
  ${heroSvg}
  ${particulas(22, 42, 30, 1050, 140, 1300, "#ffe2b0")}
  ${sparkle(320, 760, 22)}${sparkle(860, 600, 18)}${sparkle(210, 980, 16)}${sparkle(700, 900, 16)}`;

  page({
    file: "02-cumbre.html",
    kicker: "PERSONAJE 02",
    titulo: "CUMBRE",
    sub: "LA VISTA VALE LA SUBIDA",
    bg: "radial-gradient(ellipse 85% 42% at 50% 52%, #ffcf7a 0%, rgba(255,180,80,0) 62%), linear-gradient(180deg,#160e22 0%,#3d1a2b 30%,#8f3b2c 50%,#e08a3c 63%,#1b0c0c 88%)",
    svg,
  });
}

/* 03 · LA IDEA ------------------------------------------------------ */
export function s03() {
  const heroSvg = hero({
    hip: [270, 1230],
    neck: [286, 1026],
    armF: { hand: [385, 900], side: 1 },
    armB: { hand: [342, 1140], side: 1 },
    legF: { ankle: [340, 1440], toe: [386, 1447], side: -1 },
    legB: { ankle: [212, 1440], toe: [170, 1447], side: 1 },
    shadow: [280, 1452, 112, 15],
  });

  const rayos = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 + 0.18;
    const r1 = 246;
    const r2 = 296 + (i % 3) * 28;
    const x1 = 560 + Math.cos(a) * r1;
    const y1 = 720 + Math.sin(a) * r1;
    const x2 = 560 + Math.cos(a) * r2;
    const y2 = 720 + Math.sin(a) * r2;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ffd67a" stroke-width="${i % 3 === 0 ? 12 : 7}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.8 : 0.5}"/>`;
  }).join("");

  const svg = `
  <circle cx="560" cy="720" r="330" fill="#f2b544" opacity="0.3" filter="url(#fGlowXL)"/>
  ${rayos}
  <rect x="505" y="890" width="110" height="40" rx="14" fill="url(#gOroSide)" stroke="#ffe6a6" stroke-width="5"/>
  <rect x="512" y="926" width="96" height="24" rx="10" fill="url(#gOro)" stroke="#ffe6a6" stroke-width="4"/>
  <rect x="521" y="948" width="78" height="22" rx="9" fill="url(#gOro)" stroke="#ffe6a6" stroke-width="4"/>
  <rect x="534" y="968" width="52" height="26" rx="12" fill="url(#gOroSide)" stroke="#ffe6a6" stroke-width="4"/>
  <circle cx="560" cy="720" r="200" fill="url(#gBombilla)" stroke="#fff7e2" stroke-width="8"/>
  <path d="M 430 640 A 150 150 0 0 1 520 545" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="16" stroke-linecap="round"/>
  <path d="M 520 792 L 540 722 L 560 772 L 580 712 L 600 762" fill="none" stroke="#fffbe8" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" filter="url(#fGlowS)"/>
  <circle cx="560" cy="748" r="24" fill="#fffdf2" opacity="0.9" filter="url(#fGlowS)"/>
  ${heroSvg}
  ${particulas(33, 40, 40, 1040, 140, 1380)}
  ${sparkle(820, 560, 26)}${sparkle(880, 830, 18)}${sparkle(330, 560, 20)}${sparkle(252, 760, 15)}${sparkle(760, 1030, 22)}${sparkle(150, 1010, 14)}`;

  page({
    file: "03-la-idea.html",
    kicker: "PERSONAJE 03",
    titulo: "LA IDEA",
    sub: "TODO EMPIEZA EN LA MENTE",
    bg: "radial-gradient(ellipse 70% 50% at 52% 40%, #4a3413 0%, rgba(10,10,16,0) 64%), linear-gradient(180deg,#0a0916 0%,#07060d 100%)",
    svg: `<defs><radialGradient id="gBombilla" cx="0.4" cy="0.34" r="0.78"><stop offset="0" stop-color="#fffef7"/><stop offset="0.4" stop-color="#ffeab4"/><stop offset="0.78" stop-color="#f7bd55"/><stop offset="1" stop-color="#d68a24"/></radialGradient></defs>${svg}`,
  });
}

/* 04 · ENFOQUE ------------------------------------------------------ */
export function s04() {
  const heroSvg = hero({
    hip: [370, 1160],
    neck: [480, 980],
    armF: { hand: [552, 1196], side: 1 },
    armB: { hand: [468, 1200], side: 1 },
    legF: { ankle: [560, 1390], toe: [604, 1398], side: -1 },
    legB: { ankle: [500, 1396], toe: [458, 1404], side: 1 },
  });

  const ventanas = [
    [684, 590, 34, 80], [722, 560, 40, 110], [766, 600, 30, 70], [800, 545, 46, 125],
    [850, 580, 34, 90], [888, 555, 42, 115], [668, 630, 24, 40], [932, 610, 26, 60],
  ];
  const luces = ventanas.map(([x, y, w, h], i) =>
    i % 2 === 0
      ? `<rect x="${x + 8}" y="${y + 14}" width="${Math.max(8, w - 16)}" height="10" fill="#ffd27a" opacity="0.7"/>`
      : `<rect x="${x + 8}" y="${y + 22}" width="${Math.max(8, w - 16)}" height="8" fill="#ffd27a" opacity="0.5"/>`
  ).join("");

  const codigo = [0, 1, 2, 3, 4, 5].map((i) => {
    const w = [128, 92, 150, 70, 118, 84][i];
    return `<rect x="742" y="${1086 + i * 22}" width="${w}" height="8" rx="4" fill="#3f7fd4" opacity="${0.55 - i * 0.04}"/>`;
  }).join("");

  const svg = `
  <circle cx="850" cy="620" r="240" fill="#ffbf5e" opacity="0.13" filter="url(#fGlowXL)"/>
  <rect x="640" y="255" width="320" height="430" rx="26" fill="url(#gNoche)" stroke="#2a3145" stroke-width="10"/>
  <circle cx="874" cy="348" r="46" fill="#ffe9b0"/>
  <circle cx="894" cy="332" r="40" fill="url(#gNoche)"/>
  <circle cx="874" cy="348" r="70" fill="#ffe9b0" opacity="0.22" filter="url(#fGlow)"/>
  ${[[690, 330, 2.5], [742, 300, 2], [790, 380, 2], [700, 420, 2], [760, 440, 1.6], [900, 470, 2], [690, 490, 1.8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3d0" opacity="0.8"/>`).join("")}
  <g>${ventanas.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#060b17"/>`).join("")}${luces}</g>
  <line x1="800" y1="262" x2="800" y2="680" stroke="#2a3145" stroke-width="10"/>
  <line x1="646" y1="470" x2="954" y2="470" stroke="#2a3145" stroke-width="10"/>
  <ellipse cx="430" cy="1240" rx="420" ry="70" fill="#ffb347" opacity="0.14" filter="url(#fGlowXL)"/>
  <g>
    <rect x="120" y="1280" width="30" height="230" fill="#1a0f08"/>
    <rect x="930" y="1280" width="30" height="230" fill="#1a0f08"/>
  </g>
  <rect x="246" y="1176" width="168" height="24" rx="12" fill="#2c1b10" stroke="#6b4a2a" stroke-width="3"/>
  <rect x="262" y="1200" width="18" height="170" fill="#1a0f08"/>
  <rect x="380" y="1200" width="18" height="170" fill="#1a0f08"/>
  ${heroSvg}
  <rect x="70" y="1236" width="940" height="40" rx="14" fill="url(#gMadera)" stroke="rgba(255,220,160,0.28)" stroke-width="3"/>
  <rect x="70" y="1236" width="940" height="6" rx="3" fill="#ffe2a8" opacity="0.25"/>
  <g>
    <rect x="600" y="1210" width="310" height="18" rx="8" fill="#2a3346" stroke="#4c5b78" stroke-width="2"/>
    <g transform="rotate(-10 838 1126)">
      <rect x="706" y="1036" width="264" height="188" rx="14" fill="#0c1424" stroke="#3a4763" stroke-width="8"/>
      <rect x="728" y="1058" width="220" height="144" rx="6" fill="url(#gPantalla)"/>
      ${codigo}
    </g>
  </g>
  <g>
    <rect x="948" y="1236" width="86" height="12" rx="6" fill="#3a2a1a"/>
    <line x1="990" y1="1236" x2="986" y2="1010" stroke="#c9a15a" stroke-width="10" stroke-linecap="round"/>
    <line x1="986" y1="1010" x2="924" y2="968" stroke="#c9a15a" stroke-width="10" stroke-linecap="round"/>
    <polygon points="884,1006 948,986 940,932 890,938" fill="url(#gOroV)" stroke="#fff2cf" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="902" cy="1010" r="34" fill="#ffe2a0" opacity="0.85" filter="url(#fGlowS)"/>
    <polygon points="880,1004 936,992 860,1240 640,1240" fill="url(#gRayo)" opacity="0.14"/>
  </g>
  ${particulas(44, 20, 60, 1020, 150, 1200, "#ffe2b0")}
  ${sparkle(860, 700, 16)}${sparkle(560, 1090, 12)}`;

  page({
    file: "04-enfoque.html",
    kicker: "PERSONAJE 04",
    titulo: "ENFOQUE",
    sub: "LO QUE HACES A SOLAS TE DEFINE",
    bg: "linear-gradient(180deg,#050810 0%,#081020 45%,#05070c 100%)",
    svg: `<defs>
      <linearGradient id="gNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1836"/><stop offset="0.7" stop-color="#14305c"/><stop offset="1" stop-color="#1d3f6e"/></linearGradient>
      <linearGradient id="gMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2d16"/><stop offset="1" stop-color="#20130a"/></linearGradient>
      <linearGradient id="gPantalla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef9ff"/><stop offset="1" stop-color="#9fd0ff"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 05 · ESCUDO ------------------------------------------------------- */
export function s05() {
  const heroSvg = hero({
    hip: [420, 1180],
    neck: [360, 985],
    armF: { hand: [520, 1040], side: 1 },
    armB: { hand: [350, 1140], side: 1 },
    legF: { ankle: [540, 1410], toe: [592, 1418], side: -1 },
    legB: { ankle: [360, 1410], toe: [312, 1418], side: 1 },
    shadow: [460, 1424, 170, 18],
  });

  const escudo = "M 510 900 Q 665 840 820 900 L 820 1060 Q 820 1190 665 1275 Q 510 1190 510 1060 Z";

  const svg = `
  <circle cx="665" cy="1050" r="290" fill="#f2b544" opacity="0.22" filter="url(#fGlowXL)"/>
  <circle cx="665" cy="1050" r="210" fill="#ffbe5a" opacity="0.18" filter="url(#fGlow)"/>
  ${heroSvg}
  <g filter="url(#fHero)">
    <path d="${escudo}" fill="url(#gOroV)" stroke="#fff4d6" stroke-width="12" stroke-linejoin="round"/>
    <path d="${escudo}" transform="translate(665 1050) scale(0.84) translate(-665 -1050)" fill="none" stroke="#8a5312" stroke-width="10" opacity="0.6"/>
    <path d="M 612 1040 L 650 1084 L 728 982" fill="none" stroke="#7a4a11" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"/>
    <path d="M 528 912 Q 600 872 672 866 L 672 896 Q 600 902 540 942 Z" fill="#ffffff" opacity="0.34"/>
  </g>
  ${flecha(1046, 512, 842, 866)}
  ${flecha(1054, 770, 846, 938)}
  ${flecha(1016, 1050, 826, 1092)}
  ${flecha(900, 760, 1006, 592)}
  ${flecha(834, 1110, 962, 1238)}
  <g>
    ${sparkle(836, 862, 34, "#ffe6a6")}${sparkle(842, 936, 26, "#ffe6a6")}${sparkle(822, 1088, 30, "#ffe6a6")}
    <path d="M 828 852 L 796 820 M 850 858 L 884 830 M 840 942 L 806 934 M 824 1100 L 786 1112" stroke="#ffd27a" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
  </g>
  ${particulas(55, 34, 40, 1040, 140, 1360, "#ffcf9a")}
  ${sparkle(300, 700, 18)}${sparkle(980, 1180, 20)}${sparkle(540, 700, 16)}`;

  page({
    file: "05-escudo.html",
    kicker: "PERSONAJE 05",
    titulo: "ESCUDO",
    sub: "TU FUTURO, PROTEGIDO",
    bg: "radial-gradient(ellipse 70% 55% at 62% 48%, #4a1512 0%, rgba(12,7,9,0) 66%), linear-gradient(180deg,#12090c 0%,#07060a 100%)",
    svg,
  });
}

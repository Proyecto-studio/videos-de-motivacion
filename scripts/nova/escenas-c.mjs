// NOVA · escenas 06–07
import { page, sparkle, particulas, rnd } from "./base.mjs";
import { robot } from "./robot.mjs";

/* 06 · RESILIENCIA -------------------------------------------------- */
export function s06() {
  const nova = robot({
    hip: [495, 1086],
    neck: [548, 928],
    armR: { hand: [664, 1052], side: -1 },
    armL: { hand: [432, 1076], side: 1 },
    legL: { ankle: [338, 1220], toe: [290, 1228], side: -1 },
    legR: { ankle: [672, 1212], toe: [722, 1220], side: -1 },
    eyes: "enfoque",
    bufanda: { side: -1, len: 1.15, lift: 0.95 },
  });

  const rayos = Array.from({ length: 18 }, (_, i) => {
    const a = Math.PI + (i / 17) * Math.PI;
    const r1 = 300, r2 = 300 + 150 + (i % 3) * 60;
    return `<line x1="${(548 + Math.cos(a) * r1).toFixed(1)}" y1="${(1040 + Math.sin(a) * r1).toFixed(1)}" x2="${(548 + Math.cos(a) * r2).toFixed(1)}" y2="${(1040 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 9 : 4}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.45 : 0.25}"/>`;
  }).join("");

  const svg = `
  <circle cx="548" cy="980" r="360" fill="#ff9a45" opacity="0.3" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="548" cy="1010" r="290" fill="url(#gSol)"/>
  <path d="M 0 1224 L 1080 1224 L 1080 1920 L 0 1920 Z" fill="url(#gTierra)"/>
  <line x1="0" y1="1224" x2="1080" y2="1224" stroke="#ffd98a" stroke-width="5" opacity="0.8"/>
  <line x1="0" y1="1224" x2="1080" y2="1224" stroke="#ffd98a" stroke-width="22" opacity="0.35" filter="url(#fGlowS)"/>
  <g fill="none" stroke="#ffcf7a" stroke-width="4" stroke-linecap="round" opacity="0.32">
    <path d="M 395 1226 L 350 1252 L 318 1244 M 350 1252 L 332 1284"/>
    <path d="M 700 1228 L 742 1250 L 786 1240 M 742 1250 L 752 1284"/>
    <path d="M 540 1228 L 528 1262 L 556 1288 M 528 1262 L 498 1276"/>
  </g>
  <ellipse cx="500" cy="1240" rx="270" ry="24" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  <g>
    <ellipse cx="874" cy="1232" rx="70" ry="10" fill="rgba(0,0,0,0.5)" filter="url(#fSombra)"/>
    <path d="M 874 1226 Q 862 1186 874 1152" fill="none" stroke="#58c98f" stroke-width="9" stroke-linecap="round"/>
    <path d="M 874 1178 Q 826 1146 800 1176 Q 832 1204 874 1188 Z" fill="#7fe8b4" stroke="#1f6b4a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 874 1164 Q 918 1130 944 1160 Q 916 1192 874 1178 Z" fill="#9bf2c6" stroke="#1f6b4a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 874 1156 Q 880 1136 898 1128" fill="none" stroke="#9bf2c6" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g fill="#ffd27a" opacity="0.8">
    <circle cx="404" cy="1214" r="5"/><circle cx="378" cy="1198" r="3.5"/><circle cx="686" cy="1204" r="5"/><circle cx="714" cy="1190" r="3.5"/><circle cx="640" cy="1196" r="3"/>
  </g>
  ${nova}
  <g fill="#ffd9a0" opacity="0.75">
    <circle cx="372" cy="1118" r="12" opacity="0.35" filter="url(#fBokeh)"/><circle cx="322" cy="1138" r="8" opacity="0.3" filter="url(#fBokeh)"/>
    <circle cx="660" cy="1122" r="10" opacity="0.3" filter="url(#fBokeh)"/>
  </g>
  ${particulas(66, 46, 30, 1050, 130, 1200, "#ffe2b0")}
  ${sparkle(300, 720, 22)}${sparkle(806, 760, 20)}${sparkle(232, 980, 16)}${sparkle(872, 980, 18)}${sparkle(640, 760, 14)}`;

  page({
    file: "06-resiliencia.html",
    kicker: "NOVA 06",
    titulo: "RESILIENCIA",
    sub: "CAER TAMBIÉN ES AVANZAR",
    tituloTam: 152,
    bg: "radial-gradient(ellipse 72% 46% at 50% 54%, #6a3216 0%, rgba(14,8,10,0) 66%), linear-gradient(180deg,#150c1c 0%,#33161c 30%,#0e090c 66%,#05060a 100%)",
    svg: `<defs>
      <linearGradient id="gTierra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1e12"/><stop offset="0.3" stop-color="#1c0f0b"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 07 · CREATIVIDAD -------------------------------------------------- */
export function s07() {
  const nova = robot({
    hip: [360, 1035],
    neck: [425, 880],
    armR: { hand: [585, 825], side: 1 },
    armL: { hand: [272, 952], side: 1 },
    legL: { ankle: [298, 1248], toe: [254, 1256], side: 1 },
    legR: { ankle: [445, 1244], toe: [491, 1252], side: -1 },
    eyes: "feliz",
    bufanda: { side: -1, len: 1.1, lift: 1 },
  });

  const r = rnd(707);
  const estrellas = Array.from({ length: 80 }, () => {
    const x = 24 + r() * 1030, y = 110 + r() * 1040;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.9 + r() * 2.4).toFixed(1)}" fill="#fff3d6" opacity="${(0.22 + r() * 0.6).toFixed(2)}"/>`;
  }).join("");

  const chispas = [
    [640, 330, 18, "#ffe6a6"], [912, 470, 22, "#ff8f86"], [330, 420, 16, "#8ff3e0"],
    [930, 660, 16, "#ffe6a6"], [560, 610, 12, "#8ff3e0"], [850, 250, 14, "#ff8f86"],
    [250, 610, 14, "#ffe6a6"], [700, 700, 12, "#ff8f86"], [960, 880, 16, "#8ff3e0"],
  ].map(([x, y, s, c]) => sparkle(x, y, s, c, 0.9)).join("");

  const svg = `
  ${estrellas}
  <circle cx="760" cy="470" r="240" fill="#7a6cff" opacity="0.2" filter="url(#fGlowXL)"/>
  <circle cx="760" cy="470" r="170" fill="#ffcf7a" opacity="0.22" filter="url(#fGlowXL)"/>
  <path d="M 190 300 A 92 92 0 1 0 190 484 A 72 72 0 1 1 190 300 Z" fill="url(#gOroV)" opacity="0.95"/>
  <circle cx="190" cy="392" r="140" fill="#ffcf7a" opacity="0.14" filter="url(#fGlowXL)"/>
  <g fill="none" stroke="#ffe6a6" opacity="0.14">
    <ellipse cx="700" cy="540" rx="300" ry="120" transform="rotate(-28 700 540)" stroke-width="4"/>
    <ellipse cx="700" cy="540" rx="380" ry="160" transform="rotate(-28 700 540)" stroke-width="3"/>
  </g>
  <path d="M 592 806 C 652 730 742 776 722 664 C 708 586 626 600 662 514 C 686 460 720 466 752 482" fill="none" stroke="#ffd27a" stroke-width="22" stroke-linecap="round" opacity="0.35" filter="url(#fGlowS)"/>
  <path d="M 592 806 C 652 730 742 776 722 664 C 708 586 626 600 662 514 C 686 460 720 466 752 482" fill="none" stroke="#ffe2a0" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 26"/>
  <path d="M 0 1310 Q 270 1245 540 1280 Q 800 1310 1080 1250 L 1080 1920 L 0 1920 Z" fill="url(#gColina)"/>
  <path d="M 0 1310 Q 270 1245 540 1280 Q 800 1310 1080 1250" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  <g transform="translate(760 470) rotate(-32) scale(1.15)" filter="url(#fHero)">
    <polygon points="0,0 132,-34 58,12" fill="#fbf6e8" stroke="#0a0b12" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="0,0 58,12 92,46" fill="#cfc4ab" stroke="#0a0b12" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="58,12 132,-34 76,26" fill="#e6dcc4" stroke="#0a0b12" stroke-width="5" stroke-linejoin="round"/>
  </g>
  <ellipse cx="370" cy="1270" rx="150" ry="15" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  ${nova}
  ${chispas}
  ${particulas(77, 38, 40, 1040, 130, 1200, "#ffe2b0")}
  ${sparkle(600, 760, 20)}${sparkle(880, 600, 18)}${sparkle(150, 760, 16)}${sparkle(940, 980, 16)}`;

  page({
    file: "07-creatividad.html",
    kicker: "NOVA 07",
    titulo: "CREATIVIDAD",
    sub: "IMAGINA LO QUE AÚN NO EXISTE",
    tituloTam: 150,
    bg: "radial-gradient(ellipse 70% 46% at 68% 26%, #2b2466 0%, rgba(8,8,22,0) 62%), radial-gradient(ellipse 60% 40% at 18% 26%, #3a2a4e 0%, rgba(8,8,22,0) 62%), linear-gradient(180deg,#070816 0%,#0c0b20 55%,#06060c 100%)",
    svg: `<defs>
      <linearGradient id="gColina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1836"/><stop offset="0.4" stop-color="#0d0c1c"/><stop offset="1" stop-color="#05060b"/></linearGradient>
    </defs>${svg}`,
  });
}

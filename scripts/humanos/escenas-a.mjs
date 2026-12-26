// HUMANOS · escenas 01–03
import { page, coinDisk, sparkle, particulas, rnd } from "./base.mjs";
import { humano, manoHumana } from "./humano.mjs";

/* 01 · CONSTANCIA --------------------------------------------------- */
export function s01() {
  const h = humano({
    hip: [520, 975],
    neck: [572, 822],
    armR: { hand: [742, 780], side: -1 },
    armL: { hand: [430, 935], side: 1 },
    legR: { ankle: [632, 1072], toe: [682, 1080], side: -1 },
    legL: { ankle: [445, 1148], toe: [396, 1156], side: 1 },
    cam: "hCamRojo", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "corto", face: "enfoque", mouth: "sonrisa",
  });

  const escalon = (x0, x1, top) => `
    <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${1300 - top}" fill="url(#gEscalon)" stroke="#0a0b12" stroke-width="7"/>
    <rect x="${x0}" y="${top}" width="${x1 - x0}" height="24" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="7"/>
    <path d="M ${x0 + 18} ${top + 46} L ${x0 + 18} 1280" stroke="#ffe2a0" stroke-width="6" opacity="0.22" stroke-linecap="round"/>
    <path d="M ${x0 + 42} ${top + 52} L ${x0 + 42} ${top + 80}" stroke="#ffe2a0" stroke-width="5" opacity="0.3" stroke-linecap="round"/>`;

  const rayos = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2 + 0.15;
    const r1 = 300 + (i % 2) * 26, r2 = r1 + 70 + (i % 3) * 30;
    return `<line x1="${(820 + Math.cos(a) * r1).toFixed(1)}" y1="${(500 + Math.sin(a) * r1).toFixed(1)}" x2="${(820 + Math.cos(a) * r2).toFixed(1)}" y2="${(500 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 8 : 4}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.42 : 0.24}"/>`;
  }).join("");

  const svg = `
  <circle cx="820" cy="500" r="380" fill="#ffbf5e" opacity="0.24" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="820" cy="500" r="188" fill="url(#gSol)" opacity="0.95"/>
  <rect x="0" y="1300" width="1080" height="620" fill="url(#gPiso)"/>
  <line x1="0" y1="1300" x2="1080" y2="1300" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  ${escalon(70, 330, 1228)}
  ${escalon(330, 590, 1152)}
  ${escalon(590, 850, 1076)}
  ${escalon(850, 1080, 1000)}
  <g>
    <line x1="962" y1="1000" x2="962" y2="770" stroke="#0a0b12" stroke-width="18" stroke-linecap="round"/>
    <line x1="962" y1="1000" x2="962" y2="770" stroke="url(#gOroV)" stroke-width="9" stroke-linecap="round"/>
    <path d="M 966 776 L 1064 808 L 966 842 Z" fill="url(#hCamRojo)" stroke="#0a0b12" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="962" cy="764" r="12" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="6"/>
  </g>
  <circle cx="800" cy="716" r="86" fill="#ffcf7a" opacity="0.45" filter="url(#fGlow)"/>
  ${h}
  ${sparkle(800, 716, 46, "#fff3d0")}
  <circle cx="800" cy="716" r="13" fill="#fffdf4"/>
  <g fill="#ffe6a6" opacity="0.85">
    <circle cx="752" cy="762" r="6"/><circle cx="770" cy="792" r="4"/><circle cx="716" cy="760" r="4"/>
    <circle cx="398" cy="1128" r="5" opacity="0.7"/><circle cx="368" cy="1108" r="3.5" opacity="0.6"/>
    <circle cx="620" cy="1044" r="5" opacity="0.7"/><circle cx="648" cy="1048" r="3.5" opacity="0.55"/>
  </g>
  ${particulas(101, 40, 40, 1040, 140, 1300, "#ffe2b0")}
  ${sparkle(660, 650, 22)}${sparkle(930, 620, 20)}${sparkle(870, 880, 16)}${sparkle(300, 760, 18)}${sparkle(180, 1080, 14)}${sparkle(1040, 1140, 14)}`;

  page({
    file: "01-constancia.html",
    kicker: "HUMANOS 01",
    titulo: "CONSTANCIA",
    sub: "CADA DÍA, UN ESCALÓN MÁS",
    bg: "radial-gradient(ellipse 70% 50% at 76% 28%, #523510 0%, rgba(10,10,15,0) 64%), linear-gradient(180deg,#080910 0%,#0a0907 55%,#080604 100%)",
    svg: `<defs>
      <linearGradient id="gEscalon" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#3c2715"/><stop offset="0.45" stop-color="#1b110b"/><stop offset="1" stop-color="#08060a"/></linearGradient>
      <linearGradient id="gPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a0c"/><stop offset="0.35" stop-color="#150e09"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 02 · DISCIPLINA --------------------------------------------------- */
export function s02() {
  const h = humano({
    hip: [540, 1064],
    neck: [540, 906],
    armL: { hand: [436, 1062], side: 1 },
    armR: { hand: [644, 1062], side: -1 },
    legL: { ankle: [522, 1108], toe: [455, 1134], side: 1 },
    legR: { ankle: [558, 1108], toe: [625, 1134], side: -1 },
    cam: "hCamTeal", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "mozo", face: "feliz", mouth: "sonrisa",
  });

  const rayos = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2 + 0.12;
    const r1 = 270 + (i % 2) * 26;
    const r2 = r1 + 70 + (i % 3) * 26;
    return `<line x1="${(540 + Math.cos(a) * r1).toFixed(1)}" y1="${(925 + Math.sin(a) * r1).toFixed(1)}" x2="${(540 + Math.cos(a) * r2).toFixed(1)}" y2="${(925 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 8 : 4}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.5 : 0.3}"/>`;
  }).join("");

  const shards = [
    [212, 760, 16, 0.7], [848, 690, 20, 0.8], [158, 1040, 12, 0.6], [896, 1100, 14, 0.7],
    [736, 520, 11, 0.6], [330, 530, 13, 0.65], [660, 1240, 10, 0.5], [396, 1200, 9, 0.45],
  ].map(([x, y, r, op]) => `<path d="M ${x} ${y - r} L ${x + r * 0.62} ${y} L ${x} ${y + r} L ${x - r * 0.62} ${y} Z" fill="url(#gOroV)" opacity="${op}"/>`).join("");

  const svg = `
  <circle cx="540" cy="920" r="400" fill="#f2b544" opacity="0.26" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="540" cy="925" r="252" fill="none" stroke="#ffd27a" stroke-width="4" opacity="0.42"/>
  <circle cx="540" cy="925" r="252" fill="none" stroke="#ffd27a" stroke-width="16" opacity="0.2" filter="url(#fGlowS)"/>
  <circle cx="540" cy="925" r="348" fill="none" stroke="#ffd27a" stroke-width="3" opacity="0.26" stroke-dasharray="4 20" stroke-linecap="round"/>
  <circle cx="540" cy="925" r="446" fill="none" stroke="#ffd27a" stroke-width="3" opacity="0.15"/>
  <ellipse cx="540" cy="1146" rx="250" ry="28" fill="rgba(0,0,0,0.6)" filter="url(#fSombra)"/>
  <ellipse cx="540" cy="1146" rx="190" ry="18" fill="#ffcf7a" opacity="0.22" filter="url(#fGlowS)"/>
  <ellipse cx="540" cy="1092" rx="228" ry="26" fill="none" stroke="#ffd27a" stroke-width="4" opacity="0.35"/>
  <ellipse cx="540" cy="1092" rx="228" ry="26" fill="none" stroke="#ffd27a" stroke-width="14" opacity="0.25" filter="url(#fGlowS)"/>
  ${shards}
  ${h}
  <ellipse cx="540" cy="1150" rx="180" ry="14" fill="rgba(0,0,0,0.45)" filter="url(#fSombra)"/>
  ${particulas(202, 46, 40, 1040, 130, 1300, "#ffe6b0")}
  ${sparkle(540, 640, 28)}${sparkle(292, 660, 20)}${sparkle(800, 650, 18)}${sparkle(228, 900, 16)}${sparkle(852, 890, 18)}${sparkle(710, 1190, 14)}`;

  page({
    file: "02-disciplina.html",
    kicker: "HUMANOS 02",
    titulo: "DISCIPLINA",
    sub: "LO QUE HACES CUANDO NADIE MIRA",
    bg: "radial-gradient(ellipse 62% 46% at 50% 48%, #4a3614 0%, rgba(10,10,16,0) 66%), linear-gradient(180deg,#0a0916 0%,#07060d 100%)",
    svg: `<defs></defs>${svg}`,
  });
}

/* 03 · CURIOSIDAD --------------------------------------------------- */
export function s03() {
  const libro = `
  <g>
    <polygon points="500,900 540,588 612,588 560,900" fill="url(#gRayo)" opacity="0.34" filter="url(#fGlow)"/>
    <polygon points="392,876 512,894 632,876 642,1072 512,1096 384,1072" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="9" stroke-linejoin="round"/>
    <polygon points="406,886 512,906 512,1082 396,1060" fill="url(#gPagina)" stroke="#0a0b12" stroke-width="7" stroke-linejoin="round"/>
    <polygon points="512,906 618,886 628,1060 512,1082" fill="url(#gPagina)" stroke="#0a0b12" stroke-width="7" stroke-linejoin="round"/>
    <line x1="512" y1="906" x2="512" y2="1082" stroke="#0a0b12" stroke-width="7"/>
    <g fill="none" stroke="#b9a98c" stroke-width="6" stroke-linecap="round" opacity="0.75">
      <path d="M 426 918 L 490 929"/><path d="M 424 946 L 490 957"/><path d="M 422 974 L 478 984"/><path d="M 420 1002 L 470 1011"/>
      <path d="M 534 929 L 598 918"/><path d="M 534 957 L 600 946"/><path d="M 534 985 L 586 976"/><path d="M 534 1013 L 580 1005"/>
    </g>
    <g transform="translate(532 1038)">
      <circle r="36" fill="#ffcf7a" opacity="0.5" filter="url(#fGlow)"/>
      ${sparkle(0, 0, 22, "#f2b544")}
    </g>
  </g>`;

  const h = humano({
    hip: [400, 1010],
    neck: [400, 852],
    armL: { hand: [426, 986], side: 1 },
    armR: { hand: [592, 972], side: -1 },
    legL: { ankle: [356, 1250], toe: [308, 1258], side: 1 },
    legR: { ankle: [444, 1250], toe: [492, 1258], side: -1 },
    cam: "hCamOro", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo2", hair: "largo", face: "feliz", mouth: "abierta",
    shadow: [400, 1268, 150, 15],
    overlay: `${libro}${manoHumana([420, 1000], "hPiel")}${manoHumana([600, 984], "hPiel")}`,
  });

  const r = rnd(303);
  const estrellas = Array.from({ length: 96 }, () => {
    const x = 26 + r() * 1028, y = 112 + r() * 1040;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.9 + r() * 2.3).toFixed(1)}" fill="#fff3d6" opacity="${(0.22 + r() * 0.62).toFixed(2)}"/>`;
  }).join("");

  const bulb = (x, y) => {
    const rayos = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const r1 = 88, r2 = i % 2 === 0 ? 132 : 114;
      return `<line x1="${(x + Math.cos(a) * r1).toFixed(1)}" y1="${(y + Math.sin(a) * r1).toFixed(1)}" x2="${(x + Math.cos(a) * r2).toFixed(1)}" y2="${(y + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 2 === 0 ? 8 : 5}" stroke-linecap="round" opacity="0.7"/>`;
    }).join("");
    return `
    <circle cx="${x}" cy="${y}" r="190" fill="#ffbf5e" opacity="0.3" filter="url(#fGlowXL)"/>
    ${rayos}
    <circle cx="${x}" cy="${y}" r="64" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="8"/>
    <path d="M ${x - 34} ${y + 26} L ${x - 20} ${y - 14} L ${x} ${y + 10} L ${x + 20} ${y - 14} L ${x + 34} ${y + 26}" fill="none" stroke="#7a4a10" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M ${x - 38} ${y - 16} A 44 44 0 0 1 ${x + 6} ${y - 46}" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
    <rect x="${x - 24}" y="${y + 58}" width="48" height="20" rx="8" fill="#c9bda4" stroke="#0a0b12" stroke-width="7"/>
    <rect x="${x - 20}" y="${y + 76}" width="40" height="18" rx="8" fill="#8f8470" stroke="#0a0b12" stroke-width="7"/>`;
  };

  const svg = `
  ${estrellas}
  <circle cx="850" cy="360" r="230" fill="#ffbf5e" opacity="0.16" filter="url(#fGlowXL)"/>
  <g transform="rotate(-22 850 360)">
    <ellipse cx="850" cy="360" rx="188" ry="44" fill="none" stroke="#0c0a10" stroke-width="30" opacity="0.7"/>
    <ellipse cx="850" cy="360" rx="188" ry="44" fill="none" stroke="url(#gOroV)" stroke-width="16"/>
    <ellipse cx="850" cy="360" rx="150" ry="32" fill="none" stroke="#ffe9b8" stroke-width="5" opacity="0.6"/>
  </g>
  <circle cx="850" cy="360" r="104" fill="url(#gPlaneta)" stroke="#fff6dd" stroke-width="6"/>
  <path d="M 778 318 Q 830 270 902 300" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0.35"/>
  <ellipse cx="810" cy="410" rx="42" ry="14" fill="#c27a22" opacity="0.35"/>
  <ellipse cx="886" cy="330" rx="26" ry="10" fill="#c27a22" opacity="0.3"/>
  <path d="M 0 1300 Q 300 1250 620 1272 Q 860 1290 1080 1250 L 1080 1920 L 0 1920 Z" fill="url(#gColina)"/>
  <path d="M 0 1300 Q 300 1250 620 1272 Q 860 1290 1080 1250" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  ${h}
  ${bulb(578, 610)}
  ${particulas(330, 34, 30, 1040, 140, 1200, "#ffe6b0")}
  ${sparkle(690, 470, 22, "#8ff3e0")}${sparkle(470, 520, 18)}${sparkle(940, 620, 18)}${sparkle(250, 640, 16, "#ff8f86")}${sparkle(940, 880, 16, "#8ff3e0")}${sparkle(140, 900, 14)}`;

  page({
    file: "03-curiosidad.html",
    kicker: "HUMANOS 03",
    titulo: "CURIOSIDAD",
    sub: "NUNCA DEJES DE PREGUNTAR",
    bg: "radial-gradient(ellipse 70% 46% at 70% 24%, #1c2c55 0%, rgba(6,8,18,0) 64%), linear-gradient(180deg,#05070f 0%,#070b18 55%,#05060c 100%)",
    svg: `<defs>
      <radialGradient id="gPlaneta" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#fffaf0"/><stop offset="0.42" stop-color="#ffd27a"/><stop offset="0.8" stop-color="#e59633"/><stop offset="1" stop-color="#a8611a"/></radialGradient>
      <linearGradient id="gColina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161a2a"/><stop offset="0.4" stop-color="#0c0f1a"/><stop offset="1" stop-color="#05060b"/></linearGradient>
      <linearGradient id="gPagina" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="0.6" stop-color="#f1e8d4"/><stop offset="1" stop-color="#cdbfa4"/></linearGradient>
    </defs>${svg}`,
  });
}

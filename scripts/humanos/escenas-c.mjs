// HUMANOS · escenas 06–07
import { page, sparkle, particulas, rnd } from "./base.mjs";
import { humano, manoHumana } from "./humano.mjs";

/* 06 · RESILIENCIA -------------------------------------------------- */
export function s06() {
  const h = humano({
    hip: [520, 1110],
    neck: [562, 960],
    armL: { hand: [456, 1090], side: 1 },
    armR: { hand: [660, 1105], side: -1 },
    legL: { ankle: [310, 1228], toe: [258, 1240], side: -1 },
    legR: { ankle: [668, 1232], toe: [718, 1240], side: -1 },
    cam: "hCamTeal", pant: "hPantalon2", zap: "hZapatoRojo", piel: "hPiel",
    pelo: "hPelo", hair: "corto", face: "enfoque", mouth: "sonrisa",
    shadow: [500, 1250, 255, 20],
  });

  const rayos = Array.from({ length: 18 }, (_, i) => {
    const a = Math.PI + (i / 17) * Math.PI;
    const r1 = 300, r2 = 300 + 150 + (i % 3) * 60;
    return `<line x1="${(540 + Math.cos(a) * r1).toFixed(1)}" y1="${(1080 + Math.sin(a) * r1).toFixed(1)}" x2="${(540 + Math.cos(a) * r2).toFixed(1)}" y2="${(1080 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 9 : 4}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.45 : 0.25}"/>`;
  }).join("");

  const svg = `
  <circle cx="540" cy="1040" r="360" fill="#ff9a45" opacity="0.3" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="540" cy="1080" r="300" fill="url(#gSol)"/>
  <path d="M 0 1250 L 1080 1250 L 1080 1920 L 0 1920 Z" fill="url(#gTierra)"/>
  <line x1="0" y1="1250" x2="1080" y2="1250" stroke="#ffd98a" stroke-width="5" opacity="0.8"/>
  <line x1="0" y1="1250" x2="1080" y2="1250" stroke="#ffd98a" stroke-width="22" opacity="0.35" filter="url(#fGlowS)"/>
  <g fill="none" stroke="#ffcf7a" stroke-width="4" stroke-linecap="round" opacity="0.32">
    <path d="M 392 1252 L 346 1280 L 312 1272 M 346 1280 L 328 1312"/>
    <path d="M 702 1254 L 746 1278 L 790 1268 M 746 1278 L 756 1312"/>
    <path d="M 560 1254 L 548 1290 L 578 1316 M 548 1290 L 516 1304"/>
  </g>
  <g>
    <ellipse cx="872" cy="1256" rx="72" ry="10" fill="rgba(0,0,0,0.5)" filter="url(#fSombra)"/>
    <path d="M 872 1250 Q 860 1208 872 1174" fill="none" stroke="#58c98f" stroke-width="9" stroke-linecap="round"/>
    <path d="M 872 1200 Q 822 1168 796 1198 Q 830 1226 872 1210 Z" fill="#7fe8b4" stroke="#1f6b4a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 872 1186 Q 918 1152 944 1182 Q 914 1214 872 1200 Z" fill="#9bf2c6" stroke="#1f6b4a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 872 1178 Q 878 1156 896 1148" fill="none" stroke="#9bf2c6" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g fill="#ffd27a" opacity="0.8">
    <circle cx="380" cy="1238" r="5"/><circle cx="352" cy="1222" r="3.5"/><circle cx="700" cy="1236" r="5"/><circle cx="730" cy="1222" r="3.5"/><circle cx="640" cy="1228" r="3"/>
  </g>
  ${h}
  <g fill="#ffd9a0" opacity="0.75">
    <circle cx="330" cy="1130" r="12" opacity="0.3" filter="url(#fBokeh)"/><circle cx="292" cy="1150" r="8" opacity="0.26" filter="url(#fBokeh)"/>
    <circle cx="760" cy="1112" r="10" opacity="0.26" filter="url(#fBokeh)"/>
  </g>
  ${particulas(606, 46, 30, 1050, 130, 1230, "#ffe2b0")}
  ${sparkle(300, 760, 22)}${sparkle(812, 790, 20)}${sparkle(232, 1000, 16)}${sparkle(880, 1010, 18)}${sparkle(650, 780, 14)}${sparkle(430, 690, 16)}`;

  page({
    file: "06-resiliencia.html",
    kicker: "HUMANOS 06",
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
  const r = rnd(707);
  const estrellas = Array.from({ length: 84 }, () => {
    const x = 24 + r() * 1030, y = 110 + r() * 1040;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.9 + r() * 2.4).toFixed(1)}" fill="#fff3d6" opacity="${(0.22 + r() * 0.6).toFixed(2)}"/>`;
  }).join("");

  const estrella = "775,736 790.9,778.2 835.9,780.2 800.7,808.3 812.6,851.8 775,827 737.4,851.8 749.3,808.3 714.1,780.2 759.1,778.2";

  const caballete = `
  <g>
    <circle cx="790" cy="800" r="240" fill="#ffbf5e" opacity="0.22" filter="url(#fGlowXL)"/>
    <line x1="792" y1="1020" x2="806" y2="1228" stroke="#0a0b12" stroke-width="22" stroke-linecap="round"/>
    <line x1="792" y1="1020" x2="806" y2="1228" stroke="url(#gMadera)" stroke-width="11" stroke-linecap="round"/>
    <line x1="776" y1="656" x2="690" y2="1250" stroke="#0a0b12" stroke-width="24" stroke-linecap="round"/>
    <line x1="776" y1="656" x2="690" y2="1250" stroke="url(#gMadera)" stroke-width="12" stroke-linecap="round"/>
    <line x1="800" y1="656" x2="886" y2="1250" stroke="#0a0b12" stroke-width="24" stroke-linecap="round"/>
    <line x1="800" y1="656" x2="886" y2="1250" stroke="url(#gMadera)" stroke-width="12" stroke-linecap="round"/>
    <rect x="748" y="628" width="80" height="26" rx="10" fill="url(#gMadera)" stroke="#0a0b12" stroke-width="8"/>
    <rect x="650" y="668" width="250" height="332" rx="10" fill="url(#gLienzo)" stroke="#0a0b12" stroke-width="9"/>
    <rect x="664" y="682" width="222" height="304" rx="4" fill="none" stroke="#c9b89a" stroke-width="4" opacity="0.6"/>
    <polygon points="${estrella}" fill="#ffcf7a" opacity="0.55" filter="url(#fGlow)"/>
    <polygon points="${estrella}" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="712" cy="720" r="14" fill="url(#hCamRojo)" stroke="#0a0b12" stroke-width="6"/>
    <circle cx="862" cy="728" r="10" fill="url(#hCamVioleta)" stroke="#0a0b12" stroke-width="5"/>
    <circle cx="876" cy="892" r="9" fill="url(#hCamAzul)" stroke="#0a0b12" stroke-width="5"/>
    <path d="M 692 942 Q 730 912 770 940 T 858 926" fill="none" stroke="url(#hCamTeal)" stroke-width="12" stroke-linecap="round"/>
    <path d="M 692 942 Q 730 912 770 940 T 858 926" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
    <rect x="636" y="998" width="280" height="22" rx="11" fill="url(#gMadera)" stroke="#0a0b12" stroke-width="8"/>
    <ellipse cx="676" cy="690" rx="40" ry="18" fill="#ffd27a" opacity="0.3" filter="url(#fGlowS)"/>
  </g>`;

  const paleta = `
  <g transform="rotate(-12 452 998)">
    <ellipse cx="452" cy="998" rx="76" ry="56" fill="url(#gMadera)" stroke="#0a0b12" stroke-width="9"/>
    <ellipse cx="452" cy="996" rx="60" ry="42" fill="none" stroke="#7a4a10" stroke-width="4" opacity="0.35"/>
    <circle cx="430" cy="966" r="12" fill="#4fd8c4" stroke="#0a0b12" stroke-width="5"/>
    <circle cx="466" cy="960" r="11" fill="#ff5f55" stroke="#0a0b12" stroke-width="5"/>
    <circle cx="496" cy="974" r="11" fill="#f2b544" stroke="#0a0b12" stroke-width="5"/>
    <circle cx="500" cy="1004" r="10" fill="#4f86e8" stroke="#0a0b12" stroke-width="5"/>
    <circle cx="472" cy="1026" r="10" fill="#8b6cf0" stroke="#0a0b12" stroke-width="5"/>
    <ellipse cx="414" cy="1002" rx="11" ry="15" fill="#0b0d16" stroke="#0a0b12" stroke-width="6"/>
  </g>`;

  const pincel = `
  <g>
    <line x1="572" y1="864" x2="678" y2="801" stroke="#0a0b12" stroke-width="20" stroke-linecap="round"/>
    <line x1="572" y1="864" x2="678" y2="801" stroke="url(#gMadera)" stroke-width="11" stroke-linecap="round"/>
    <line x1="662" y1="810" x2="682" y2="799" stroke="#0a0b12" stroke-width="26" stroke-linecap="round"/>
    <line x1="662" y1="810" x2="682" y2="799" stroke="url(#gOroV)" stroke-width="15" stroke-linecap="round"/>
    <path d="M 682 798 L 708 782 Q 712 796 696 810 Z" fill="#ff5f55" stroke="#0a0b12" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="708" cy="782" r="9" fill="#ffcf7a" opacity="0.6" filter="url(#fGlowS)"/>
  </g>`;

  const h = humano({
    hip: [350, 1010],
    neck: [380, 852],
    armL: { hand: [418, 978], side: 1 },
    armR: { hand: [590, 850], side: -1 },
    legL: { ankle: [296, 1250], toe: [248, 1258], side: 1 },
    legR: { ankle: [392, 1250], toe: [440, 1258], side: -1 },
    cam: "hCamRojo", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo2", hair: "largo", face: "feliz", mouth: "sonrisa",
    shadow: [345, 1268, 160, 15],
    overlay: `${paleta}${manoHumana([418, 978], "hPiel")}${pincel}${manoHumana([590, 850], "hPiel")}`,
  });

  const chispas = [
    [640, 330, 18, "#ffe6a6"], [912, 470, 22, "#ff8f86"], [330, 420, 16, "#8ff3e0"],
    [930, 660, 16, "#ffe6a6"], [560, 610, 12, "#8ff3e0"], [850, 250, 14, "#ff8f86"],
    [250, 610, 14, "#ffe6a6"], [700, 700, 12, "#ff8f86"], [960, 880, 16, "#8ff3e0"],
  ].map(([x, y, s, c]) => sparkle(x, y, s, c, 0.9)).join("");

  const svg = `
  ${estrellas}
  <circle cx="770" cy="760" r="300" fill="#7a6cff" opacity="0.2" filter="url(#fGlowXL)"/>
  <circle cx="300" cy="420" r="170" fill="#ffcf7a" opacity="0.2" filter="url(#fGlowXL)"/>
  <path d="M 148 330 A 92 92 0 1 0 148 514 A 72 72 0 1 1 148 330 Z" fill="url(#gOroV)" opacity="0.95"/>
  <g fill="none" stroke="#ffe6a6" opacity="0.13">
    <ellipse cx="760" cy="620" rx="330" ry="120" transform="rotate(-24 760 620)" stroke-width="4"/>
    <ellipse cx="760" cy="620" rx="420" ry="160" transform="rotate(-24 760 620)" stroke-width="3"/>
  </g>
  <path d="M 0 1300 Q 270 1245 540 1272 Q 800 1300 1080 1250 L 1080 1920 L 0 1920 Z" fill="url(#gColina)"/>
  <path d="M 0 1300 Q 270 1245 540 1272 Q 800 1300 1080 1250" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  ${caballete}
  <ellipse cx="350" cy="1266" rx="160" ry="15" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  ${h}
  ${chispas}
  <g fill="#ffd27a" opacity="0.8">
    <circle cx="714" cy="776" r="6"/><circle cx="700" cy="756" r="4"/><circle cx="730" cy="764" r="3.5"/>
  </g>
  ${particulas(707, 38, 40, 1040, 130, 1200, "#ffe2b0")}
  ${sparkle(600, 760, 20)}${sparkle(880, 600, 18)}${sparkle(150, 760, 16)}${sparkle(940, 980, 16)}${sparkle(600, 420, 16)}`;

  page({
    file: "07-creatividad.html",
    kicker: "HUMANOS 07",
    titulo: "CREATIVIDAD",
    sub: "IMAGINA LO QUE AÚN NO EXISTE",
    tituloTam: 150,
    bg: "radial-gradient(ellipse 70% 46% at 68% 30%, #2b2466 0%, rgba(8,8,22,0) 62%), radial-gradient(ellipse 60% 40% at 18% 26%, #3a2a4e 0%, rgba(8,8,22,0) 62%), linear-gradient(180deg,#070816 0%,#0c0b20 55%,#06060c 100%)",
    svg: `<defs>
      <linearGradient id="gColina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1836"/><stop offset="0.4" stop-color="#0d0c1c"/><stop offset="1" stop-color="#05060b"/></linearGradient>
      <linearGradient id="gLienzo" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#fffbf2"/><stop offset="0.6" stop-color="#efe6d2"/><stop offset="1" stop-color="#c9bda4"/></linearGradient>
      <linearGradient id="gMadera" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#c98a4e"/><stop offset="0.5" stop-color="#8a5528"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
    </defs>${svg}`,
  });
}

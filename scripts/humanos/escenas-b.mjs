// HUMANOS · escenas 04–05
import { page, coinDisk, sparkle, particulas } from "./base.mjs";
import { humano } from "./humano.mjs";

/* 04 · FUERZA ------------------------------------------------------- */
export function s04() {
  const h = humano({
    hip: [540, 1020],
    neck: [540, 862],
    armL: { hand: [414, 740], side: 1 },
    armR: { hand: [666, 740], side: -1 },
    legL: { ankle: [420, 1250], toe: [368, 1258], side: 1 },
    legR: { ankle: [660, 1250], toe: [712, 1258], side: -1 },
    cam: "hCamAzul", pant: "hPantalon2", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "corto", face: "enfoque", mouth: "abierta",
    shadow: [540, 1270, 240, 22],
  });

  const chispa = (x, y, r, op = 1) =>
    `<path d="M ${x} ${y - r} L ${x + r * 0.28} ${y - r * 0.28} L ${x + r} ${y} L ${x + r * 0.28} ${y + r * 0.28} L ${x} ${y + r} L ${x - r * 0.28} ${y + r * 0.28} L ${x - r} ${y} L ${x - r * 0.28} ${y - r * 0.28} Z" fill="#ffe6a6" opacity="${op}"/>`;

  const rayos = Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + 0.1;
    const r1 = 330 + (i % 2) * 30, r2 = r1 + 90 + (i % 3) * 40;
    return `<line x1="${(540 + Math.cos(a) * r1).toFixed(1)}" y1="${(815 + Math.sin(a) * r1).toFixed(1)}" x2="${(540 + Math.cos(a) * r2).toFixed(1)}" y2="${(815 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffb347" stroke-width="${i % 3 === 0 ? 10 : 5}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.5 : 0.28}"/>`;
  }).join("");

  const barra = `
  <g>
    <line x1="212" y1="736" x2="868" y2="736" stroke="#0a0b12" stroke-width="22" stroke-linecap="round"/>
    <line x1="212" y1="736" x2="868" y2="736" stroke="url(#gOroV)" stroke-width="12" stroke-linecap="round"/>
    <line x1="226" y1="730" x2="854" y2="730" stroke="#fff8e2" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
    <circle cx="208" cy="736" r="11" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="6"/>
    <circle cx="872" cy="736" r="11" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="6"/>
    <rect x="214" y="648" width="50" height="176" rx="17" fill="url(#hCamRojo)" stroke="#0a0b12" stroke-width="8"/>
    <path d="M 228 668 L 228 792" stroke="#ffd6cf" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
    <rect x="262" y="682" width="32" height="108" rx="12" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="7"/>
    <rect x="816" y="648" width="50" height="176" rx="17" fill="url(#hCamRojo)" stroke="#0a0b12" stroke-width="8"/>
    <path d="M 830 668 L 830 792" stroke="#ffd6cf" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
    <rect x="786" y="682" width="32" height="108" rx="12" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="7"/>
  </g>`;

  const svg = `
  <circle cx="540" cy="810" r="390" fill="#ff9a45" opacity="0.3" filter="url(#fGlowXL)"/>
  <circle cx="540" cy="810" r="252" fill="url(#gSol)" opacity="0.9"/>
  ${rayos}
  <path d="M 0 1272 Q 540 1240 1080 1272 L 1080 1920 L 0 1920 Z" fill="url(#gArena)"/>
  <path d="M 0 1272 Q 540 1240 1080 1272" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.45"/>
  <ellipse cx="540" cy="1268" rx="320" ry="38" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  <ellipse cx="540" cy="1268" rx="250" ry="24" fill="none" stroke="#ffd27a" stroke-width="4" opacity="0.4"/>
  <ellipse cx="540" cy="1268" rx="250" ry="24" fill="none" stroke="#ffd27a" stroke-width="14" opacity="0.28" filter="url(#fGlowS)"/>
  ${barra}
  ${h}
  <g>
    ${chispa(706, 712, 28)}${chispa(780, 706, 16, 0.85)}${chispa(372, 706, 22)}${chispa(306, 716, 13, 0.8)}
    <path d="M 700 700 L 744 656 M 736 716 L 788 690 M 380 700 L 340 660" stroke="#ffe6a6" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  </g>
  ${particulas(404, 40, 40, 1040, 130, 1240, "#ffe2b0")}
  ${sparkle(250, 600, 24)}${sparkle(852, 470, 20)}${sparkle(180, 980, 16)}${sparkle(900, 1020, 18)}${sparkle(880, 900, 14)}`;

  page({
    file: "04-fuerza.html",
    kicker: "HUMANOS 04",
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
  const cerdo = `
  <g>
    <rect x="644" y="1186" width="54" height="62" rx="15" fill="url(#gOroSide)" stroke="#0a0b12" stroke-width="8"/>
    <rect x="796" y="1186" width="54" height="62" rx="15" fill="url(#gOroSide)" stroke="#0a0b12" stroke-width="8"/>
    <path d="M 922 1040 C 974 1014 992 1064 954 1080 C 934 1090 934 1108 954 1104" fill="none" stroke="#0a0b12" stroke-width="22" stroke-linecap="round"/>
    <path d="M 922 1040 C 974 1014 992 1064 954 1080 C 934 1090 934 1108 954 1104" fill="none" stroke="url(#gOroV)" stroke-width="11" stroke-linecap="round"/>
    <path d="M 642 998 Q 642 938 700 950 L 692 1004 Z" fill="url(#gOro)" stroke="#0a0b12" stroke-width="8" stroke-linejoin="round"/>
    <ellipse cx="745" cy="1094" rx="180" ry="134" fill="url(#gOro)" stroke="#0a0b12" stroke-width="9"/>
    <path d="M 610 1030 Q 640 980 706 972" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round" opacity="0.5"/>
    <path d="M 856 1000 Q 890 1040 888 1100" fill="none" stroke="#7a4a10" stroke-width="8" stroke-linecap="round" opacity="0.35"/>
    <ellipse cx="586" cy="1110" rx="50" ry="41" fill="url(#gOroR)" stroke="#0a0b12" stroke-width="9"/>
    <ellipse cx="570" cy="1108" rx="6.5" ry="10" fill="#6e420d"/>
    <ellipse cx="596" cy="1108" rx="6.5" ry="10" fill="#6e420d"/>
    <circle cx="646" cy="1032" r="10" fill="#0a0b12"/>
    <circle cx="642.5" cy="1028.5" r="3.4" fill="#fffdf8"/>
    <g transform="rotate(-5 742 968)">
      <rect x="704" y="956" width="76" height="20" rx="10" fill="#2a1a08" stroke="#0a0b12" stroke-width="6"/>
      <rect x="712" y="961" width="60" height="6" rx="3" fill="#000" opacity="0.6"/>
    </g>
  </g>`;

  const h = humano({
    hip: [350, 1000],
    neck: [402, 852],
    armL: { hand: [314, 1000], side: 1 },
    armR: { hand: [612, 906], side: 1 },
    legL: { ankle: [288, 1248], toe: [240, 1256], side: 1 },
    legR: { ankle: [400, 1248], toe: [448, 1256], side: -1 },
    cam: "hCamTeal", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "corto", face: "feliz", mouth: "sonrisa",
    shadow: [350, 1266, 160, 15],
  });

  const moneda = coinDisk(662, 928, 32);

  const svg = `
  <circle cx="690" cy="930" r="330" fill="#f2b544" opacity="0.22" filter="url(#fGlowXL)"/>
  <circle cx="700" cy="900" r="180" fill="#ffd27a" opacity="0.18" filter="url(#fGlow)"/>
  <path d="M 0 1248 L 1080 1248 L 1080 1920 L 0 1920 Z" fill="url(#gPiso)"/>
  <line x1="0" y1="1248" x2="1080" y2="1248" stroke="#ffd98a" stroke-width="4" opacity="0.4"/>
  <ellipse cx="745" cy="1262" rx="220" ry="20" fill="#ffcf7a" opacity="0.16" filter="url(#fGlowS)"/>
  <ellipse cx="745" cy="1258" rx="210" ry="18" fill="rgba(0,0,0,0.5)" filter="url(#fSombra)"/>
  ${cerdo}
  ${h}
  <g>
    <path d="M 672 944 Q 706 962 724 962" fill="none" stroke="#ffe6a6" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 13" opacity="0.8"/>
    ${moneda}
    ${coinDisk(694, 976, 24)}
  </g>
  <g fill="#ffe6a6" opacity="0.85">
    <circle cx="668" cy="886" r="5"/><circle cx="628" cy="880" r="3.5"/><circle cx="704" cy="876" r="3.5"/>
    <circle cx="520" cy="1000" r="5" opacity="0.6"/><circle cx="898" cy="1160" r="4" opacity="0.6"/>
  </g>
  ${particulas(505, 36, 40, 1040, 130, 1200, "#ffe2b0")}
  ${sparkle(690, 800, 24)}${sparkle(820, 760, 18)}${sparkle(560, 780, 16)}${sparkle(920, 900, 18)}${sparkle(250, 620, 20)}${sparkle(920, 560, 16)}${sparkle(210, 1010, 14)}`;

  page({
    file: "05-ahorro.html",
    kicker: "HUMANOS 05",
    titulo: "AHORRO",
    sub: "CADA MONEDA CUENTA",
    bg: "radial-gradient(ellipse 66% 48% at 64% 44%, #0f3a3c 0%, rgba(6,10,16,0) 66%), linear-gradient(180deg,#051016 0%,#071018 55%,#05070c 100%)",
    svg: `<defs>
      <linearGradient id="gPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12262e"/><stop offset="0.4" stop-color="#0a1219"/><stop offset="1" stop-color="#05070b"/></linearGradient>
    </defs>${svg}`,
  });
}

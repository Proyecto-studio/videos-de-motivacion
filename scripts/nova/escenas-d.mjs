// NOVA · escenas 08–10
import { page, sparkle, particulas, rnd } from "./base.mjs";
import { robot } from "./robot.mjs";

/* 08 · VALENTÍA ----------------------------------------------------- */
export function s08() {
  const nova = robot({
    hip: [510, 840],
    neck: [620, 710],
    armR: { hand: [790, 700], side: 1 },
    armL: { hand: [430, 660], side: -1 },
    legR: { ankle: [700, 920], toe: [752, 926], side: -1 },
    legL: { ankle: [300, 900], toe: [252, 906], side: 1 },
    eyes: "enfoque",
    bufanda: { side: -1, len: 1.3, lift: 0.4 },
    scale: 1.04,
  });

  const rayos = Array.from({ length: 16 }, (_, i) => {
    const a = -Math.PI * 0.92 + (i / 15) * Math.PI * 0.84;
    const r1 = 250, r2 = 540 + (i % 3) * 90;
    return `<line x1="${(540 + Math.cos(a) * r1).toFixed(1)}" y1="${(1260 + Math.sin(a) * r1).toFixed(1)}" x2="${(540 + Math.cos(a) * r2).toFixed(1)}" y2="${(1260 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 8 : 4}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.4 : 0.22}"/>`;
  }).join("");

  const lineas = [[40, 250, 640], [20, 210, 700], [70, 300, 760], [30, 190, 830], [60, 230, 890], [20, 150, 940]]
    .map(([x1, x2, y]) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#ffe6b0" stroke-width="7" stroke-linecap="round" opacity="0.4"/>`).join("");

  const svg = `
  <circle cx="540" cy="1130" r="400" fill="#ffab45" opacity="0.34" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="540" cy="1260" r="236" fill="url(#gSol)"/>
  <ellipse cx="540" cy="1040" rx="480" ry="42" fill="#ffcf7a" opacity="0.22" filter="url(#fGlow)"/>
  ${lineas}
  <path d="M 0 1052 L 332 1052 L 300 1180 L 322 1300 L 286 1420 L 300 1560 L 0 1560 Z" fill="url(#gRocaL)"/>
  <path d="M 0 1052 L 332 1052" stroke="#ffd98a" stroke-width="8" opacity="0.75" stroke-linecap="round"/>
  <path d="M 332 1052 L 300 1180 L 322 1300 L 286 1420 L 300 1560" fill="none" stroke="#ffd98a" stroke-width="4" opacity="0.35"/>
  <path d="M 40 1070 L 120 1180 M 130 1062 L 230 1190 M 70 1230 L 150 1320 M 190 1260 L 240 1340" fill="none" stroke="#ffd2a0" stroke-width="4" opacity="0.2" stroke-linecap="round"/>
  <path d="M 742 990 L 1080 990 L 1080 1560 L 752 1560 L 778 1400 L 748 1260 L 772 1120 Z" fill="url(#gRocaR)"/>
  <path d="M 742 990 L 1080 990" stroke="#ffe2a0" stroke-width="8" opacity="0.9" stroke-linecap="round"/>
  <path d="M 742 990 L 1080 990" stroke="#ffe2a0" stroke-width="26" opacity="0.35" filter="url(#fGlowS)"/>
  <path d="M 742 990 L 772 1120 L 748 1260 L 778 1400 L 752 1560" fill="none" stroke="#ffe2a0" stroke-width="4" opacity="0.4"/>
  <path d="M 820 1010 L 900 1120 M 960 1010 L 1020 1100 M 860 1160 L 940 1250 M 990 1220 L 1040 1300" fill="none" stroke="#ffd2a0" stroke-width="4" opacity="0.2" stroke-linecap="round"/>
  ${nova}
  <g>
    <circle cx="842" cy="566" r="84" fill="#ffcf7a" opacity="0.45" filter="url(#fGlow)"/>
    ${sparkle(842, 566, 46, "#fff3d0")}
    <circle cx="842" cy="566" r="14" fill="#fffdf4"/>
  </g>
  ${particulas(88, 50, 30, 1050, 130, 1040, "#ffe9c0")}
  ${sparkle(712, 640, 18)}${sparkle(770, 606, 14)}${sparkle(300, 560, 20)}${sparkle(930, 420, 18)}${sparkle(160, 820, 16)}${sparkle(960, 900, 16)}`;

  page({
    file: "08-valentia.html",
    kicker: "NOVA 08",
    titulo: "VALENTÍA",
    sub: "EL SALTO EMPIEZA EN LA MENTE",
    tituloTam: 160,
    bg: "radial-gradient(ellipse 76% 46% at 50% 60%, #8f3a1c 0%, rgba(30,12,14,0) 64%), linear-gradient(180deg,#120a1c 0%,#331420 34%,#160b0e 70%,#05060a 100%)",
    svg: `<defs>
      <linearGradient id="gRocaL" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#4a2a1a"/><stop offset="0.3" stop-color="#22120e"/><stop offset="1" stop-color="#080609"/></linearGradient>
      <linearGradient id="gRocaR" x1="0.3" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a1c"/><stop offset="0.25" stop-color="#2c1a10"/><stop offset="1" stop-color="#080609"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 09 · EQUIPO ------------------------------------------------------- */
export function s09() {
  const puntos = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? 112 : 48;
    return `${(548 + Math.cos(a) * rr).toFixed(1)},${(878 + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");

  const nova = robot({
    hip: [335, 1030],
    neck: [352, 862],
    armR: { hand: [474, 920], side: 1 },
    armL: { hand: [262, 1010], side: 1 },
    legL: { ankle: [270, 1258], toe: [226, 1266], side: 1 },
    legR: { ankle: [420, 1254], toe: [466, 1262], side: -1 },
    eyes: "feliz",
    bufanda: { side: -1, len: 0.95, lift: 0.9 },
  });

  const mini = robot({
    hip: [742, 1090],
    neck: [730, 968],
    armL: { hand: [636, 918], side: -1 },
    armR: { hand: [808, 1082], side: -1 },
    legL: { ankle: [700, 1258], toe: [668, 1266], side: 1 },
    legR: { ankle: [788, 1256], toe: [822, 1264], side: -1 },
    eyes: "feliz",
    bufanda: { color: "rTeal", side: 1, len: 0.85, lift: 1.05 },
    scale: 0.72,
    headTilt: 4,
  });

  const destellos = Array.from({ length: 14 }, (_, i) => {
    const a = (-Math.PI * 5) / 6 + (i / 13) * (Math.PI * 5) / 3;
    const r1 = 132, r2 = i % 2 === 0 ? 204 : 172;
    return `<line x1="${(548 + Math.cos(a) * r1).toFixed(1)}" y1="${(878 + Math.sin(a) * r1).toFixed(1)}" x2="${(548 + Math.cos(a) * r2).toFixed(1)}" y2="${(878 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 2 === 0 ? 8 : 5}" stroke-linecap="round" opacity="${i % 2 === 0 ? 0.55 : 0.35}"/>`;
  }).join("");

  const svg = `
  <circle cx="548" cy="878" r="330" fill="#ffbf5e" opacity="0.3" filter="url(#fGlowXL)"/>
  ${destellos}
  <path d="M 0 1266 L 1080 1266 L 1080 1920 L 0 1920 Z" fill="url(#gPiso)"/>
  <line x1="0" y1="1266" x2="1080" y2="1266" stroke="#ffd98a" stroke-width="4" opacity="0.4"/>
  <ellipse cx="345" cy="1272" rx="160" ry="16" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  <ellipse cx="748" cy="1272" rx="112" ry="13" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>
  <circle cx="548" cy="878" r="170" fill="#ffcf7a" opacity="0.34" filter="url(#fGlow)"/>
  <g filter="url(#fHero)">
    <polygon points="${puntos}" fill="url(#gOroV)" stroke="#fff6dd" stroke-width="10" stroke-linejoin="round"/>
    <polygon points="${puntos}" transform="translate(548 878) scale(0.62) translate(-548 -878)" fill="none" stroke="#8a5312" stroke-width="9" opacity="0.4" stroke-linejoin="round"/>
    <path d="M 506 838 Q 536 806 574 810" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.55"/>
  </g>
  ${nova}
  ${mini}
  <g>
    ${sparkle(500, 760, 24)}${sparkle(610, 800, 16)}${sparkle(470, 960, 14)}${sparkle(660, 1000, 18)}${sparkle(880, 1080, 14)}
  </g>
  ${particulas(99, 40, 30, 1050, 130, 1240, "#ffe2b0")}
  ${sparkle(230, 620, 20)}${sparkle(900, 520, 22)}${sparkle(160, 900, 16)}${sparkle(960, 820, 16)}${sparkle(820, 300, 14)}`;

  page({
    file: "09-equipo.html",
    kicker: "NOVA 09",
    titulo: "EQUIPO",
    sub: "JUNTOS SE LLEGA MÁS LEJOS",
    bg: "radial-gradient(ellipse 70% 48% at 50% 46%, #4a3212 0%, rgba(8,9,14,0) 66%), linear-gradient(180deg,#0c0a12 0%,#0a0a10 55%,#05060a 100%)",
    svg: `<defs>
      <linearGradient id="gPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1e12"/><stop offset="0.4" stop-color="#130e0b"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

/* 10 · ÉXITO -------------------------------------------------------- */
export function s10() {
  const nova = robot({
    hip: [540, 914],
    neck: [540, 746],
    armR: { hand: [700, 648], side: -1 },
    armL: { hand: [380, 648], side: 1 },
    legL: { ankle: [468, 1152], toe: [422, 1160], side: 1 },
    legR: { ankle: [616, 1152], toe: [664, 1160], side: -1 },
    eyes: "feliz",
    bufanda: { side: -1, len: 1.15, lift: 1.1 },
  });

  const rayos = Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2 + 0.08;
    const r1 = 330 + (i % 2) * 24, r2 = r1 + 80 + (i % 3) * 50;
    return `<line x1="${(540 + Math.cos(a) * r1).toFixed(1)}" y1="${(870 + Math.sin(a) * r1).toFixed(1)}" x2="${(540 + Math.cos(a) * r2).toFixed(1)}" y2="${(870 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 3 === 0 ? 10 : 5}" stroke-linecap="round" opacity="${i % 3 === 0 ? 0.5 : 0.26}"/>`;
  }).join("");

  const r = rnd(1010);
  const colores = ["#ffd27a", "#ff6f66", "#f4f0e4", "#6ee7d0", "#f2b544"];
  const confeti = Array.from({ length: 54 }, () => {
    const x = 40 + r() * 1000, y = 130 + r() * 760, w = 9 + r() * 10, h = 5 + r() * 7;
    const rot = Math.floor(r() * 180), c = colores[Math.floor(r() * colores.length)];
    return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${c}" opacity="${(0.5 + r() * 0.45).toFixed(2)}" transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }).join("");

  const svg = `
  <circle cx="540" cy="860" r="400" fill="#ffab45" opacity="0.34" filter="url(#fGlowXL)"/>
  ${rayos}
  <circle cx="540" cy="870" r="300" fill="url(#gSol)" opacity="0.92"/>
  ${confeti}
  <path d="M 0 1420 L 300 1280 L 440 1182 L 540 1196 L 640 1180 L 760 1260 L 1080 1340 L 1080 1920 L 0 1920 Z" fill="url(#gMonte)"/>
  <path d="M 0 1420 L 300 1280 L 440 1182 L 540 1196 L 640 1180 L 760 1260 L 1080 1340" fill="none" stroke="#ffe2a0" stroke-width="6" opacity="0.65" stroke-linejoin="round"/>
  <path d="M 0 1420 L 300 1280 L 440 1182 L 540 1196 L 640 1180 L 760 1260 L 1080 1340" fill="none" stroke="#ffe2a0" stroke-width="24" opacity="0.3" filter="url(#fGlowS)"/>
  <path d="M 440 1182 L 500 1300 L 470 1420 M 640 1180 L 600 1320 L 640 1440 M 300 1280 L 250 1360" fill="none" stroke="#ffd2a0" stroke-width="4" opacity="0.2" stroke-linecap="round"/>
  ${nova}
  <g>
    <circle cx="540" cy="500" r="90" fill="#ffcf7a" opacity="0.5" filter="url(#fGlow)"/>
    ${sparkle(540, 500, 50, "#fff6dd")}
    <circle cx="540" cy="500" r="15" fill="#fffdf4"/>
  </g>
  ${particulas(110, 40, 30, 1050, 130, 1150, "#ffe2b0")}
  ${sparkle(240, 760, 22)}${sparkle(850, 720, 24)}${sparkle(160, 1020, 18)}${sparkle(930, 1040, 18)}${sparkle(360, 560, 16)}${sparkle(740, 560, 16)}`;

  page({
    file: "10-exito.html",
    kicker: "NOVA 10",
    titulo: "ÉXITO",
    sub: "EL PREMIO DE LA DISCIPLINA",
    tituloTam: 176,
    bg: "radial-gradient(ellipse 76% 48% at 50% 46%, #6a2a16 0%, rgba(20,9,10,0) 64%), linear-gradient(180deg,#160c1c 0%,#3a1620 34%,#120a0d 70%,#05060a 100%)",
    svg: `<defs>
      <linearGradient id="gMonte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f2114"/><stop offset="0.3" stop-color="#1d100c"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

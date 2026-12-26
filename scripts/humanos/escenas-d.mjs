// HUMANOS · escenas 08–10
import { page, sparkle, particulas, rnd } from "./base.mjs";
import { humano } from "./humano.mjs";

/* 08 · VALENTÍA ----------------------------------------------------- */
export function s08() {
  const h = humano({
    hip: [520, 830],
    neck: [590, 740],
    armR: { hand: [755, 715], side: 1 },
    armL: { hand: [410, 785], side: -1 },
    legR: { ankle: [670, 940], toe: [718, 950], side: -1 },
    legL: { ankle: [330, 905], toe: [282, 912], side: 1 },
    cam: "hCamRojo", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "corto", face: "enfoque", mouth: "abierta",
    scale: 1.03, headTilt: 6,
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
  ${h}
  <g>
    <circle cx="838" cy="590" r="84" fill="#ffcf7a" opacity="0.45" filter="url(#fGlow)"/>
    ${sparkle(838, 590, 46, "#fff3d0")}
    <circle cx="838" cy="590" r="14" fill="#fffdf4"/>
  </g>
  ${particulas(808, 50, 30, 1050, 130, 1000, "#ffe9c0")}
  ${sparkle(712, 646, 18)}${sparkle(770, 612, 14)}${sparkle(300, 560, 20)}${sparkle(930, 420, 18)}${sparkle(160, 820, 16)}${sparkle(960, 880, 16)}`;

  page({
    file: "08-valentia.html",
    kicker: "HUMANOS 08",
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
  const estrella = "544,762 560.5,809.3 610.6,810.4 570.6,840.7 585.2,888.6 544,860 502.8,888.6 517.4,840.7 477.4,810.4 527.5,809.3";

  const rayos = Array.from({ length: 14 }, (_, i) => {
    const a = (-Math.PI * 6) / 7 + (i / 13) * (Math.PI * 12) / 7;
    const r1 = 96, r2 = i % 2 === 0 ? 176 : 140;
    return `<line x1="${(544 + Math.cos(a) * r1).toFixed(1)}" y1="${(832 + Math.sin(a) * r1).toFixed(1)}" x2="${(544 + Math.cos(a) * r2).toFixed(1)}" y2="${(832 + Math.sin(a) * r2).toFixed(1)}" stroke="#ffd27a" stroke-width="${i % 2 === 0 ? 8 : 5}" stroke-linecap="round" opacity="${i % 2 === 0 ? 0.55 : 0.35}"/>`;
  }).join("");

  const izquierda = humano({
    hip: [335, 1000],
    neck: [362, 846],
    armL: { hand: [280, 1000], side: 1 },
    armR: { hand: [532, 884], side: 1 },
    legL: { ankle: [270, 1250], toe: [222, 1258], side: 1 },
    legR: { ankle: [400, 1250], toe: [448, 1258], side: -1 },
    cam: "hCamTeal", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "corto", face: "feliz", mouth: "abierta",
    shadow: [345, 1268, 165, 15],
  });

  const derecha = humano({
    hip: [660, 1068],
    neck: [644, 952],
    armL: { hand: [552, 888], side: 1 },
    armR: { hand: [760, 1010], side: -1 },
    legL: { ankle: [612, 1250], toe: [570, 1258], side: 1 },
    legR: { ankle: [712, 1250], toe: [752, 1258], side: -1 },
    cam: "hCamVioleta", pant: "hPantalon2", zap: "hZapatoRojo", piel: "hPiel2",
    pelo: "hPelo3", hair: "mozo", face: "feliz", mouth: "abierta",
    shadow: [662, 1268, 122, 13], scale: 0.8,
  });

  const svg = `
  <circle cx="544" cy="850" r="330" fill="#ffbf5e" opacity="0.3" filter="url(#fGlowXL)"/>
  ${rayos}
  <path d="M 0 1262 L 1080 1262 L 1080 1920 L 0 1920 Z" fill="url(#gPiso)"/>
  <line x1="0" y1="1262" x2="1080" y2="1262" stroke="#ffd98a" stroke-width="4" opacity="0.4"/>
  <circle cx="544" cy="832" r="170" fill="#ffcf7a" opacity="0.34" filter="url(#fGlow)"/>
  <g>
    <polygon points="${estrella}" fill="#ffcf7a" opacity="0.6" filter="url(#fGlow)"/>
    <polygon points="${estrella}" fill="url(#gOroV)" stroke="#0a0b12" stroke-width="8" stroke-linejoin="round"/>
    <polygon points="${estrella}" transform="translate(544 832) scale(0.6) translate(-544 -832)" fill="none" stroke="#fff3d0" stroke-width="5" opacity="0.75" stroke-linejoin="round"/>
    <path d="M 508 800 Q 534 772 568 776" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
  </g>
  ${izquierda}
  ${derecha}
  <g>
    ${sparkle(506, 742, 20)}${sparkle(600, 748, 14)}${sparkle(480, 930, 14)}${sparkle(640, 960, 16)}${sparkle(868, 1090, 14)}${sparkle(210, 790, 12)}
    <path d="M 498 766 L 470 730 M 590 768 L 622 734 M 544 730 L 544 694" stroke="#ffe6a6" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  </g>
  ${particulas(909, 40, 30, 1050, 130, 1240, "#ffe2b0")}
  ${sparkle(220, 640, 20)}${sparkle(900, 520, 22)}${sparkle(160, 900, 16)}${sparkle(960, 840, 16)}${sparkle(820, 300, 14)}`;

  page({
    file: "09-equipo.html",
    kicker: "HUMANOS 09",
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
  const h = humano({
    hip: [540, 930],
    neck: [540, 772],
    armL: { hand: [395, 660], side: 1 },
    armR: { hand: [685, 660], side: -1 },
    legL: { ankle: [470, 1178], toe: [420, 1188], side: 1 },
    legR: { ankle: [610, 1178], toe: [660, 1188], side: -1 },
    cam: "hCamRojo", pant: "hPantalon", zap: "hZapato", piel: "hPiel",
    pelo: "hPelo", hair: "mozoLargo", face: "feliz", mouth: "abierta",
    shadow: [540, 1206, 120, 12],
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
  ${h}
  <g>
    <circle cx="540" cy="548" r="90" fill="#ffcf7a" opacity="0.5" filter="url(#fGlow)"/>
    ${sparkle(540, 548, 50, "#fff6dd")}
    <circle cx="540" cy="548" r="15" fill="#fffdf4"/>
  </g>
  ${particulas(1010, 40, 30, 1050, 130, 1150, "#ffe2b0")}
  ${sparkle(240, 760, 22)}${sparkle(850, 720, 24)}${sparkle(160, 1020, 18)}${sparkle(930, 1040, 18)}${sparkle(350, 560, 16)}${sparkle(740, 560, 16)}`;

  page({
    file: "10-exito.html",
    kicker: "HUMANOS 10",
    titulo: "ÉXITO",
    sub: "EL PREMIO DE LA DISCIPLINA",
    tituloTam: 176,
    bg: "radial-gradient(ellipse 76% 48% at 50% 46%, #6a2a16 0%, rgba(20,9,10,0) 64%), linear-gradient(180deg,#160c1c 0%,#3a1620 34%,#120a0d 70%,#05060a 100%)",
    svg: `<defs>
      <linearGradient id="gMonte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f2114"/><stop offset="0.3" stop-color="#1d100c"/><stop offset="1" stop-color="#07060a"/></linearGradient>
    </defs>${svg}`,
  });
}

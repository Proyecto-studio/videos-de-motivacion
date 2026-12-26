// Personaje humano simple (SVG): cabeza con pelo y cara, camiseta, pantalón y zapatillas.
import { ik, lerpPt } from "./base.mjs";

const OUTL = "#0a0b12";
const D2R = Math.PI / 180;

const seg = (a, b, w, fill, ow = 8, hi = true) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  let nx = -dy / l, ny = dx / l;
  if (ny > 0) { nx = -nx; ny = -ny; }
  const hx = nx * w * 0.2, hy = ny * w * 0.2;
  return `
    <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${OUTL}" stroke-width="${(w + ow * 2).toFixed(1)}" stroke-linecap="round"/>
    <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>
    ${hi ? `<line x1="${(a[0] + hx).toFixed(1)}" y1="${(a[1] + hy).toFixed(1)}" x2="${(b[0] + hx).toFixed(1)}" y2="${(b[1] + hy).toFixed(1)}" stroke="#fffaf0" stroke-width="${(w * 0.24).toFixed(1)}" stroke-linecap="round" opacity="0.4"/>` : ""}`;
};

const mano = (p, piel) => `
  <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="22" fill="url(#${piel})" stroke="${OUTL}" stroke-width="7.5"/>
  <path d="M ${(p[0] - 15).toFixed(1)} ${(p[1] - 2).toFixed(1)} A 18 18 0 0 1 ${p[0].toFixed(1)} ${(p[1] - 17).toFixed(1)}" fill="none" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round" opacity="0.45"/>`;

const zapato = (ankle, toe, color = "hZapato") => {
  const dx = toe[0] - ankle[0], dy = toe[1] - ankle[1];
  const l = Math.hypot(dx, dy) || 1;
  let nx = -dy / l, ny = dx / l;
  if (ny < 0) { nx = -nx; ny = -ny; }
  const sole = color === "hZapato" ? "#f2b544" : "#f4f0e4";
  const a = [ankle[0], ankle[1]], t = [toe[0], toe[1]];
  return `
    <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${t[0].toFixed(1)}" y2="${t[1].toFixed(1)}" stroke="${OUTL}" stroke-width="48" stroke-linecap="round"/>
    <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${t[0].toFixed(1)}" y2="${t[1].toFixed(1)}" stroke="url(#${color})" stroke-width="33" stroke-linecap="round"/>
    <line x1="${(a[0] + nx * 10).toFixed(1)}" y1="${(a[1] + ny * 10).toFixed(1)}" x2="${(t[0] + nx * 10).toFixed(1)}" y2="${(t[1] + ny * 10).toFixed(1)}" stroke="${sole}" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
    <line x1="${(a[0] - nx * 9).toFixed(1)}" y1="${(a[1] - ny * 9).toFixed(1)}" x2="${(t[0] - nx * 9).toFixed(1)}" y2="${(t[1] - ny * 9).toFixed(1)}" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`;
};

const ojos = (face) => {
  const eye = (x, y = 5) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${OUTL}"/><circle cx="${x - 2.6}" cy="${y - 2.8}" r="2.4" fill="#fffdf8"/>`;
  const arco = (x, y = 5) => `<path d="M ${x - 11} ${y} Q ${x} ${y - 12} ${x + 11} ${y}" fill="none" stroke="${OUTL}" stroke-width="7" stroke-linecap="round"/>`;
  switch (face) {
    case "feliz":
      return `${arco(-24)}${arco(24)}`;
    case "guino":
      return `${eye(-24)}${arco(24)}`;
    case "enfoque":
      return `
        <path d="M -37 -7 L -13 1 M 37 -7 L 13 1" fill="none" stroke="${OUTL}" stroke-width="7" stroke-linecap="round"/>
        ${eye(-24, 10)}${eye(24, 10)}`;
    case "sorpresa":
      return [-24, 24].map((x) => `<circle cx="${x}" cy="5" r="11" fill="#fffdf8" stroke="${OUTL}" stroke-width="5.5"/><circle cx="${x}" cy="6" r="5" fill="${OUTL}"/>`).join("");
    case "serio":
      return `${eye(-24)}${eye(24)}<path d="M -36 -8 L -13 -4 M 36 -8 L 13 -4" fill="none" stroke="${OUTL}" stroke-width="6.5" stroke-linecap="round"/>`;
    default:
      return `${eye(-24)}${eye(24)}`;
  }
};

const boca = (tipo) => {
  switch (tipo) {
    case "abierta":
      return `<path d="M -15 27 Q 0 50 15 27 Z" fill="#7a221c" stroke="${OUTL}" stroke-width="6.5" stroke-linejoin="round"/>`;
    case "recta":
      return `<path d="M -12 33 L 12 33" fill="none" stroke="${OUTL}" stroke-width="6.5" stroke-linecap="round"/>`;
    case "o":
      return `<ellipse cx="0" cy="34" rx="7" ry="9" fill="#7a221c" stroke="${OUTL}" stroke-width="6"/>`;
    case "sonrisa":
      return `<path d="M -14 27 Q 0 42 14 27" fill="none" stroke="${OUTL}" stroke-width="6.5" stroke-linecap="round"/>`;
    default:
      return `<path d="M -16 26 Q 0 44 16 26" fill="none" stroke="${OUTL}" stroke-width="6.5" stroke-linecap="round"/>`;
  }
};

const pelo = (estilo, color) => {
  const F = `fill="url(#${color})" stroke="${OUTL}" stroke-width="9" stroke-linejoin="round"`;
  const cap = `<path d="M -63 -8 A 64 64 0 0 1 63 -8 C 56 -30 36 -42 14 -36 C -6 -46 -40 -40 -50 -20 C -58 -18 -62 -14 -63 -8 Z" ${F}/>`;
  const capLargo = `<path d="M -63 -6 A 64 64 0 0 1 63 -6 C 60 -26 44 -40 22 -38 C 2 -46 -38 -42 -50 -20 C -58 -16 -62 -12 -63 -6 Z" ${F}/>`;
  const lockL = `<path d="M -62 -18 C -82 8 -84 48 -68 72 L -44 62 C -58 40 -58 10 -52 -16 Z" ${F}/>`;
  const lockR = `<path d="M 62 -18 C 82 8 84 48 68 72 L 44 62 C 58 40 58 10 52 -16 Z" ${F}/>`;
  const lockLb = `<path d="M -62 -18 C -80 2 -80 30 -66 48 L -44 42 C -56 26 -56 6 -52 -16 Z" ${F}/>`;
  const lockRb = `<path d="M 62 -18 C 80 2 80 30 66 48 L 44 42 C 56 26 56 6 52 -16 Z" ${F}/>`;
  const nuca = `<path d="M -58 -6 L -58 30 Q 0 44 58 30 L 58 -6 Z" ${F}/>`;
  const mozo = `<circle cx="-2" cy="-78" r="25" ${F}/><circle cx="-2" cy="-58" r="7" fill="#f2b544" stroke="${OUTL}" stroke-width="4"/>`;
  switch (estilo) {
    case "largo":
      return { back: nuca, front: `${lockL}${lockR}${capLargo}` };
    case "bob":
      return { back: "", front: `${lockLb}${lockRb}${capLargo}` };
    case "mozo":
      return { back: "", front: `${cap}${mozo}` };
    case "mozoLargo":
      return { back: nuca, front: `${lockL}${lockR}${capLargo}${mozo}` };
    case "corto":
    default:
      return { back: "", front: cap };
  }
};

/**
 * humano({ hip, neck, armL, armR, legL, legR, ... })
 * Puntos (hip, neck, hands, ankles, toes) en coordenadas del lienzo 1080×1920.
 * Opciones: cam, pant, zap, piel, pelo (gradiente), hair, face, mouth, headTilt, scale, shadow, legSep
 */
export function humano(o) {
  const {
    hip, neck, legSep = 32, scale = 1, headTilt = 0,
    cam = "hCamTeal", pant = "hPantalon", zap = "hZapato", piel = "hPiel",
    pelo: peloCol = "hPelo", hair = "corto", face = "normal", mouth = "sonrisa", shadow,
    flip = false,
  } = o;
  const dx = neck[0] - hip[0], dy = neck[1] - hip[1];
  const L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L;
  const theta = Math.atan2(ux, -uy);
  const cos = Math.cos(theta), sin = Math.sin(theta);
  const deg = theta / D2R;
  const loc = (p) => {
    const px = p[0] - hip[0], py = p[1] - hip[1];
    return [px * cos + py * sin, -px * sin + py * cos];
  };

  // Piernas
  const pierna = (leg, side, back) => {
    if (!leg) return "";
    const hj = [side * legSep, 4];
    const ankle = loc(leg.ankle);
    const toe = loc(leg.toe);
    const knee = ik(hj, ankle, 128, 126, leg.side ?? 1);
    return `
      <g ${back ? 'opacity="0.94"' : ""}>
        ${seg(hj, knee, 58, `url(#${pant})`, 8, false)}
        ${seg(knee, ankle, 50, `url(#${back ? "hPantalon" : pant})`, 8, !back)}
        ${zapato(ankle, toe, zap)}
      </g>`;
  };

  // Brazos
  const brazo = (arm, side, back) => {
    if (!arm) return "";
    const sj = [side * 68, -(L - 28)];
    const hand = loc(arm.hand);
    const codo = ik(sj, hand, 82, 80, arm.side ?? 1);
    const muneca = lerpPt(hand, codo, 0.24);
    return `
      <g ${back ? 'opacity="0.94"' : ""}>
        ${seg(sj, codo, 48, `url(#${cam})`, 8, !back)}
        ${seg(codo, muneca, 42, `url(#${cam})`, 8, !back)}
        ${mano(hand, piel)}
      </g>`;
  };

  // Torso (camiseta) + cintura
  const torso = `
    <path d="M -74 ${(-L + 34).toFixed(1)} Q -76 ${(-L + 6).toFixed(1)} -48 ${(-L + 1).toFixed(1)} L 48 ${(-L + 1).toFixed(1)} Q 76 ${(-L + 6).toFixed(1)} 74 ${(-L + 34).toFixed(1)} L 54 10 L -54 10 Z" fill="url(#${cam})" stroke="${OUTL}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M -56 ${(-L + 36).toFixed(1)} Q -62 ${(-L * 0.62).toFixed(1)} -52 ${(-L * 0.3).toFixed(1)}" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round" opacity="0.38"/>
    <path d="M -27 ${(-L + 2).toFixed(1)} Q 0 ${(-L + 22).toFixed(1)} 27 ${(-L + 2).toFixed(1)}" fill="none" stroke="${OUTL}" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="-58" y="3" width="116" height="32" rx="14" fill="url(#${pant})" stroke="${OUTL}" stroke-width="8.5"/>
    <circle cx="0" cy="19" r="7" fill="url(#gOro)" stroke="${OUTL}" stroke-width="4"/>`;

  const cuello = `<rect x="-17" y="${(-L - 28).toFixed(1)}" width="34" height="46" rx="10" fill="url(#${piel})" stroke="${OUTL}" stroke-width="8"/>`;

  // Cabeza
  const headY = (-L - 64).toFixed(1);
  const hp = pelo(hair, peloCol);
  const cabeza = `
    <g transform="translate(0 ${headY}) rotate(${headTilt.toFixed(1)})">
      <g filter="url(#fHero)">
        ${hp.back}
        <circle cx="0" cy="0" r="61" fill="url(#${piel})" stroke="${OUTL}" stroke-width="9"/>
        <path d="M -50 6 Q -56 -26 -30 -44" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" opacity="0.3"/>
        <ellipse cx="-41" cy="24" rx="11" ry="6.5" fill="#ff7f6e" opacity="0.32"/>
        <ellipse cx="41" cy="24" rx="11" ry="6.5" fill="#ff7f6e" opacity="0.32"/>
        ${ojos(face)}
        ${boca(mouth)}
        ${hp.front}
      </g>
    </g>`;

  const sombra = shadow
    ? `<ellipse cx="${shadow[0]}" cy="${shadow[1]}" rx="${shadow[2]}" ry="${shadow[3]}" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>`
    : "";

  return `
${sombra}
<g transform="translate(${hip[0]} ${hip[1]}) scale(${scale}) rotate(${deg.toFixed(3)})">
  <g filter="url(#fHero)">
    ${pierna(o.legL, -1, true)}
    ${brazo(o.armL, -1, true)}
    ${pierna(o.legR, 1, false)}
    ${cuello}
    ${torso}
    ${cabeza}
    ${brazo(o.armR, 1, false)}
  </g>
</g>
${o.overlay || ""}`;
}

/** Mano suelta (para superponer sobre props en coordenadas del lienzo). */
export const manoHumana = mano;

/** Cabeza (centro) en coordenadas del lienzo para un humano dado. */
export function cabezaPos(hip, neck, scale = 1) {
  const dx = neck[0] - hip[0], dy = neck[1] - hip[1];
  const L = Math.hypot(dx, dy);
  const ux = dx / (L || 1), uy = dy / (L || 1);
  return [neck[0] + ux * 64 * scale, neck[1] + uy * 64 * scale];
}

/** Hombro en coordenadas del lienzo (lado -1 izquierdo, +1 derecho). */
export function hombroPos(hip, neck, side, scale = 1) {
  const dx = neck[0] - hip[0], dy = neck[1] - hip[1];
  const L = Math.hypot(dx, dy);
  const theta = Math.atan2(dx / L, -dy / L);
  const lx = side * 68, ly = -(L - 28);
  return [
    hip[0] + scale * (lx * Math.cos(theta) - ly * Math.sin(theta)),
    hip[1] + scale * (lx * Math.sin(theta) + ly * Math.cos(theta)),
  ];
}

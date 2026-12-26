// Robot "Nova": mascota articulada (SVG) con cabeza-visera, bufanda y núcleo dorado.
import { ik, lerpPt, norm } from "./base.mjs";

const OUTL = "#0a0b12";
const IV = "#efe6d2";
const IV_B = "#c6baa3";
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
    ${hi ? `<line x1="${(a[0] + hx).toFixed(1)}" y1="${(a[1] + hy).toFixed(1)}" x2="${(b[0] + hx).toFixed(1)}" y2="${(b[1] + hy).toFixed(1)}" stroke="#fffaf0" stroke-width="${(w * 0.24).toFixed(1)}" stroke-linecap="round" opacity="0.55"/>` : ""}`;
};

const joint = (p, r) => `
  <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="url(#gOroR)" stroke="${OUTL}" stroke-width="6"/>
  <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(r * 0.52).toFixed(1)}" fill="none" stroke="#7a4a10" stroke-width="${Math.max(2, r * 0.15).toFixed(1)}" opacity="0.55"/>
  <circle cx="${(p[0] - r * 0.26).toFixed(1)}" cy="${(p[1] - r * 0.3).toFixed(1)}" r="${(r * 0.2).toFixed(1)}" fill="#fff8e4" opacity="0.8"/>`;

const glove = (p) => `
  <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="29" fill="url(#rGuante)" stroke="${OUTL}" stroke-width="7"/>
  <path d="M ${(p[0] - 17).toFixed(1)} ${(p[1] - 13).toFixed(1)} A 22 22 0 0 1 ${(p[0] + 5).toFixed(1)} ${(p[1] - 20).toFixed(1)}" fill="none" stroke="#fff8e8" stroke-width="5" stroke-linecap="round" opacity="0.3"/>
  <circle cx="${p[0].toFixed(1)}" cy="${(p[1] + 2).toFixed(1)}" r="7" fill="none" stroke="#f2b544" stroke-width="4" opacity="0.8"/>`;

const botas = (ankle, toe, ancho = 46) => {
  const soleA = [ankle[0], ankle[1] + 24];
  const soleB = [toe[0], toe[1] + 24];
  return `
    <line x1="${soleA[0].toFixed(1)}" y1="${soleA[1].toFixed(1)}" x2="${soleB[0].toFixed(1)}" y2="${soleB[1].toFixed(1)}" stroke="#f2b544" stroke-width="12" stroke-linecap="round"/>
    <line x1="${soleA[0].toFixed(1)}" y1="${(soleA[1] - 2).toFixed(1)}" x2="${soleB[0].toFixed(1)}" y2="${(soleB[1] - 2).toFixed(1)}" stroke="${OUTL}" stroke-width="18" stroke-linecap="round" opacity="0.9"/>
    ${seg(ankle, toe, ancho, "url(#rBota)", 8, false)}
    ${joint(ankle, 21)}`;
};

const ojos = (tipo, ojo = "rOjo") => {
  const G = `fill="url(#${ojo})"`;
  const S = `fill="none" stroke="url(#${ojo})" stroke-width="10" stroke-linecap="round"`;
  switch (tipo) {
    case "feliz":
      return `<path d="M -40 4 Q -27 -15 -14 4" ${S}/><path d="M 14 4 Q 27 -15 40 4" ${S}/>`;
    case "enfoque":
      return `<path d="M -42 -10 L -14 -1 L -12 13 L -37 11 Z" ${G}/><path d="M 42 -10 L 14 -1 L 12 13 L 37 11 Z" ${G}/>`;
    case "sorpresa":
      return `<circle cx="-27" cy="0" r="12" ${G}/><circle cx="27" cy="0" r="12" ${G}/>`;
    case "guino":
      return `<rect x="-39" y="-13" width="22" height="26" rx="11" ${G}/><path d="M 14 4 Q 27 -15 40 4" ${S}/>`;
    case "cerrado":
      return `<path d="M -40 0 Q -27 11 -14 0" ${S}/><path d="M 14 0 Q 27 11 40 0" ${S}/>`;
    case "estrella":
      return [-27, 27].map((x) => `<path d="M ${x} -15 Q ${x + 3} -3 ${x + 15} 0 Q ${x + 3} 3 ${x} 15 Q ${x - 3} 3 ${x - 15} 0 Q ${x - 3} -3 ${x} -15 Z" ${G}/>`).join("");
    default:
      return `<rect x="-39" y="-13" width="22" height="26" rx="11" ${G}/><rect x="17" y="-13" width="22" height="26" rx="11" ${G}/>`;
  }
};

/**
 * robot({ hip, neck, armL, armR, legL, legR, headTilt, eyes, ojo, bufanda, legSep, scale, shadow, filter })
 * Puntos (hip, neck, hands, ankles, toes) en coordenadas del lienzo 1080×1920.
 */
export function robot(o) {
  const { hip, neck, legSep = 38, scale = 1, headTilt = 0, eyes = "normal", ojo = "rOjo", shadow } = o;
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

  const buf = o.bufanda === false ? null : { side: -1, len: 1, lift: 1, ...(typeof o.bufanda === "object" ? o.bufanda : {}) };
  let cola = "";
  if (buf) {
    const s = buf.side, k = buf.len, lf = buf.lift;
    const x0 = s * 46, y0 = -L + 14;
    cola = `<g opacity="${buf.op ?? 1}">
      <path d="M ${x0} ${y0} C ${x0 + s * 70 * k} ${y0 + 20} ${x0 + s * 128 * k} ${y0 - 26 * lf} ${x0 + s * 196 * k} ${y0 + 6} L ${x0 + s * 174 * k} ${y0 + 44} L ${x0 + s * 204 * k} ${y0 + 70} C ${x0 + s * 120 * k} ${y0 + 74} ${x0 + s * 58 * k} ${y0 + 50} ${x0} ${y0 + 40} Z" fill="url(#${buf.color || "rRojo"})" stroke="${OUTL}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M ${x0 + s * 34 * k} ${y0 + 24} C ${x0 + s * 90 * k} ${y0 + 32} ${x0 + s * 128 * k} ${y0 + 16 * lf} ${x0 + s * 168 * k} ${y0 + 28}" fill="none" stroke="#7a1813" stroke-width="6" stroke-linecap="round" opacity="0.4"/>
    </g>`;
  }

  // Piernas
  const legSvg = (leg, hx, back) => {
    if (!leg) return "";
    const hj = [hx, 4];
    const ankle = loc(leg.ankle);
    const toe = loc(leg.toe);
    const knee = ik(hj, ankle, 128, 126, leg.side ?? 1);
    const fill = back ? IV_B : IV;
    return `
      ${seg(hj, knee, 52, fill, 8, !back)}
      ${seg(knee, ankle, 47, fill, 8, !back)}
      ${joint(knee, 24)}
      ${botas(ankle, toe)}
    `;
  };

  // Brazos
  const brazo = (arm, side, back) => {
    if (!arm) return "";
    const sj = [side * 70, -(L - 30)];
    const hand = loc(arm.hand);
    const codo = ik(sj, hand, 82, 80, arm.side ?? 1);
    const fill = back ? IV_B : IV;
    const muneca = lerpPt(hand, codo, 0.24);
    return `
      ${seg(sj, codo, 42, fill, 8, !back)}
      ${joint(sj, 23)}
      ${seg(codo, hand, 38, fill, 8, !back)}
      ${joint(codo, 21)}
      <circle cx="${muneca[0].toFixed(1)}" cy="${muneca[1].toFixed(1)}" r="21" fill="url(#gOroV)" stroke="${OUTL}" stroke-width="6"/>
      ${glove(hand)}
    `;
  };

  const torsoY = -L * 0.58;
  const torso = `
    <rect x="-84" y="${(-L - 6).toFixed(1)}" width="168" height="${(L + 16).toFixed(1)}" rx="54" fill="url(#rCuerpo)" stroke="${OUTL}" stroke-width="9"/>
    <path d="M -58 ${(-L + 18).toFixed(1)} Q -74 ${(-L / 2).toFixed(1)} -60 -16" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
    <circle cx="0" cy="${torsoY.toFixed(1)}" r="58" fill="#ffd27a" opacity="0.4" filter="url(#fGlowS)"/>
    <circle cx="0" cy="${torsoY.toFixed(1)}" r="42" fill="url(#gOroR)" stroke="${OUTL}" stroke-width="7"/>
    <circle cx="0" cy="${torsoY.toFixed(1)}" r="31" fill="none" stroke="#7a4a10" stroke-width="5" opacity="0.55"/>
    <path d="M 7 ${(torsoY - 26).toFixed(1)} L -14 ${(torsoY + 2).toFixed(1)} L -2 ${(torsoY + 2).toFixed(1)} L -8 ${(torsoY + 26).toFixed(1)} L 15 ${(torsoY - 4).toFixed(1)} L 3 ${(torsoY - 4).toFixed(1)} Z" fill="#6e420d"/>
    <rect x="-42" y="${(-L * 0.24).toFixed(1)}" width="84" height="11" rx="5.5" fill="#9c8f74" opacity="0.45"/>
    <rect x="-42" y="${(-L * 0.24 + 22).toFixed(1)}" width="54" height="10" rx="5" fill="#9c8f74" opacity="0.35"/>
    <rect x="-86" y="-15" width="172" height="25" rx="11" fill="#1c2030" stroke="${OUTL}" stroke-width="6"/>
    <rect x="-23" y="-17" width="46" height="29" rx="8" fill="url(#gOroV)" stroke="${OUTL}" stroke-width="5"/>
  `;

  const collar = buf ? `<rect x="-74" y="${(-L - 16).toFixed(1)}" width="148" height="38" rx="17" fill="url(#${buf.color || "rRojo"})" stroke="${OUTL}" stroke-width="7"/>` : "";

  const head = `
    <g transform="translate(0 ${(-L - 58).toFixed(1)}) rotate(${headTilt})">
      <line x1="0" y1="-62" x2="0" y2="-96" stroke="${OUTL}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="0" cy="-108" r="32" fill="#ffd27a" opacity="0.5" filter="url(#fGlowS)"/>
      <circle cx="0" cy="-108" r="16" fill="url(#gOroR)" stroke="${OUTL}" stroke-width="6"/>
      <circle cx="-5" cy="-113" r="4" fill="#fffbe9" opacity="0.9"/>
      <circle cx="-86" cy="6" r="23" fill="url(#gOroR)" stroke="${OUTL}" stroke-width="6"/>
      <circle cx="-86" cy="6" r="9" fill="#1b1e2b"/>
      <circle cx="86" cy="6" r="23" fill="url(#gOroR)" stroke="${OUTL}" stroke-width="6"/>
      <circle cx="86" cy="6" r="9" fill="#1b1e2b"/>
      <rect x="-78" y="-64" width="156" height="128" rx="46" fill="url(#rCabeza)" stroke="${OUTL}" stroke-width="9"/>
      <path d="M -56 -44 Q -30 -54 0 -54" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
      <rect x="-57" y="-27" width="114" height="60" rx="28" fill="url(#rVisor)" stroke="#04050a" stroke-width="6"/>
      <path d="M -44 -14 Q -22 -22 2 -21" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.28"/>
      <g transform="translate(0 3)">${ojos(eyes, ojo)}</g>
    </g>`;

  const sombra = shadow
    ? `<ellipse cx="${shadow[0]}" cy="${shadow[1]}" rx="${shadow[2]}" ry="${shadow[3]}" fill="rgba(0,0,0,0.55)" filter="url(#fSombra)"/>`
    : "";

  return `
${sombra}
<g transform="translate(${hip[0]} ${hip[1]}) scale(${scale}) rotate(${deg.toFixed(3)})">
  <g filter="url(#fHero)">
    ${cola}
    ${legSvg(o.legL, -legSep, true)}
    ${brazo(o.armL, -1, true)}
    ${legSvg(o.legR, legSep, false)}
    ${torso}
    ${collar}
    ${head}
    ${brazo(o.armR, 1, false)}
  </g>
</g>`;
}

/** Punto del hombro en coordenadas del lienzo (útil para colocar props y manos). */
export function hombro(hip, neck, side, escala = 1) {
  const dx = neck[0] - hip[0], dy = neck[1] - hip[1];
  const L = Math.hypot(dx, dy);
  const theta = Math.atan2(dx / L, -dy / L);
  const lx = side * 70, ly = -(L - 30);
  return [
    hip[0] + escala * (lx * Math.cos(theta) - ly * Math.sin(theta)),
    hip[1] + escala * (lx * Math.sin(theta) + ly * Math.cos(theta)),
  ];
}

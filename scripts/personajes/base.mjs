// Utilidades y piezas compartidas para los 10 carteles de personajes (1080×1920).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const OUT = path.join(RAIZ, "out", "personajes");
fs.mkdirSync(OUT, { recursive: true });

const b64 = (rel) => fs.readFileSync(path.join(RAIZ, rel)).toString("base64");

const FUENTES = `
@font-face{font-family:'Bebas Neue';src:url(data:font/ttf;base64,${b64("public/fonts/BebasNeue-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-Bold.ttf")}) format('truetype');font-weight:700;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-ExtraBold.ttf")}) format('truetype');font-weight:800;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-Black.ttf")}) format('truetype');font-weight:900;font-style:normal}
`;
const GRAIN = `data:image/png;base64,${b64("public/textures/grain.png")}`;

export const C = {
  ink: "#07080d",
  line: "#f7f2e4",
  oro: "#f2b544",
  oroHi: "#ffe6a8",
  oroLo: "#b9741c",
  rojo: "#ff5f55",
  marfil: "#f4f0e4",
};

/* ------------------------------------------------------------------ */
/* utilidades                                                          */
/* ------------------------------------------------------------------ */

export const lerp = (a, b, t) => a + (b - a) * t;
export const lerpPt = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const norm = (d) => {
  const l = Math.hypot(d[0], d[1]) || 1;
  return [d[0] / l, d[1] / l];
};

/** IK de dos segmentos: devuelve la articulación (rodilla/codo) entre a y b. */
export function ik(a, b, l1, l2, side = 1) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const raw = Math.hypot(dx, dy) || 1;
  const d = Math.min(raw, l1 + l2 - 1);
  const ux = dx / raw;
  const uy = dy / raw;
  const a1 = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a1 * a1));
  return [a[0] + ux * a1 - uy * h * side, a[1] + uy * a1 + ux * h * side];
}

export const rnd = (seed) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* ------------------------------------------------------------------ */
/* SVG compartido                                                      */
/* ------------------------------------------------------------------ */

export const DEFS = `
<defs>
  <linearGradient id="gOro" x1="0" y1="0" x2="0.25" y2="1">
    <stop offset="0" stop-color="#fff7dd"/><stop offset="0.35" stop-color="#ffd978"/>
    <stop offset="0.7" stop-color="#f2b544"/><stop offset="1" stop-color="#b9741c"/>
  </linearGradient>
  <linearGradient id="gOroV" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff3cf"/><stop offset="0.45" stop-color="#ffcf68"/>
    <stop offset="1" stop-color="#c97f1f"/>
  </linearGradient>
  <linearGradient id="gOroSide" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#d48a25"/><stop offset="1" stop-color="#7a480f"/>
  </linearGradient>
  <radialGradient id="gOroR" cx="0.38" cy="0.32" r="0.78">
    <stop offset="0" stop-color="#fffbe9"/><stop offset="0.35" stop-color="#ffd978"/>
    <stop offset="0.78" stop-color="#e69b2c"/><stop offset="1" stop-color="#9c5c12"/>
  </radialGradient>
  <linearGradient id="gRayo" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff6da" stop-opacity="0.85"/>
    <stop offset="1" stop-color="#fff6da" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="gSol" cx="0.5" cy="0.42" r="0.62">
    <stop offset="0" stop-color="#fffbe6"/><stop offset="0.42" stop-color="#ffe08a"/>
    <stop offset="0.78" stop-color="#ffab45"/><stop offset="1" stop-color="#e0662c"/>
  </radialGradient>
  <filter id="fGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter>
  <filter id="fGlowXL" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="70"/></filter>
  <filter id="fGlowS" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="fBokeh" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="fHero" x="-40%" y="-40%" width="180%" height="180%">
    <feDropShadow dx="0" dy="0" stdDeviation="14" flood-color="#ffbf5e" flood-opacity="0.42"/>
  </filter>
  <filter id="fSombra" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="10"/></filter>
</defs>`;

export const particulas = (seed, n, x0, x1, y0, y1, color = "#ffd88a") => {
  const r = rnd(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = (x0 + (x1 - x0) * r()).toFixed(1);
    const y = (y0 + (y1 - y0) * r()).toFixed(1);
    const rad = (1.2 + 3.4 * r()).toFixed(1);
    const op = (0.12 + 0.5 * r()).toFixed(2);
    s += `<circle cx="${x}" cy="${y}" r="${rad}" fill="${color}" opacity="${op}"/>`;
  }
  return s;
};

export const sparkle = (x, y, s, color = "#ffe6a6", op = 1) =>
  `<path d="M ${x} ${y - s} Q ${x + s * 0.16} ${y - s * 0.16} ${x + s} ${y} Q ${x + s * 0.16} ${y + s * 0.16} ${x} ${y + s} Q ${x - s * 0.16} ${y + s * 0.16} ${x - s} ${y} Q ${x - s * 0.16} ${y - s * 0.16} ${x} ${y - s} Z" fill="${color}" opacity="${op}"/>`;

/** Moneda dorada de frente (con $). */
export const coinDisk = (cx, cy, r, glyph = true) => `
<g>
  <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#ffd87a" opacity="0.25" filter="url(#fGlowS)"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gOroR)" stroke="#fff3cf" stroke-width="${Math.max(3, r * 0.09)}"/>
  <circle cx="${cx}" cy="${cy}" r="${(r * 0.76).toFixed(1)}" fill="none" stroke="#9a5f16" stroke-width="${Math.max(2, r * 0.07)}" opacity="0.6"/>
  ${glyph ? `<text x="${cx}" y="${(cy + r * 0.3).toFixed(1)}" text-anchor="middle" font-family="Bebas Neue" font-size="${(r * 1.18).toFixed(0)}" fill="#8a5312">$</text>` : ""}
</g>`;

/** Escalón-moneda: disco grueso visto en perspectiva. */
export const coinTower = (cx, topY, r = 118, thick = 64) => {
  const ry = r * 0.36;
  return `
<g>
  <path d="M ${cx - r} ${topY} L ${cx - r} ${topY + thick} A ${r} ${ry} 0 0 0 ${cx + r} ${topY + thick} L ${cx + r} ${topY} Z" fill="url(#gOroSide)"/>
  <path d="M ${cx - r} ${topY + thick} A ${r} ${ry} 0 0 0 ${cx + r} ${topY + thick}" fill="none" stroke="#5c360c" stroke-width="4" opacity="0.55"/>
  <ellipse cx="${cx}" cy="${topY}" rx="${r}" ry="${ry}" fill="url(#gOro)"/>
  <ellipse cx="${cx}" cy="${topY}" rx="${r - 10}" ry="${ry - 5}" fill="none" stroke="#8a5312" stroke-width="5" opacity="0.5"/>
  <ellipse cx="${cx - 20}" cy="${topY - 6}" rx="${r * 0.5}" ry="${ry * 0.35}" fill="#fff8e2" opacity="0.35"/>
  <text x="${cx}" y="${topY + 5}" text-anchor="middle" font-family="Bebas Neue" font-size="${ry * 1.35}" fill="#8a5312" opacity="0.65">$</text>
</g>`;
};

/** Flecha roja con punta; (x2,y2) es la punta. */
export const flecha = (x1, y1, x2, y2, color = C.rojo, w = 12) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 34;
  const sp = 0.46;
  const p2 = [x2 - hl * Math.cos(ang - sp), y2 - hl * Math.sin(ang - sp)];
  const p3 = [x2 - hl * Math.cos(ang + sp), y2 - hl * Math.sin(ang + sp)];
  const sx = x2 - hl * 0.85 * Math.cos(ang);
  const sy = y2 - hl * 0.85 * Math.sin(ang);
  return `<g>
    <line x1="${x1}" y1="${y1}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>
    <line x1="${x1}" y1="${y1}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#ffc2bc" stroke-width="${(w * 0.3).toFixed(1)}" stroke-linecap="round" opacity="0.7"/>
    <polygon points="${x2},${y2} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}" fill="${color}"/>
  </g>`;
};

/* ------------------------------------------------------------------ */
/* Stickman articulado                                                 */
/* ------------------------------------------------------------------ */

const miembro = (a, b, outW, inW, op = 1) => `
<g opacity="${op}">
  <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${C.line}" stroke-width="${outW}" stroke-linecap="round"/>
  <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${C.ink}" stroke-width="${inW}" stroke-linecap="round"/>
</g>`;

const BRAZO = { outU: 48, inU: 31, outF: 41, inF: 26 };
const PIERNA = { outM: 62, inM: 44, outP: 54, inP: 37, outFoot: 42, inFoot: 25 };
const LARGO = { muslo: 168, espinilla: 168, brazo: 108, antebrazo: 104 };

/**
 * Stickman orgánico: cuerpo negro, contorno marfil, halo dorado.
 * Se especifican cadera, cuello, tobillos (con punta de pie) y manos;
 * rodillas y codos se resuelven con IK.
 */
export function hero(o) {
  const { hip, neck, armF, armB, legF, legB, shadow, head: headManual, escala = 1 } = o;
  const dirTorso = norm([neck[0] - hip[0], neck[1] - hip[1]]);
  const head = headManual ?? [neck[0] + dirTorso[0] * 78, neck[1] + dirTorso[1] * 78];
  const shoulder = lerpPt(neck, hip, 0.17);

  const codoF = ik(shoulder, armF.hand, LARGO.brazo, LARGO.antebrazo, armF.side ?? 1);
  const codoB = ik(shoulder, armB.hand, LARGO.brazo, LARGO.antebrazo, armB.side ?? 1);
  const caderaF = [hip[0] + 8, hip[1]];
  const caderaB = [hip[0] - 8, hip[1]];
  const rodillaF = ik(caderaF, legF.ankle, LARGO.muslo, LARGO.espinilla, legF.side ?? 1);
  const rodillaB = ik(caderaB, legB.ankle, LARGO.muslo, LARGO.espinilla, legB.side ?? 1);

  const sombra = shadow
    ? `<ellipse cx="${shadow[0]}" cy="${shadow[1]}" rx="${shadow[2]}" ry="${shadow[3]}" fill="rgba(0,0,0,0.6)" filter="url(#fSombra)"/>`
    : "";

  const haloCabeza = `<path d="M ${(head[0] - 44).toFixed(1)} ${(head[1] - 22).toFixed(1)} A 52 52 0 0 1 ${(head[0] - 8).toFixed(1)} ${(head[1] - 51).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.30)" stroke-width="8" stroke-linecap="round"/>`;

  return `
${sombra}
<g ${escala !== 1 ? `transform="translate(${hip[0]} ${hip[1]}) scale(${escala}) translate(${-hip[0]} ${-hip[1]})"` : ""}>
  <g filter="url(#fHero)">
    ${miembro(caderaB, rodillaB, PIERNA.outM, PIERNA.inM, 0.42)}
    ${miembro(rodillaB, legB.ankle, PIERNA.outP, PIERNA.inP, 0.42)}
    ${legB.toe ? miembro(legB.ankle, legB.toe, PIERNA.outFoot, PIERNA.inFoot, 0.42) : ""}
    ${miembro(shoulder, codoB, BRAZO.outU, BRAZO.inU, 0.42)}
    ${miembro(codoB, armB.hand, BRAZO.outF, BRAZO.inF, 0.42)}
    ${miembro(hip, neck, 76, 56)}
    ${miembro(caderaF, rodillaF, PIERNA.outM, PIERNA.inM)}
    ${miembro(rodillaF, legF.ankle, PIERNA.outP, PIERNA.inP)}
    ${legF.toe ? miembro(legF.ankle, legF.toe, PIERNA.outFoot, PIERNA.inFoot) : ""}
    <circle cx="${head[0].toFixed(1)}" cy="${head[1].toFixed(1)}" r="61" fill="${C.ink}" stroke="${C.line}" stroke-width="8"/>
    ${haloCabeza}
    ${miembro(shoulder, codoF, BRAZO.outU, BRAZO.inU)}
    ${miembro(codoF, armF.hand, BRAZO.outF, BRAZO.inF)}
  </g>
</g>`;
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export function page({ file, kicker, titulo, sub, bg, svg, tituloTam = 164 }) {
  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><style>
${FUENTES}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#06070c}
.poster{position:relative;width:1080px;height:1920px;overflow:hidden;background:#06070c;font-family:'Nunito',sans-serif}
.bg{position:absolute;inset:0;background:${bg}}
svg.arte{position:absolute;inset:0;width:1080px;height:1920px}
.vignette{position:absolute;inset:0;background:radial-gradient(ellipse 88% 72% at 50% 46%, rgba(0,0,0,0) 48%, rgba(2,3,8,.5) 86%, rgba(1,2,7,.72) 100%)}
.fade{position:absolute;left:0;right:0;bottom:0;height:590px;background:linear-gradient(180deg, rgba(5,6,11,0) 0%, rgba(5,6,11,.72) 46%, #05060b 76%)}
.grain{position:absolute;inset:0;background-image:url(${GRAIN});background-size:540px 540px;mix-blend-mode:overlay;opacity:.11}
.marca{position:absolute;top:60px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:16px;padding:15px 34px 13px;border-radius:999px;background:rgba(8,9,14,.6);border:1.5px solid rgba(242,181,68,.38);font-weight:900;font-size:25px;letter-spacing:7px;color:#efe9da;white-space:nowrap}
.marca i{width:9px;height:9px;background:#f2b544;transform:rotate(45deg);display:block;box-shadow:0 0 14px rgba(242,181,68,.95)}
.bloque{position:absolute;left:0;right:0;bottom:122px;text-align:center}
.kicker{font-weight:900;font-size:25px;letter-spacing:13px;color:#f2b544;margin-bottom:8px}
.titulo{font-family:'Bebas Neue',sans-serif;font-size:${tituloTam}px;line-height:0.9;letter-spacing:8px;background:linear-gradient(180deg,#fff8e4 0%,#ffd474 48%,#e0952a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 10px 32px rgba(242,181,68,.30))}
.sub{margin-top:16px;font-weight:900;font-size:29px;letter-spacing:5px;color:#e8e1d2}
.pie{position:absolute;left:0;right:0;bottom:52px;text-align:center;font-weight:900;font-size:20px;letter-spacing:9px;color:rgba(244,240,228,.42)}
</style></head><body>
<div class="poster">
  <div class="bg"></div>
  <svg class="arte" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">${DEFS}${svg}</svg>
  <div class="vignette"></div>
  <div class="fade"></div>
  <div class="grain"></div>
  <div class="marca"><i></i>VIDEOS DE MOTIVACIÓN<i></i></div>
  <div class="bloque">
    <div class="kicker">${kicker}</div>
    <div class="titulo">${titulo}</div>
    <div class="sub">${sub}</div>
  </div>
  <div class="pie">1% MÁS EXITOSO CADA DÍA</div>
</div>
</body></html>`;
  fs.writeFileSync(path.join(OUT, file), html);
}

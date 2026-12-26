// Página y utilidades para el pack NOVA (robot ilustrado, 1080×1920).
import fs from "node:fs";
import path from "node:path";
import {
  RAIZ, C, DEFS, ik, lerpPt, norm, rnd, particulas, sparkle, coinDisk, coinTower, flecha,
} from "../personajes/base.mjs";

export { C, DEFS, ik, lerpPt, norm, rnd, particulas, sparkle, coinDisk, coinTower, flecha };
export const OUT = path.join(RAIZ, "out", "nova");
fs.mkdirSync(OUT, { recursive: true });

const b64 = (rel) => fs.readFileSync(path.join(RAIZ, rel)).toString("base64");

const FUENTES = `
@font-face{font-family:'Bebas Neue';src:url(data:font/ttf;base64,${b64("public/fonts/BebasNeue-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-Bold.ttf")}) format('truetype');font-weight:700;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-ExtraBold.ttf")}) format('truetype');font-weight:800;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-Black.ttf")}) format('truetype');font-weight:900;font-style:normal}
`;
const GRAIN = `data:image/png;base64,${b64("public/textures/grain.png")}`;

export const ROBOT_DEFS = `
<defs>
  <linearGradient id="rCuerpo" x1="0" y1="0" x2="0.25" y2="1">
    <stop offset="0" stop-color="#fffbf2"/><stop offset="0.45" stop-color="#efe6d2"/><stop offset="1" stop-color="#c6baa0"/>
  </linearGradient>
  <linearGradient id="rCabeza" x1="0" y1="0" x2="0.2" y2="1">
    <stop offset="0" stop-color="#fffdf7"/><stop offset="0.55" stop-color="#f0e7d4"/><stop offset="1" stop-color="#c9bda4"/>
  </linearGradient>
  <linearGradient id="rVisor" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#22304d"/><stop offset="0.45" stop-color="#0a101d"/><stop offset="1" stop-color="#05070d"/>
  </linearGradient>
  <linearGradient id="rOjo" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fffef4"/><stop offset="0.5" stop-color="#ffe08a"/><stop offset="1" stop-color="#f2b544"/>
  </linearGradient>
  <linearGradient id="rOjoTeal" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f2fffb"/><stop offset="0.5" stop-color="#8ff3e0"/><stop offset="1" stop-color="#2fb9a8"/>
  </linearGradient>
  <linearGradient id="rGuante" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3c4256"/><stop offset="0.5" stop-color="#1b1e2b"/><stop offset="1" stop-color="#0b0d15"/>
  </linearGradient>
  <linearGradient id="rBota" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#353b4f"/><stop offset="1" stop-color="#0b0d14"/>
  </linearGradient>
  <linearGradient id="rRojo" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#ff847b"/><stop offset="0.5" stop-color="#f2544b"/><stop offset="1" stop-color="#b5281e"/>
  </linearGradient>
  <linearGradient id="rTeal" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#b6fff2"/><stop offset="0.5" stop-color="#4fd8c4"/><stop offset="1" stop-color="#1f8f85"/>
  </linearGradient>
</defs>`;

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
  <svg class="arte" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">${DEFS}${ROBOT_DEFS}${svg}</svg>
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

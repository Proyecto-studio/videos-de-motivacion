// Página y utilidades para el pack HUMANOS (personajes simples, 1080×1920).
import fs from "node:fs";
import path from "node:path";
import {
  RAIZ, C, DEFS, ik, lerpPt, norm, rnd, particulas, sparkle, coinDisk, coinTower, flecha,
} from "../personajes/base.mjs";

export { C, DEFS, ik, lerpPt, norm, rnd, particulas, sparkle, coinDisk, coinTower, flecha };
export const OUT = path.join(RAIZ, "out", "humanos");
fs.mkdirSync(OUT, { recursive: true });

const b64 = (rel) => fs.readFileSync(path.join(RAIZ, rel)).toString("base64");

const FUENTES = `
@font-face{font-family:'Bebas Neue';src:url(data:font/ttf;base64,${b64("public/fonts/BebasNeue-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-Bold.ttf")}) format('truetype');font-weight:700;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-ExtraBold.ttf")}) format('truetype');font-weight:800;font-style:normal}
@font-face{font-family:'Nunito';src:url(data:font/ttf;base64,${b64("public/fonts/Nunito-Black.ttf")}) format('truetype');font-weight:900;font-style:normal}
`;
const GRAIN = `data:image/png;base64,${b64("public/textures/grain.png")}`;

export const HUMAN_DEFS = `
<defs>
  <linearGradient id="hPiel" x1="0.1" y1="0" x2="0.35" y2="1">
    <stop offset="0" stop-color="#ffe9d2"/><stop offset="0.5" stop-color="#f8cda6"/><stop offset="1" stop-color="#d99e70"/>
  </linearGradient>
  <linearGradient id="hPiel2" x1="0.1" y1="0" x2="0.35" y2="1">
    <stop offset="0" stop-color="#f6c79d"/><stop offset="0.5" stop-color="#dc9d69"/><stop offset="1" stop-color="#a8673c"/>
  </linearGradient>
  <linearGradient id="hPelo" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#4c352a"/><stop offset="0.5" stop-color="#2a1a14"/><stop offset="1" stop-color="#140c09"/>
  </linearGradient>
  <linearGradient id="hPelo2" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#b06a3a"/><stop offset="0.5" stop-color="#7a3f1d"/><stop offset="1" stop-color="#3d1c0b"/>
  </linearGradient>
  <linearGradient id="hPelo3" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#3a3f52"/><stop offset="0.5" stop-color="#171a24"/><stop offset="1" stop-color="#07080d"/>
  </linearGradient>
  <linearGradient id="hCamTeal" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#b6fff2"/><stop offset="0.5" stop-color="#4fd8c4"/><stop offset="1" stop-color="#1f8f85"/>
  </linearGradient>
  <linearGradient id="hCamRojo" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#ff958c"/><stop offset="0.5" stop-color="#ff5f55"/><stop offset="1" stop-color="#b5281e"/>
  </linearGradient>
  <linearGradient id="hCamOro" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#ffe9a8"/><stop offset="0.5" stop-color="#f2b544"/><stop offset="1" stop-color="#b0741c"/>
  </linearGradient>
  <linearGradient id="hCamCrema" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#fffdf7"/><stop offset="0.55" stop-color="#efe6d2"/><stop offset="1" stop-color="#c2b59b"/>
  </linearGradient>
  <linearGradient id="hCamAzul" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#a9cbff"/><stop offset="0.5" stop-color="#4f86e8"/><stop offset="1" stop-color="#24479c"/>
  </linearGradient>
  <linearGradient id="hCamVioleta" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#d3c2ff"/><stop offset="0.5" stop-color="#8b6cf0"/><stop offset="1" stop-color="#4d359e"/>
  </linearGradient>
  <linearGradient id="hPantalon" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#5a6a94"/><stop offset="0.45" stop-color="#2c3754"/><stop offset="1" stop-color="#121829"/>
  </linearGradient>
  <linearGradient id="hPantalon2" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#7a6757"/><stop offset="0.45" stop-color="#43352c"/><stop offset="1" stop-color="#1c1410"/>
  </linearGradient>
  <linearGradient id="hZapato" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#fffaf0"/><stop offset="0.55" stop-color="#e9dfc9"/><stop offset="1" stop-color="#b7a98e"/>
  </linearGradient>
  <linearGradient id="hZapatoRojo" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#ff8f86"/><stop offset="0.5" stop-color="#ef4a41"/><stop offset="1" stop-color="#971f18"/>
  </linearGradient>
  <linearGradient id="hZapatoOscuro" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="#3c4358"/><stop offset="0.5" stop-color="#1b2030"/><stop offset="1" stop-color="#090b12"/>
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
  <svg class="arte" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">${DEFS}${HUMAN_DEFS}${svg}</svg>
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

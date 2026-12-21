import React from "react";
import { COL } from "./tema";

export type PoseNombre = "walk" | "stand" | "point" | "hero" | "shrug" | "sit";

type Props = {
  /** Punto de apoyo (pies) en coordenadas del lienzo. */
  x: number;
  y: number;
  /** Altura total del dibujo en píxeles (pies → coronilla). */
  alto?: number;
  pose?: PoseNombre;
  /** Fase del ciclo de caminata en radianes. */
  fase?: number;
  /** 1 mira a la derecha, -1 a la izquierda. */
  mirando?: 1 | -1;
  opacidad?: number;
  /** Intensidad del halo dorado. */
  brillo?: number;
  vista?: "frente" | "lado";
};

const L = {
  cabeza: 46,
  cuello: -520,
  cadera: -320,
  hombro: -505,
  muslo: 160,
  espinilla: 160,
  brazo: 102,
  antebrazo: 96,
};

type P = { x: number; y: number };

const punta = (p: P, ang: number, largo: number): P => ({
  x: p.x + Math.sin(ang) * largo,
  y: p.y + Math.cos(ang) * largo,
});

/** Dibuja un miembro: contorno marfil + relleno casi negro. */
const Miembro: React.FC<{
  a: P;
  b: P;
  ancho: number;
  opacidad: number;
  contorno?: string;
}> = ({ a, b, ancho, opacidad, contorno = COL.marfil }) => (
  <g opacity={opacidad}>
    <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      stroke={contorno}
      strokeWidth={ancho + 13}
      strokeLinecap="round"
    />
    <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      stroke={COL.fondo}
      strokeWidth={ancho}
      strokeLinecap="round"
    />
  </g>
);

/** Cabeza redonda sin cara, como la referencia de la casa. */
const Cabeza: React.FC<{ c: P; opacidad: number }> = ({ c, opacidad }) => (
  <g opacity={opacidad}>
    <circle cx={c.x} cy={c.y} r={L.cabeza} fill={COL.fondo} stroke={COL.marfil} strokeWidth={7} />
  </g>
);

export const Stickman: React.FC<Props> = ({
  x,
  y,
  alto = 600,
  pose = "stand",
  fase = 0,
  mirando = 1,
  opacidad = 1,
  brillo = 1,
  vista = "frente",
}) => {
  const k = alto / 620;
  const caminando = pose === "walk";
  const bob = caminando ? Math.abs(Math.cos(fase)) * 7 : Math.sin(fase * 0.35) * 2.4;
  const respira = pose === "stand" || pose === "point" ? Math.sin(fase * 0.5) * 1.6 : 0;
  const hip: P = { x: 0, y: L.cadera + respira + bob * 0.3 };
  const neck: P = { x: 0, y: L.cuello + respira + bob * 0.55 };
  const cabeza: P = { x: 0, y: L.cuello - 50 + respira + bob * 0.7 };

  // ---------------- vista de frente ----------------
  if (vista === "frente") {
    const hombroL: P = { x: -19, y: L.hombro + respira + bob * 0.5 };
    const hombroR: P = { x: 19, y: L.hombro + respira + bob * 0.5 };
    const caderaL: P = { x: -15, y: hip.y };
    const caderaR: P = { x: 15, y: hip.y };

    const pierna = (lado: -1 | 1) => {
      const desfase = lado === -1 ? 0 : Math.PI;
      const s = Math.sin(fase + desfase);
      const t = caminando ? 0.30 * s : pose === "hero" ? lado * 0.12 : lado * 0.05;
      const rodillaB = caminando ? 0.55 * Math.max(0, s) : pose === "sit" ? 0.9 : 0.05;
      const cadera = lado === -1 ? caderaL : caderaR;
      const rodilla = punta(cadera, t, L.muslo);
      const tobillo = punta(rodilla, t - rodillaB, L.espinilla);
      return { cadera, rodilla, tobillo, s };
    };

    const brazo = (lado: -1 | 1) => {
      const desfase = lado === -1 ? Math.PI : 0;
      const s = Math.sin(fase + desfase);
      let a = lado * 0.13;
      let codo = 0.10;
      if (caminando) {
        a = lado * 0.13 + 0.26 * s;
        codo = 0.18 + 0.16 * Math.max(0, s);
      } else if (pose === "hero") {
        a = lado * 2.42;
        codo = lado * -0.12;
      } else if (pose === "point" && lado === 1) {
        a = 1.42;
        codo = 0.06;
      } else if (pose === "shrug") {
        a = lado * 0.72;
        codo = lado * -1.15;
      } else if (pose === "sit") {
        a = lado * 0.45;
        codo = lado * -0.5;
      }
      const hombro = lado === -1 ? hombroL : hombroR;
      const codoP = punta(hombro, a, L.brazo);
      const mano = punta(codoP, a + codo, L.antebrazo);
      return { hombro, codoP, mano };
    };

    const pL = pierna(-1);
    const pR = pierna(1);
    const aL = brazo(-1);
    const aR = brazo(1);
    const patadaL = caminando ? Math.max(0, pL.s) * 16 : 0;
    const patadaR = caminando ? Math.max(0, pR.s) * 16 : 0;

    return (
      <g
        transform={`translate(${x} ${y}) scale(${mirando * k} ${k})`}
        opacity={opacidad}
        style={{
          filter: `drop-shadow(0 0 ${16 * brillo}px rgba(242,181,68,${0.30 * brillo})) drop-shadow(0 0 ${40 * brillo}px rgba(242,181,68,${0.14 * brillo}))`,
        }}
      >
        <ellipse cx={0} cy={6} rx={92} ry={13} fill="rgba(0,0,0,0.55)" />
        {/* pierna y brazo del fondo */}
        <Miembro a={pL.cadera} b={pL.rodilla} ancho={21} opacidad={0.5} />
        <Miembro a={pL.rodilla} b={{ x: pL.tobillo.x, y: pL.tobillo.y - patadaL }} ancho={16} opacidad={0.5} />
        <Miembro a={aL.hombro} b={aL.codoP} ancho={16} opacidad={0.5} />
        <Miembro a={aL.codoP} b={aL.mano} ancho={13} opacidad={0.5} />
        {/* torso */}
        <Miembro a={hip} b={neck} ancho={34} opacidad={1} />
        <Cabeza c={cabeza} opacidad={1} />
        {/* pierna y brazo delanteros */}
        <Miembro a={pR.cadera} b={pR.rodilla} ancho={22} opacidad={1} />
        <Miembro a={pR.rodilla} b={{ x: pR.tobillo.x, y: pR.tobillo.y - patadaR }} ancho={16} opacidad={1} />
        <Miembro a={aR.hombro} b={aR.codoP} ancho={17} opacidad={1} />
        <Miembro a={aR.codoP} b={aR.mano} ancho={13} opacidad={1} />
      </g>
    );
  }

  // ---------------- vista de lado ----------------
  const inclina = caminando ? 0.10 : pose === "point" ? 0.06 : 0.02;
  const neckS: P = { x: hip.x + Math.sin(inclina) * 200, y: hip.y - Math.cos(inclina) * 200 };
  const cabezaS: P = { x: neckS.x + Math.sin(inclina) * 52, y: neckS.y - Math.cos(inclina) * 52 };
  const hombroS: P = { x: neckS.x - 4, y: neckS.y + 18 };
  const hipS: P = { x: hip.x, y: hip.y };

  const piernaS = (desfase: number) => {
    const s = Math.sin(fase + desfase);
    const t = caminando ? 0.62 * s : pose === "sit" ? 1.25 : 0.03;
    const rodillaB = caminando ? 0.95 * Math.max(0, Math.sin(fase + desfase + 2.0)) : pose === "sit" ? 1.5 : 0.04;
    const rodilla = punta(hipS, t, L.muslo);
    const tobillo = punta(rodilla, t - rodillaB, L.espinilla);
    return { rodilla, tobillo, s };
  };

  const brazoS = (desfase: number) => {
    const s = Math.sin(fase + desfase);
    let a = 0.10;
    let codo = 0.18;
    if (caminando) {
      a = -0.52 * s;
      codo = 0.28 + 0.22 * Math.max(0, -s);
    } else if (pose === "point") {
      a = 1.48;
      codo = 0.04;
    } else if (pose === "hero") {
      a = 2.5;
      codo = -0.08;
    } else if (pose === "shrug") {
      a = 0.9;
      codo = -1.2;
    } else if (pose === "sit") {
      a = 0.9;
      codo = -0.9;
    }
    const codoP = punta(hombroS, a, L.brazo);
    const mano = punta(codoP, a + codo, L.antebrazo);
    return { codoP, mano };
  };

  const pF = piernaS(0);
  const pB = piernaS(Math.PI);
  const aF = brazoS(0);
  const aB = brazoS(Math.PI);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${mirando * k} ${k})`}
      opacity={opacidad}
      style={{
        filter: `drop-shadow(0 0 ${16 * brillo}px rgba(242,181,68,${0.30 * brillo})) drop-shadow(0 0 ${40 * brillo}px rgba(242,181,68,${0.14 * brillo}))`,
      }}
    >
      <ellipse cx={0} cy={6} rx={86} ry={12} fill="rgba(0,0,0,0.55)" />
      {/* extremidades del fondo */}
      <Miembro a={hipS} b={pB.rodilla} ancho={21} opacidad={0.45} />
      <Miembro a={pB.rodilla} b={pB.tobillo} ancho={16} opacidad={0.45} />
      <Miembro a={hombroS} b={aB.codoP} ancho={16} opacidad={0.45} />
      <Miembro a={aB.codoP} b={aB.mano} ancho={13} opacidad={0.45} />
      {/* torso y cabeza */}
      <Miembro a={hipS} b={neckS} ancho={34} opacidad={1} />
      <Cabeza c={cabezaS} opacidad={1} />
      {/* extremidades delanteras */}
      <Miembro a={hipS} b={pF.rodilla} ancho={23} opacidad={1} />
      <Miembro a={pF.rodilla} b={pF.tobillo} ancho={17} opacidad={1} />
      <line
        x1={pF.tobillo.x - 6}
        y1={pF.tobillo.y}
        x2={pF.tobillo.x + 30}
        y2={pF.tobillo.y}
        stroke={COL.marfil}
        strokeWidth={17}
        strokeLinecap="round"
      />
      <line
        x1={pF.tobillo.x - 6}
        y1={pF.tobillo.y}
        x2={pF.tobillo.x + 30}
        y2={pF.tobillo.y}
        stroke={COL.fondo}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <Miembro a={hombroS} b={aF.codoP} ancho={17} opacidad={1} />
      <Miembro a={aF.codoP} b={aF.mano} ancho={13} opacidad={1} />
    </g>
  );
};

import React from "react";
import * as THREE from "three";
import type { Ctx } from "./base3d";
import {
  POSE_SIT_FLOOR,
  POSE_SIT_PERCH,
  POSE_STAND,
  POSE_STAND_FIRM,
  Stickman,
  mixPose,
  poseIdle,
  poseWalk,
  type Pose,
} from "./Stickman";
import {
  Bloque,
  HaloSuelo,
  HaloVertical,
  Particulas,
  Pesa,
  Sombra,
  Suelo,
} from "./Props";
import { clamp, ease, lerp, seg } from "../theme";

/** Haz de luz volumétrico muy sutil (cono abierto). */
export const HazLuz: React.FC<{ x?: number; r?: number; o?: number; z?: number; h?: number }> = ({
  x = 0,
  r = 2.5,
  o = 0.035,
  z = -0.15,
  h = 7.7,
}) => (
  <mesh position={[x, h / 2, z]}>
    <coneGeometry args={[r, h, 40, 1, true]} />
    <meshBasicMaterial
      color="#ffd58a"
      transparent
      opacity={o}
      side={THREE.DoubleSide}
      depthWrite={false}
      blending={THREE.AdditiveBlending}
    />
  </mesh>
);

// ---------------------------------------------------------------------------
// 1. GANCHO · «Nadie viene a salvarte»
// ---------------------------------------------------------------------------
export const EscenaGancho: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, p } = c;
  const levanta = ease.inOut(seg(p, 0.26, 1));
  const arriba: Pose = {
    ...POSE_SIT_FLOOR,
    torso: [0.17, 0.02, 0],
    head: [-0.05, 0, 0.02],
  };
  const pose = mixPose(POSE_SIT_FLOOR, arriba, levanta);
  pose.torso = [pose.torso[0] + Math.sin(tAbs * 1.55) * 0.012, pose.torso[1], pose.torso[2]];
  return (
    <>
      <Suelo />
      <Sombra position={[0, 0, 0.08]} escala={[1.05, 1.0]} opacity={0.75} />
      <HaloSuelo position={[0, 0, 0.12]} opacity={0.6} escala={[2.4, 1.8]} />
      <Stickman pose={pose} position={[0, 0, 0.1]} rotation={[0, 0.06, 0]} emissiveIntensity={0.2} />
      <HazLuz r={2.65} o={0.032} z={-0.35} />
      <HazLuz r={1.55} o={0.05} z={-0.25} />
      <Particulas
        t={tAbs}
        n={74}
        seed={7}
        color="#ffd27a"
        size={0.058}
        center={[0, 2.9, 0]}
        area={[5.0, 5.2, 3.4]}
        speed={0.24}
        opacity={0.72}
      />
    </>
  );
};

// ---------------------------------------------------------------------------
// 2. ESPERA · tres tarjetas que se tachan
// ---------------------------------------------------------------------------
export const EscenaEspera: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, shot } = c;
  const idx = shot.indice ?? 0;
  const pose = poseIdle(t, 1);
  pose.torso = [-0.025, 0.03 * Math.sin(t * 0.8), 0.012 * Math.sin(t * 1.1)];
  pose.head = [-0.21 + 0.03 * Math.sin(t * 1.35 + idx), 0.03 * Math.sin(t * 0.9), 0.02 * Math.sin(t * 0.7)];
  pose.armL = { s: [-0.12 + 0.03 * Math.sin(t * 1.2), 0, -0.21], e: -0.5 };
  pose.armR = { s: [0.06, 0, 0.18], e: -0.36 };
  return (
    <>
      <Suelo />
      <Sombra position={[0, 0, 0.06]} escala={[1.0, 0.9]} opacity={0.68} />
      <HaloSuelo position={[0, 0, 0.1]} opacity={0.42} escala={[2.1, 1.6]} />
      <Stickman pose={pose} position={[0, 0, 0.08]} rotation={[0, -0.04 + idx * 0.04, 0]} emissiveIntensity={0.17} />
      <HazLuz r={1.9} o={0.028} z={-0.35} />
      <Particulas
        t={tAbs}
        n={50}
        seed={14}
        color="#ffe0a6"
        size={0.05}
        center={[0, 3.0, 0]}
        area={[5.4, 4.6, 3.4]}
        speed={0.16}
        opacity={0.5}
      />
    </>
  );
};

// ---------------------------------------------------------------------------
// 3. TIEMPO · los días pasan de largo
// ---------------------------------------------------------------------------
export const EscenaTiempo: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs } = c;
  const pose: Pose = {
    ...poseIdle(t, 0.9),
    torso: [0.055, 0.03 * Math.sin(t * 0.8), 0],
    head: [0.25, 0.05 * Math.sin(t * 1.1), 0],
    armL: { s: [-1.0, 0, -0.22], e: -1.55 },
    armR: { s: [0.08, 0, 0.18], e: -0.36 },
  };
  const cubos = Array.from({ length: 9 }, (_, i) => {
    const span = 4.95;
    const x = ((i * 0.55 + t * 1.18) % span) - span / 2;
    const z = -1.85 - (i % 3) * 0.24;
    const s = 0.34 + (i % 3) * 0.055;
    return { x, z, s, y: s / 2 + 0.02 + Math.abs(Math.sin(t * 3 + i)) * 0.03, i };
  });
  return (
    <>
      <Suelo />
      {cubos.map((b) => (
        <Bloque
          key={b.i}
          position={[b.x, b.y, b.z]}
          size={[b.s, b.s, b.s]}
          color="#1a1c25"
          top="#ffc24a"
          emissiveTop={1.15}
          rotation={[0, (b.i * 0.37 + t * 0.5) % Math.PI, 0]}
        />
      ))}
      <Sombra position={[0, 0, 0.06]} escala={[1.0, 0.9]} opacity={0.68} />
      <HaloSuelo position={[0, 0, 0.1]} opacity={0.5} escala={[2.2, 1.6]} />
      <Stickman pose={pose} position={[0, 0, 0.12]} emissiveIntensity={0.17} />
      <HazLuz r={1.85} o={0.025} z={-0.4} />
      <Particulas
        t={tAbs}
        n={46}
        seed={22}
        color="#ffd27a"
        size={0.045}
        center={[0, 2.9, 0]}
        area={[5.2, 4.6, 3.2]}
        speed={0.35}
        opacity={0.5}
      />
    </>
  );
};

// ---------------------------------------------------------------------------
// 4. COMPARATIVA · «TÚ» esperando vs. «QUIEN SE ATREVIÓ» subiendo
// ---------------------------------------------------------------------------
export const EscenaComparativa: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, p } = c;
  const escalones = [0, 1, 2, 3].map((i) => ({
    x: 0.56 + i * 0.32,
    h: 0.25 * (i + 1),
  }));

  // Figura izquierda: sentada, piernas colgando, cada vez más hundida.
  const hundido = ease.inOut(seg(p, 0.15, 0.95));
  const posI: Pose = {
    ...POSE_SIT_PERCH,
    torso: [0.24 + 0.1 * hundido, -0.05, 0],
    head: [0.2 + 0.16 * hundido, 0, 0.08],
    legL: { h: [-1.25, 0, -0.1], k: 1.3 + 0.14 * Math.sin(t * 2.3) },
    legR: { h: [-1.34, 0, 0.1], k: 1.22 - 0.12 * Math.sin(t * 2.3 + 0.4) },
  };

  // Figura derecha: sube 4 escalones dorados.
  const q = ease.inOut(seg(p, 0.07, 0.94)) * 4;
  const k = Math.min(4, Math.floor(q));
  const frac = q - k;
  const xFor = (n: number) => (n <= 0 ? 0.24 : 0.56 + (n - 1) * 0.32);
  const yFor = (n: number) => (n <= 0 ? 0 : 0.25 * n);
  const fromK = k >= 4 ? 4 : k;
  const toK = k >= 4 ? 4 : k + 1;
  const f = ease.inOut(frac);
  const xR = lerp(xFor(fromK), xFor(toK), f);
  const yPaso = lerp(yFor(fromK), yFor(toK), ease.inOut(seg(frac, 0.2, 0.85)));
  const hop = k >= 4 ? 0 : Math.sin(clamp((frac - 0.1) / 0.82, 0, 1) * Math.PI) * 0.1;
  const yR = yPaso + hop;
  const walkBlend = k >= 4 ? 0 : Math.sin(seg(frac, 0, 1) * Math.PI);
  const posD = mixPose(POSE_STAND, poseWalk((k + frac) * Math.PI * 2 * 0.9 + 0.5), walkBlend * 0.9);
  const enMarcha = k >= 4 ? 0 : walkBlend;

  return (
    <>
      <Suelo />
      {/* Lado izquierdo: frío, sentado */}
      <HaloSuelo position={[-1.25, 0, 0.12]} rgb="110,150,255" opacity={0.3} escala={[1.5, 1.4]} />
      <Bloque position={[-1.25, 0.33, 0.12]} size={[0.92, 0.66, 0.72]} color="#191d28" top="#55607a" emissiveTop={0.16} metalness={0.35} />
      <Stickman
        pose={posI}
        position={[-1.25, 0, 0.15]}
        rotation={[0, 0.06, 0]}
        color="#b9c3d9"
        emissive="#9fb8ff"
        emissiveIntensity={0.11}
        opacity={0.95}
      />
      <Particulas t={tAbs} n={32} seed={31} color="#9fb8ff" size={0.045} center={[-1.25, 2.0, 0]} area={[1.9, 3.4, 2.2]} speed={0.09} opacity={0.32} />

      {/* Lado derecho: escalera dorada */}
      {escalones.map((e, i) => (
        <Bloque
          key={i}
          position={[e.x, e.h / 2, 0]}
          size={[0.37, e.h, 0.84]}
          color="#1d1b18"
          top="#ffc24a"
          emissiveTop={1.15 + (q > i + 0.6 ? 0.55 : 0)}
          metalness={0.42}
        />
      ))}
      <HaloSuelo position={[1.4, 0, 0.12]} rgb="255,190,80" opacity={0.62} escala={[2.3, 1.7]} />
      <HaloVertical position={[1.75, 2.65, -1.35]} rgb="255,194,74" size={[2.8, 3.4]} opacity={0.34} />
      <Sombra position={[xR, yPaso + 0.014, 0.13]} escala={[0.72, 0.62]} opacity={0.55} />
      <Stickman
        pose={posD}
        position={[xR, yR, 0.13]}
        rotation={[0, 0.24 - 0.12 * enMarcha, 0]}
        color="#ffe5b0"
        emissive="#ffb24a"
        emissiveIntensity={0.42}
      />
      <Particulas t={tAbs} n={56} seed={37} color="#ffd27a" size={0.055} center={[1.6, 2.7, 0]} area={[2.3, 4.2, 2.5]} speed={0.22} opacity={0.7} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 5. DISCIPLINA · «no es fuerza»
// ---------------------------------------------------------------------------
export const EscenaDisciplina: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, v0, vd } = c;
  const tacha = seg(t, v0 + vd * 0.42, v0 + vd * 0.42 + 0.3);
  const resp = Math.sin(t * 2.1);
  const pose: Pose = {
    ...POSE_STAND_FIRM,
    torso: [-0.03 + resp * 0.012, 0, 0],
    head: [-0.04 + Math.sin(t * 1.6) * 0.015, 0.05 * Math.sin(t * 0.9), 0],
    armL: { s: [0.06, 0, -0.32 - Math.abs(resp) * 0.02], e: -0.46 },
    armR: { s: [0.06, 0, 0.32 + Math.abs(resp) * 0.02], e: -0.46 },
  };
  return (
    <>
      <Suelo />
      <Sombra position={[0.38, 0, 0.06]} escala={[1.0, 0.9]} opacity={0.68} />
      <HaloSuelo position={[0.38, 0, 0.12]} opacity={0.52} escala={[2.1, 1.6]} />
      <Stickman pose={pose} position={[0.38, 0, 0.1]} rotation={[0, -0.06, 0]} emissiveIntensity={0.19} />
      <Pesa position={[-0.84, 0.3, 0.45]} rotation={[0, 0.48, 0]} tachada={tacha} scale={0.68} />
      <Sombra position={[-0.84, 0, 0.42]} escala={[0.82, 0.5]} opacity={0.55} />
      <HazLuz x={0.36} r={1.8} o={0.026} z={-0.4} />
      <Particulas t={tAbs} n={44} seed={41} color="#ffd27a" size={0.045} center={[0, 2.9, 0]} area={[5.0, 4.4, 3.2]} speed={0.18} opacity={0.48} />
    </>
  );
};

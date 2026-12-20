import React from "react";
import type { Ctx } from "./base3d";
import {
  POSE_STAND,
  Stickman,
  mixPose,
  poseIdle,
  poseWalk,
  type Pose,
} from "./Stickman";
import {
  Bloque,
  Burst,
  HaloSuelo,
  HaloVertical,
  Libro3D,
  Particulas,
  Puerta,
  Reloj3D,
  Sombra,
  Suelo,
  Telefono3D,
} from "./Props";
import { clamp, ease, lerp, seg } from "../theme";
import { HazLuz } from "./EscenasA";

// ---------------------------------------------------------------------------
// 6. GANAS · la motivación se agota, la disciplina sigue
// ---------------------------------------------------------------------------
export const EscenaGanas: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, p } = c;
  const walkAmt = ease.inOut(seg(p, 0.12, 0.5));
  const x = lerp(-0.28, 0.36, ease.inOut(seg(p, 0.08, 0.98)));
  const pose = mixPose(poseIdle(t, 1), poseWalk(t * 7.3 + 0.5), 0.86 * walkAmt);
  pose.torso = [pose.torso[0] - 0.02, pose.torso[1], pose.torso[2]];
  return (
    <>
      <Suelo />
      <Sombra position={[x, 0, 0.08]} escala={[1.0, 0.88]} opacity={0.68} />
      <HaloSuelo position={[x, 0, 0.12]} opacity={0.45 + 0.2 * walkAmt} escala={[2.1, 1.6]} />
      <Stickman pose={pose} position={[x, 0, 0.1]} rotation={[0, 0.12 * walkAmt, 0]} emissiveIntensity={0.18} />
      <HazLuz r={1.9} o={0.025} z={-0.4} />
      <Particulas t={tAbs} n={46} seed={53} color="#ffd27a" size={0.048} center={[0, 2.8, 0]} area={[5.2, 4.4, 3.2]} speed={0.2} opacity={0.5} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 7-8. LISTO / EMPEZAR · la puerta dorada
// ---------------------------------------------------------------------------
export const EscenaPuerta: React.FC<{ c: Ctx; empezar: boolean }> = ({ c, empezar }) => {
  const { t, tAbs, p, v0, vd } = c;
  const puertaPos: [number, number, number] = [1.06, 0, -0.28];
  const osc = ease.inOut(seg(p, 0.08, 0.72));

  let x = -0.68;
  let y = 0;
  let rotY = 0.2;
  let pose: Pose;
  if (empezar) {
    const q = ease.inOut(seg(p, 0.1, 0.92));
    x = lerp(-0.68, 0.42, q);
    y = 0.15 * ease.inOut(seg(p, 0.42, 0.7));
    rotY = lerp(0.14, 0.84, ease.inOut(seg(p, 0.08, 0.55))) - 0.18 * seg(p, 0.82, 1);
    const walkAmt = ease.inOut(seg(p, 0.05, 0.2)) * (1 - 0.25 * seg(p, 0.9, 1));
    pose = mixPose(poseIdle(t, 1), poseWalk(t * 8.6 + 0.3), 0.86 * walkAmt);
    pose.torso = [pose.torso[0] - 0.01, pose.torso[1], pose.torso[2]];
  } else {
    pose = poseIdle(t, 1);
    pose.head = [-0.17 + 0.02 * Math.sin(t * 1.6), 0.04 * Math.sin(t * 0.7), 0.02];
    pose.torso = [-0.015, 0.04 * Math.sin(t * 0.6), 0];
    pose.armL = { s: [0.03, 0, -0.15], e: -0.24 };
    pose.armR = { s: [0.05, 0, 0.16], e: -0.28 };
  }

  const brillo = empezar ? lerp(0.42, 1, osc) : 0.36 + 0.05 * Math.sin(t * 3.2);
  const haloOp = empezar ? lerp(0.34, 0.82, osc) : 0.32;
  const destello = t - (v0 + vd * 0.2);

  return (
    <>
      <Suelo />
      <HaloVertical position={[1.08, 1.95, -1.55]} rgb="255,194,74" size={[3.4, 4.4]} opacity={empezar ? lerp(0.3, 0.72, osc) : 0.32} />
      <HaloSuelo position={[0.68, 0, 0.16]} rgb="255,190,80" opacity={haloOp} escala={[2.6, 1.8]} />

      {/* escalón-umbral */}
      <Bloque
        position={[0.36, 0.075, 0.18]}
        size={[1.18, 0.15, 0.95]}
        color="#1c1a17"
        top="#ffc24a"
        emissiveTop={empezar ? lerp(0.4, 1.5, osc) : 0.32}
        metalness={0.42}
      />

      <Puerta position={puertaPos} brightness={brillo} scale={0.95} rotationY={-0.28} />

      <Sombra position={[x, y + 0.018, 0.12]} escala={[0.74, 0.62]} opacity={0.55} />
      <Stickman
        pose={pose}
        position={[x, y, 0.12]}
        rotation={[0, rotY, 0]}
        color={empezar ? "#fff0cf" : "#f5f1e8"}
        emissive={empezar ? "#ffc24a" : "#ffe9c4"}
        emissiveIntensity={empezar ? lerp(0.18, 0.36, osc) : 0.18}
      />

      {empezar && <Burst tSince={destello} origin={[1.06, 1.9, 0.15]} n={46} seed={61} color="#ffd27a" size={0.07} power={0.75} gravity={1.1} life={1.5} />}
      <Particulas
        t={tAbs}
        n={empezar ? 74 : 46}
        seed={57}
        color="#ffd27a"
        size={empezar ? 0.062 : 0.048}
        center={[0.5, 2.6, 0]}
        area={[4.6, 4.4, 3.0]}
        speed={empezar ? 0.34 : 0.16}
        opacity={empezar ? 0.78 : 0.5}
      />
    </>
  );
};

// ---------------------------------------------------------------------------
// 9. PASO · tres golpes visuales: reloj, libro, teléfono
// ---------------------------------------------------------------------------
export const EscenaPaso: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, shot } = c;
  const idx = shot.indice ?? 0;
  const accent = idx === 0 ? { rgb: "255,194,74", hex: "#ffd27a" } : idx === 1 ? { rgb: "120,170,255", hex: "#bcd4ff" } : { rgb: "80,220,200", hex: "#9ef7e7" };

  let pose: Pose;
  if (idx === 0) {
    pose = mixPose(poseIdle(t, 1), poseWalk(t * 9.4 + 0.4), 0.6);
    pose.head = [-0.12, -0.04, 0.12];
  } else if (idx === 1) {
    // Señala el libro (a la izquierda) en el plano del dibujo.
    pose = { ...poseIdle(t, 1), torso: [0.03, 0, 0.07], head: [0.08, 0, 0.16] };
    pose.armL = { s: [0.1, 0, -1.62], e: -0.14 + 0.04 * Math.sin(t * 5) };
    pose.armR = { s: [0.04, 0, 0.2], e: -0.24 - 0.04 * Math.sin(t * 5) };
  } else {
    // Señala el teléfono (a la izquierda), gesto algo más bajo y relajado.
    pose = { ...poseIdle(t * 1.3, 1.2), torso: [0.02, 0, 0.05], head: [0.06, 0, 0.12] };
    pose.armL = { s: [0.08, 0, -1.42], e: -0.3 + 0.04 * Math.sin(t * 5) };
    pose.armR = { s: [0.04, 0, 0.22], e: -0.22 };
  }

  return (
    <>
      <Suelo />
      <HaloVertical position={[-0.8, 2.0, -1.25]} rgb={accent.rgb} size={[2.8, 3.0]} opacity={0.3} />
      <HaloSuelo position={[0.15, 0, 0.14]} rgb={accent.rgb} opacity={0.42} escala={[2.4, 1.7]} />
      <Sombra position={[0.84, 0, 0.08]} escala={[1.0, 0.86]} opacity={0.65} />
      <Stickman pose={pose} position={[0.84, 0, 0.12]} rotation={[0, -0.24, 0]} emissiveIntensity={0.19} />

      {idx === 0 && <Reloj3D position={[-0.66, 2.02, 0.25]} rotation={[0, 0.22, 0]} time={t} scale={0.92} />}
      {idx === 1 && <Libro3D position={[-0.7, 1.98, 0.25]} rotation={[0, 0.12, 0]} time={t} scale={1.0} />}
      {idx === 2 && <Telefono3D position={[-0.6, 1.96, 0.25]} rotation={[0, 0.2, 0]} time={t} scale={0.92} />}

      <HazLuz x={0.3} r={2.1} o={0.022} z={-0.5} />
      <Particulas t={tAbs} n={44} seed={61 + idx * 7} color={accent.hex} size={0.055} center={[-0.4, 2.4, 0]} area={[4.8, 3.8, 3.2]} speed={0.32} opacity={0.58} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 10. ESCALERA · un paso pequeño, todos los días
// ---------------------------------------------------------------------------
export const EscenaEscalera: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, p } = c;
  const total = 6;
  const q = ease.inOut(seg(p, 0.09, 0.94)) * total;
  const k = Math.min(total, Math.floor(q));
  const frac = q - k;
  const xFor = (n: number) => (n <= 0 ? -1.62 : -1.15 + (n - 1) * 0.47);
  const yFor = (n: number) => (n <= 0 ? 0 : 0.2 * n);
  const fromK = k >= total ? total : k;
  const toK = k >= total ? total : k + 1;
  const f = ease.inOut(frac);
  const x = lerp(xFor(fromK), xFor(toK), f);
  const yPaso = lerp(yFor(fromK), yFor(toK), ease.inOut(seg(frac, 0.2, 0.85)));
  const hop = k >= total ? 0 : Math.sin(clamp((frac - 0.1) / 0.82, 0, 1) * Math.PI) * 0.095;
  const y = yPaso + hop;
  const walkBlend = k >= total ? 0 : Math.sin(seg(frac, 0, 1) * Math.PI);
  const pose = mixPose(POSE_STAND, poseWalk((k + frac) * Math.PI * 2 * 0.9 + 0.4), walkBlend * 0.92);

  const pasos = [1, 2, 3, 4, 5, 6];
  return (
    <>
      <Suelo />
      <HaloVertical position={[1.55, 2.8, -1.5]} rgb="255,194,74" size={[2.6, 3.4]} opacity={0.34} />
      <HaloSuelo position={[0.15, 0, 0.22]} rgb="255,190,80" opacity={0.55} escala={[3.0, 1.9]} />
      {pasos.map((n) => {
        const alto = 0.2 * n;
        const xc = -1.15 + (n - 1) * 0.47;
        const iluminado = q >= n - 0.35;
        return (
          <Bloque
            key={n}
            position={[xc, alto / 2, -0.02]}
            size={[0.46, alto, 1.05]}
            color="#1d1b18"
            top="#ffc24a"
            emissiveTop={iluminado ? 1.65 : 0.42}
            metalness={0.42}
          />
        );
      })}
      <Sombra position={[x, yPaso + 0.015, 0.13]} escala={[0.7, 0.58]} opacity={0.5} />
      <Stickman
        pose={pose}
        position={[x, y, 0.12]}
        rotation={[0, 0.34 * walkBlend, 0.045 * walkBlend]}
        color="#ffe6b4"
        emissive="#ffb54a"
        emissiveIntensity={lerp(0.22, 0.38, seg(p, 0.1, 0.9))}
      />
      <Particulas t={tAbs} n={58} seed={71} color="#ffd27a" size={0.055} center={[0.25, 2.2, 0]} area={[4.4, 3.8, 2.8]} speed={0.22} opacity={0.64} />
    </>
  );
};

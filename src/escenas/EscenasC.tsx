import React from "react";
import * as THREE from "three";
import type { Ctx } from "./base3d";
import {
  POSE_HERO_OPEN,
  POSE_HERO_V,
  POSE_KNEEL_SLUMP,
  POSE_KNEEL_UP,
  POSE_STAND,
  POSE_STAND_FIRM,
  Stickman,
  mixPose,
  poseWalk,
  type Pose,
} from "./Stickman";
import {
  Bloque,
  Burst,
  HaloSuelo,
  HaloVertical,
  OndaSuelo,
  Particulas,
  Sombra,
  Suelo,
} from "./Props";
import { clamp, ease, lerp, seg } from "../theme";
import { HazLuz } from "./EscenasA";

// ---------------------------------------------------------------------------
// 11. CAÍDA · «Vas a fallar. Vas a querer rendirte»
// ---------------------------------------------------------------------------
export const EscenaCaida: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs } = c;
  const caer = ease.inOut(seg(t, 0.22, 0.64));
  const pose = mixPose(POSE_KNEEL_UP, POSE_KNEEL_SLUMP, caer);
  pose.torso = [pose.torso[0] + Math.sin(t * 1.8) * 0.012, pose.torso[1], pose.torso[2] + 0.02 * Math.sin(t * 1.2)];
  pose.head = [pose.head[0] + 0.015 * Math.sin(t * 2.3), 0, 0.02 * Math.sin(t * 1.4 + 0.5)];
  const y = 0.14 * (1 - ease.inCubic(seg(t, 0.2, 0.62)));
  return (
    <>
      <Suelo opacity={0.85} />
      <HaloVertical position={[0, 1.9, -1.45]} rgb="255,70,55" size={[4.2, 4.4]} opacity={0.34} />
      <HaloSuelo position={[0, 0, 0.12]} rgb="255,80,65" opacity={0.56} escala={[2.5, 1.8]} />
      <Sombra position={[-0.05, 0, 0.08]} escala={[1.1, 0.95]} opacity={0.75} />
      <Stickman
        pose={pose}
        position={[-0.05, y, 0.1]}
        rotation={[0, 0.08, 0.02 * Math.sin(t * 1.1)]}
        color="#d8d6d8"
        emissive="#ffa898"
        emissiveIntensity={0.08}
      />
      <Particulas t={tAbs} n={48} seed={79} color="#ff8f80" size={0.052} center={[0, 2.4, 0]} area={[5.0, 3.6, 3.0]} speed={0.22} opacity={0.42} dir={-1} />
      <Burst tSince={t - 0.26} origin={[0, 0.95, 0.3]} n={32} seed={81} color="#ffb0a5" size={0.05} power={0.55} gravity={3.0} life={0.95} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 12. FUTURO · yo caído vs. el que podría llegar a ser
// ---------------------------------------------------------------------------
export const EscenaFuturo: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, p } = c;
  const pasos = [0, 1, 2, 3].map((i) => ({ x: 0.02 + i * 0.4, h: 0.3 * (i + 1) }));
  const caer = ease.inOut(seg(p, 0.06, 0.62));
  const poseIzq = mixPose(POSE_KNEEL_UP, POSE_KNEEL_SLUMP, caer);
  poseIzq.torso = [poseIzq.torso[0] + Math.sin(t * 1.6) * 0.01, poseIzq.torso[1], 0];

  const despierta = ease.inOut(seg(p, 0.12, 0.92));
  const poseDer = mixPose(POSE_STAND_FIRM, POSE_HERO_OPEN, 0.32 + 0.45 * despierta);
  poseDer.torso = [poseDer.torso[0] + Math.sin(t * 1.9) * 0.012, 0, 0];
  poseDer.head = [poseDer.head[0] - 0.03 * despierta, 0, 0];

  return (
    <>
      <Suelo />
      {/* Izquierda: yo, si me rindo */}
      <HaloSuelo position={[-1.25, 0, 0.12]} rgb="110,150,255" opacity={0.3} escala={[1.6, 1.4]} />
      <Stickman
        pose={poseIzq}
        position={[-1.25, 0, 0.12]}
        rotation={[0, 0.06, 0]}
        color="#9aa5ba"
        emissive="#ff9b8c"
        emissiveIntensity={0.06}
        opacity={0.93}
      />
      <Particulas t={tAbs} n={32} seed={87} color="#9fb8ff" size={0.045} center={[-1.25, 2.0, 0]} area={[1.9, 3.4, 2.2]} speed={0.09} opacity={0.3} />

      {/* Escalera que conecta con el futuro */}
      {pasos.map((e, i) => (
        <Bloque
          key={i}
          position={[e.x, e.h / 2, -0.02]}
          size={[0.42, e.h, 0.92]}
          color="#1c1a17"
          top="#ffc24a"
          emissiveTop={0.55 + 0.95 * ease.inOut(seg(p, 0.05 + i * 0.12, 0.35 + i * 0.12))}
          metalness={0.42}
        />
      ))}
      <HaloVertical position={[1.12, 2.9, -1.4]} rgb="255,194,74" size={[3.0, 3.8]} opacity={0.42} />
      <HaloSuelo position={[1.02, 0, 0.15]} rgb="255,190,80" opacity={0.62} escala={[2.2, 1.6]} />
      <Sombra position={[1.16, 1.214, 0.12]} escala={[0.75, 0.62]} opacity={0.5} />
      <Stickman
        pose={poseDer}
        position={[1.16, 1.2, 0.12]}
        rotation={[0, -0.16, 0]}
        color="#ffe2a6"
        emissive="#ffb64a"
        emissiveIntensity={0.42 + 0.14 * despierta}
      />
      <Particulas t={tAbs} n={60} seed={89} color="#ffd27a" size={0.06} center={[1.1, 2.9, 0]} area={[2.4, 3.8, 2.6]} speed={0.22} opacity={0.72} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 13. LEVANTA · se levanta, se sacude el polvo y da el siguiente paso
// ---------------------------------------------------------------------------
export const EscenaLevanta: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, p, dur } = c;
  let pose: Pose;
  let x = 0;
  let rotY = 0.04;
  let y = 0;
  let arco = 0;

  if (p < 0.16) {
    pose = mixPose(POSE_KNEEL_SLUMP, POSE_KNEEL_UP, ease.inOut(seg(p, 0.0, 0.16)));
  } else if (p < 0.42) {
    pose = mixPose(POSE_KNEEL_UP, POSE_STAND, ease.inOut(seg(p, 0.16, 0.42)));
  } else if (p < 0.72) {
    const env = Math.sin(seg(p, 0.42, 0.72) * Math.PI);
    pose = mixPose(POSE_STAND, POSE_STAND_FIRM, env);
    const wig = Math.sin(t * 27) * env;
    pose.torso = [pose.torso[0], pose.torso[1], wig * 0.055];
    pose.head = [pose.head[0], pose.head[1], -wig * 0.05];
    pose.armL = { s: [pose.armL.s[0], pose.armL.s[1], pose.armL.s[2] - 0.18 * env], e: pose.armL.e - 0.15 * env };
    pose.armR = { s: [pose.armR.s[0], pose.armR.s[1], pose.armR.s[2] + 0.18 * env], e: pose.armR.e - 0.15 * env };
  } else {
    const s = seg(p, 0.72, 1.0);
    const w = Math.sin(clamp(s * 1.12, 0, 1) * Math.PI);
    pose = mixPose(POSE_STAND_FIRM, poseWalk((p - 0.72) * dur * 9.0 + 0.5), w * 0.9);
    pose = mixPose(pose, POSE_STAND_FIRM, ease.inOut(seg(p, 0.93, 1.0)));
    x = 0.64 * ease.inOut(seg(p, 0.72, 0.96));
    y = 0.14 * ease.inOut(seg(p, 0.82, 0.96));
    arco = Math.sin(seg(p, 0.72, 0.96) * Math.PI) * 0.07;
    rotY = 0.04 + 0.24 * w;
  }

  const color = new THREE.Color("#d8d5d3").lerp(new THREE.Color("#fff0d2"), ease.inOut(seg(p, 0.22, 0.86))).getStyle();
  const brillo = lerp(0.08, 0.4, ease.inOut(seg(p, 0.22, 0.9)));
  const halo = ease.inOut(seg(p, 0.18, 0.95));
  const tDust = t - dur * 0.42;
  const tGold = t - dur * 0.44;

  return (
    <>
      <Suelo />
      <HaloVertical position={[0.3, 2.1, -1.5]} rgb="255,194,74" size={[4.4, 4.8]} opacity={lerp(0.06, 0.42, halo)} />
      <HaloSuelo position={[0.35, 0, 0.14]} rgb="255,190,80" opacity={lerp(0.1, 0.8, halo)} escala={[2.6, 1.8]} />

      {/* escalón al que dará el siguiente paso */}
      <Bloque
        position={[1.0, 0.07, 0.08]}
        size={[1.22, 0.14, 0.96]}
        color="#1c1a17"
        top="#ffc24a"
        emissiveTop={lerp(0.18, 1.25, ease.inOut(seg(p, 0.55, 0.92)))}
        metalness={0.42}
      />

      <Sombra position={[x, y + 0.018, 0.1]} escala={[0.95, 0.82]} opacity={0.6} />
      <Stickman pose={pose} position={[x, y + arco, 0.1]} rotation={[0, rotY, 0]} color={color} emissive="#ffc24a" emissiveIntensity={brillo} />

      <Burst tSince={tDust} origin={[0, 1.25, 0.35]} n={58} seed={83} color="#e8e2d6" size={0.048} power={0.62} gravity={2.7} life={1.15} />
      <Burst tSince={tGold} origin={[0, 1.5, 0.4]} n={46} seed={85} color="#ffd27a" size={0.062} power={0.72} gravity={1.3} life={1.45} />
      <Particulas t={tAbs} n={64} seed={86} color="#ffd27a" size={0.055} center={[0.3, 2.5, 0]} area={[5.0, 4.2, 3.0]} speed={0.28} opacity={lerp(0.25, 0.68, halo)} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 14-15. PODER · plano héroe y clímax
// ---------------------------------------------------------------------------
export const EscenaPoder: React.FC<{ c: Ctx; climax: boolean }> = ({ c, climax }) => {
  const { t, tAbs, p } = c;

  if (!climax) {
    const abre = ease.inOut(seg(p, 0.04, 0.85));
    const pose = mixPose(POSE_STAND, POSE_HERO_OPEN, abre);
    pose.torso = [pose.torso[0] + Math.sin(t * 2.2) * 0.01, 0, 0];
    pose.head = [pose.head[0] - 0.04 * abre, 0, 0];
    return (
      <>
        <Suelo />
        <HaloVertical position={[0, 2.0, -1.35]} rgb="255,194,74" size={[4.2, 4.6]} opacity={0.25} />
        <HaloSuelo position={[0, 0, 0.12]} rgb="255,190,80" opacity={0.55} escala={[2.4, 1.7]} />
        <Sombra position={[0, 0, 0.06]} escala={[1.05, 0.92]} opacity={0.75} />
        <Stickman pose={pose} position={[0, 0, 0.1]} emissiveIntensity={0.22} />
        <HazLuz r={2.7} o={0.03} z={-0.4} />
        <HazLuz r={1.55} o={0.05} z={-0.28} />
        <Particulas t={tAbs} n={74} seed={95} color="#ffd27a" size={0.058} center={[0, 3.0, 0]} area={[5.0, 5.2, 3.6]} speed={0.21} opacity={0.64} />
      </>
    );
  }

  const arma = ease.outCubic(seg(t, 0.1, 0.46));
  const pose = mixPose(POSE_HERO_OPEN, POSE_HERO_V, arma);
  const resp = Math.sin(t * 5.2) * 0.009;
  pose.torso = [-0.06 - 0.015 * arma + resp, 0, 0];
  pose.head = [-0.1 - 0.02 * arma, 0, 0];
  const tPulso = t - 0.3;
  const escala = 1 + (tPulso > 0 ? 0.05 * Math.exp(-tPulso * 4.2) * Math.sin(tPulso * 15) : 0);

  return (
    <>
      <Suelo />
      <HaloVertical position={[0, 2.3, -1.5]} rgb="255,194,74" size={[5.4, 5.8]} opacity={0.72} />
      <HaloSuelo position={[0, 0, 0.15]} rgb="255,190,80" opacity={0.95} escala={[3.3, 2.4]} />

      <Bloque position={[0, 0.22, 0]} size={[2.0, 0.44, 1.35]} color="#1c1a17" top="#ffc24a" emissiveTop={1.55} metalness={0.45} />
      {[-1, 1].map((s) => (
        <Bloque key={s} position={[s * 1.24, 0.11, 0.08]} size={[0.55, 0.22, 1.0]} color="#1a1816" top="#ffc24a" emissiveTop={1.2} metalness={0.42} />
      ))}

      <OndaSuelo tSince={t - 0.28} position={[0, 0.03, 0]} duration={1.5} maxRadius={4.6} />
      <Stickman pose={pose} position={[0, 0.44, 0.06]} scale={escala} color="#fff0d2" emissive="#ffc24a" emissiveIntensity={0.58} />
      <Burst tSince={t - 0.28} origin={[0, 2.2, 0.4]} n={110} seed={91} color="#ffd27a" size={0.075} power={1.25} gravity={2.4} life={2.2} />
      <Burst tSince={t - 0.32} origin={[0, 2.6, 0.2]} n={54} seed={93} color="#fff0c0" size={0.07} power={0.9} gravity={1.8} life={2.0} />
      <Particulas t={tAbs} n={100} seed={94} color="#ffd27a" size={0.068} center={[0, 2.9, 0]} area={[5.4, 5.0, 3.6]} speed={0.45} opacity={0.8} />
    </>
  );
};

// ---------------------------------------------------------------------------
// 16. FINAL · «Empieza hoy»
// ---------------------------------------------------------------------------
export const EscenaFinal: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs } = c;
  const pose: Pose = {
    ...POSE_HERO_V,
    torso: [-0.06 + Math.sin(t * 2.2) * 0.012, 0, 0],
    head: [-0.1, 0, 0.015 * Math.sin(t * 1.4)],
    armL: { s: [-0.04 + 0.015 * Math.sin(t * 2.4), 0, -2.38 - 0.025 * Math.sin(t * 2.4)], e: -0.06 },
    armR: { s: [-0.04 + 0.015 * Math.sin(t * 2.4 + 0.6), 0, 2.38 + 0.025 * Math.sin(t * 2.4 + 0.6)], e: -0.06 },
  };
  return (
    <>
      <Suelo />
      <HaloVertical position={[0, 1.9, -1.8]} rgb="255,194,74" size={[6.0, 6.0]} opacity={0.7} />
      <HaloSuelo position={[0, 0, 0.2]} rgb="255,190,80" opacity={0.95} escala={[3.6, 2.6]} />

      <Bloque position={[0, 0.22, 0]} size={[2.0, 0.44, 1.35]} color="#1c1a17" top="#ffc24a" emissiveTop={1.6} metalness={0.45} />
      {[-1, 1].map((s) => (
        <Bloque key={s} position={[s * 1.24, 0.11, 0.08]} size={[0.55, 0.22, 1.0]} color="#1a1816" top="#ffc24a" emissiveTop={1.25} metalness={0.42} />
      ))}

      <OndaSuelo tSince={t - 0.15} position={[0, 0.03, 0]} duration={1.9} maxRadius={4.8} />
      <Stickman pose={pose} position={[0, 0.44, 0.06]} color="#fff0d0" emissive="#ffc24a" emissiveIntensity={0.58} />
      <Burst tSince={t - 0.12} origin={[0, 1.9, 0.35]} n={96} seed={101} color="#ffd27a" size={0.075} power={1.08} gravity={2.0} life={2.7} />
      <Burst tSince={t - 1.1} origin={[0, 2.4, 0.2]} n={40} seed={103} color="#fff1c8" size={0.07} power={0.7} gravity={1.5} life={2.2} />
      <Particulas t={tAbs} n={110} seed={104} color="#ffd27a" size={0.064} center={[0, 2.6, 0]} area={[5.6, 4.6, 3.6]} speed={0.32} opacity={0.76} />
    </>
  );
};

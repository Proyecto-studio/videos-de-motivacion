import React from "react";
import { clamp, lerp } from "../theme";

export type V3 = [number, number, number];
export type Arm = { s: V3; e: number };
export type Leg = { h: V3; k: number };
export type Pose = {
  pelvisY: number;
  torso: V3;
  head: V3;
  armL: Arm;
  armR: Arm;
  legL: Leg;
  legR: Leg;
};

const V = (x: number, y: number, z: number): V3 => [x, y, z];
const mixV = (a: V3, b: V3, t: number): V3 => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/** Mezcla dos poses (para transiciones suaves). */
export const mixPose = (a: Pose, b: Pose, tRaw: number): Pose => {
  const t = clamp(tRaw, 0, 1);
  return {
    pelvisY: lerp(a.pelvisY, b.pelvisY, t),
    torso: mixV(a.torso, b.torso, t),
    head: mixV(a.head, b.head, t),
    armL: { s: mixV(a.armL.s, b.armL.s, t), e: lerp(a.armL.e, b.armL.e, t) },
    armR: { s: mixV(a.armR.s, b.armR.s, t), e: lerp(a.armR.e, b.armR.e, t) },
    legL: { h: mixV(a.legL.h, b.legL.h, t), k: lerp(a.legL.k, b.legL.k, t) },
    legR: { h: mixV(a.legR.h, b.legR.h, t), k: lerp(a.legR.k, b.legR.k, t) },
  };
};

/** Pose base de pie, relajado. */
export const POSE_STAND: Pose = {
  pelvisY: 1.205,
  torso: V(0, 0, 0),
  head: V(0, 0, 0),
  armL: { s: V(0.04, 0, -0.14), e: -0.18 },
  armR: { s: V(0.04, 0, 0.14), e: -0.18 },
  legL: { h: V(0, 0, -0.045), k: 0.02 },
  legR: { h: V(0, 0, 0.045), k: 0.02 },
};

/** De pie, firme, piernas separadas y puños cerrados. */
export const POSE_STAND_FIRM: Pose = {
  pelvisY: 1.19,
  torso: V(-0.03, 0, 0),
  head: V(-0.04, 0, 0),
  armL: { s: V(0.06, 0, -0.32), e: -0.45 },
  armR: { s: V(0.06, 0, 0.32), e: -0.45 },
  legL: { h: V(0, 0, -0.16), k: 0.02 },
  legR: { h: V(0, 0, 0.16), k: 0.02 },
};

/** Sentado en el suelo, piernas extendidas hacia delante, brazos sobre las rodillas. */
export const POSE_SIT_FLOOR: Pose = {
  pelvisY: 0.48,
  torso: V(0.30, 0.02, 0),
  head: V(0.30, 0, 0),
  armL: { s: V(-0.56, 0, -0.17), e: -0.48 },
  armR: { s: V(-0.56, 0, 0.17), e: -0.48 },
  legL: { h: V(-1.42, 0, -0.12), k: 0.42 },
  legR: { h: V(-1.42, 0, 0.12), k: 0.42 },
};

/** Sentado esperando: algo más erguido, una mano cerca de la cara. */
export const POSE_SIT_WAIT: Pose = {
  pelvisY: 0.49,
  torso: V(0.20, -0.05, 0),
  head: V(0.14, 0, 0.06),
  armL: { s: V(-0.72, 0, -0.22), e: -0.78 },
  armR: { s: V(-0.44, 0, 0.18), e: -0.34 },
  legL: { h: V(-1.36, 0, -0.12), k: 0.50 },
  legR: { h: V(-1.48, 0, 0.12), k: 0.35 },
};

/** Sentado sobre un bloque, piernas colgando (comparativa). */
export const POSE_SIT_PERCH: Pose = {
  pelvisY: 0.84,
  torso: V(0.24, -0.05, 0),
  head: V(0.20, 0, 0.08),
  armL: { s: V(-0.70, 0, -0.22), e: -0.75 },
  armR: { s: V(-0.38, 0, 0.16), e: -0.32 },
  legL: { h: V(-1.25, 0, -0.10), k: 1.32 },
  legR: { h: V(-1.34, 0, 0.10), k: 1.22 },
};

/** De rodillas en el suelo, torso y cabeza hundidos. */
export const POSE_KNEEL_SLUMP: Pose = {
  pelvisY: 0.665,
  torso: V(0.44, 0, 0),
  head: V(0.42, 0, 0.04),
  armL: { s: V(-0.42, 0, -0.12), e: -0.20 },
  armR: { s: V(-0.42, 0, 0.12), e: -0.20 },
  legL: { h: V(-0.20, 0, -0.10), k: 1.72 },
  legR: { h: V(-0.20, 0, 0.10), k: 1.72 },
};

/** De rodillas pero con la cabeza levantada: rodilla derecha al suelo, pie izquierdo plantado. */
export const POSE_KNEEL_UP: Pose = {
  pelvisY: 0.675,
  torso: V(0.14, 0, 0),
  head: V(-0.12, 0, 0),
  armL: { s: V(-0.62, 0, -0.16), e: -0.55 },
  armR: { s: V(0.28, 0, 0.20), e: -0.30 },
  legL: { h: V(-0.20, 0, -0.12), k: 1.72 },
  legR: { h: V(-1.50, 0, 0.10), k: 1.42 },
};

/** Héroe con los brazos en V. */
export const POSE_HERO_V: Pose = {
  pelvisY: 1.20,
  torso: V(-0.06, 0, 0),
  head: V(-0.10, 0, 0),
  armL: { s: V(-0.04, 0, -2.38), e: -0.06 },
  armR: { s: V(-0.04, 0, 2.38), e: -0.06 },
  legL: { h: V(0, 0, -0.11), k: 0.02 },
  legR: { h: V(0, 0, 0.11), k: 0.02 },
};

/** Héroe en penumbra, brazos entreabiertos. */
export const POSE_HERO_OPEN: Pose = {
  pelvisY: 1.20,
  torso: V(-0.04, 0, 0),
  head: V(-0.06, 0, 0),
  armL: { s: V(-0.08, 0, -0.62), e: -0.32 },
  armR: { s: V(-0.08, 0, 0.62), e: -0.32 },
  legL: { h: V(0, 0, -0.10), k: 0.02 },
  legR: { h: V(0, 0, 0.10), k: 0.02 },
};

/** Pose de caminar/correr suave según fase (radianes). */
export const poseWalk = (phase: number): Pose => {
  const sw = Math.sin(phase);
  const bob = Math.abs(Math.cos(phase));
  return {
    pelvisY: 1.172 + 0.024 * bob,
    torso: V(0.075, 0.075 * sw, 0.022 * sw),
    head: V(-0.03, -0.04 * sw, 0),
    armL: { s: V(-0.44 * sw, 0, -0.14), e: -0.28 - 0.26 * Math.max(0, sw) },
    armR: { s: V(0.44 * sw, 0, 0.14), e: -0.28 - 0.26 * Math.max(0, -sw) },
    legL: { h: V(0.52 * sw, 0, -0.05), k: 0.08 + 0.62 * Math.max(0, -sw) },
    legR: { h: V(-0.52 * sw, 0, 0.05), k: 0.08 + 0.62 * Math.max(0, sw) },
  };
};

/** Pose de alimentar una acción (escribir, marcar, hablar): pequeñas variaciones sobre stand. */
export const poseIdle = (t: number, amplitud = 1): Pose => {
  const s = Math.sin(t * 1.7) * 0.018 * amplitud;
  return {
    ...POSE_STAND,
    torso: V(0.01 + s * 0.5, Math.sin(t * 0.55) * 0.03, Math.sin(t * 0.8) * 0.012),
    head: V(-0.02 + s, Math.sin(t * 0.45) * 0.04, 0),
    armL: { s: V(0.04 + s, 0, -0.14 - Math.abs(s)), e: -0.20 + s },
    armR: { s: V(0.04 - s, 0, 0.14 + Math.abs(s)), e: -0.20 - s },
  };
};

export type StickmanProps = {
  pose: Pose;
  position?: V3;
  rotation?: V3;
  scale?: number;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  roughness?: number;
  metalness?: number;
  opacity?: number;
  visible?: boolean;
};

/**
 * Stickman 3D minimalista: esfera (cabeza) + cápsulas (tronco, brazos, piernas).
 * Sin cara, como las referencias. Todas las articulaciones se interpolan con Pose.
 */
export const Stickman: React.FC<StickmanProps> = ({
  pose,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = "#f5f1e8",
  emissive = "#ffe9c4",
  emissiveIntensity = 0.16,
  roughness = 0.42,
  metalness = 0.04,
  opacity = 1,
  visible = true,
}) => {
  if (!visible) return null;
  const mat = (extra?: { dim?: number }) => (
    <meshStandardMaterial
      color={color}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity * (extra?.dim ?? 1)}
      roughness={roughness}
      metalness={metalness}
      transparent={opacity < 1}
      opacity={opacity}
      depthWrite={opacity >= 0.99}
    />
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={[0, pose.pelvisY, 0]}>
        {/* pelvis */}
        <mesh position={[0, 0.02, 0]}>
          <sphereGeometry args={[0.195, 20, 14]} />
          {mat()}
        </mesh>

        {/* pierna izquierda (x negativa) */}
        <group position={[-0.15, -0.02, 0]} rotation={pose.legL.h}>
          <mesh position={[0, -0.28, 0]}>
            <capsuleGeometry args={[0.094, 0.37, 5, 12]} />
            {mat()}
          </mesh>
          <group position={[0, -0.56, 0]} rotation={[pose.legL.k, 0, 0]}>
            <mesh position={[0, -0.28, 0]}>
              <capsuleGeometry args={[0.088, 0.38, 5, 12]} />
              {mat()}
            </mesh>
            <mesh position={[0, -0.54, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.085, 0.2, 5, 12]} />
              {mat()}
            </mesh>
          </group>
        </group>

        {/* pierna derecha (x positiva) */}
        <group position={[0.15, -0.02, 0]} rotation={pose.legR.h}>
          <mesh position={[0, -0.28, 0]}>
            <capsuleGeometry args={[0.094, 0.37, 5, 12]} />
            {mat()}
          </mesh>
          <group position={[0, -0.56, 0]} rotation={[pose.legR.k, 0, 0]}>
            <mesh position={[0, -0.28, 0]}>
              <capsuleGeometry args={[0.088, 0.38, 5, 12]} />
              {mat()}
            </mesh>
            <mesh position={[0, -0.54, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.085, 0.2, 5, 12]} />
              {mat()}
            </mesh>
          </group>
        </group>

        {/* tronco, cabeza y brazos */}
        <group rotation={pose.torso}>
          <mesh position={[0, 0.38, 0]}>
            <capsuleGeometry args={[0.185, 0.5, 6, 16]} />
            {mat()}
          </mesh>
          <mesh position={[0, 0.86, 0]}>
            <capsuleGeometry args={[0.105, 0.12, 5, 12]} />
            {mat()}
          </mesh>

          <group position={[0, 1.02, 0]} rotation={pose.head}>
            <mesh position={[0, 0.21, 0]}>
              <sphereGeometry args={[0.27, 24, 18]} />
              {mat()}
            </mesh>
          </group>

          {/* brazo izquierdo */}
          <group position={[-0.25, 0.68, 0]} rotation={pose.armL.s}>
            <mesh position={[0, -0.24, 0]}>
              <capsuleGeometry args={[0.082, 0.32, 5, 12]} />
              {mat()}
            </mesh>
            <group position={[0, -0.48, 0]} rotation={[pose.armL.e, 0, 0]}>
              <mesh position={[0, -0.23, 0]}>
                <capsuleGeometry args={[0.076, 0.3, 5, 12]} />
                {mat()}
              </mesh>
              <mesh position={[0, -0.48, 0]}>
                <sphereGeometry args={[0.1, 16, 12]} />
                {mat()}
              </mesh>
            </group>
          </group>

          {/* brazo derecho */}
          <group position={[0.25, 0.68, 0]} rotation={pose.armR.s}>
            <mesh position={[0, -0.24, 0]}>
              <capsuleGeometry args={[0.082, 0.32, 5, 12]} />
              {mat()}
            </mesh>
            <group position={[0, -0.48, 0]} rotation={[pose.armR.e, 0, 0]}>
              <mesh position={[0, -0.23, 0]}>
                <capsuleGeometry args={[0.076, 0.3, 5, 12]} />
                {mat()}
              </mesh>
              <mesh position={[0, -0.48, 0]}>
                <sphereGeometry args={[0.1, 16, 12]} />
                {mat()}
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

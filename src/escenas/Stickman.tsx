import React from "react";
import * as THREE from "three";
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
  armL: { s: V(0.04, 0, -0.14), e: -0.1 },
  armR: { s: V(0.04, 0, 0.14), e: -0.1 },
  legL: { h: V(0, 0, -0.045), k: 0.02 },
  legR: { h: V(0, 0, 0.045), k: 0.02 },
};

/** De pie, firme, piernas separadas y puños cerrados. */
export const POSE_STAND_FIRM: Pose = {
  pelvisY: 1.19,
  torso: V(-0.03, 0, 0),
  head: V(-0.04, 0, 0),
  armL: { s: V(0.06, 0, -0.32), e: -0.22 },
  armR: { s: V(0.06, 0, 0.32), e: -0.22 },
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
    // En 2D el balanceo de brazos es suave: el codo flexiona en el plano.
    armL: { s: V(-0.16 * sw, 0, -0.15), e: -0.12 - 0.26 * Math.max(0, sw) },
    armR: { s: V(0.16 * sw, 0, 0.15), e: -0.12 - 0.26 * Math.max(0, -sw) },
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
    armL: { s: V(0.04 + s, 0, -0.14 - Math.abs(s)), e: -0.12 + s },
    armR: { s: V(0.04 - s, 0, 0.14 + Math.abs(s)), e: -0.12 - s },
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

// ---------------------------------------------------------------------------
// Stickman 2D plano
//
// La animación sigue viviendo en las poses 3D (walk, idle, sentado, héroe…).
// Calculamos las articulaciones con la misma jerarquía y las dibujamos como
// barras y círculos planos. La profundidad Z se convierte en un pequeño
// desplazamiento horizontal para conservar el gesto de las piernas al caminar
// o al estar sentado, pero el personaje siempre se ve como un dibujo 2D.
// ---------------------------------------------------------------------------

type Punto2 = { x: number; y: number };

const PROFUNDIDAD_X = 0.72;
const CONTORNO = "#241b14";
const ORDEN_BASE = 1000;

const quat = (e: V3) => new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2], "XYZ"));
const vec = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Proyecta el punto 3D de la pose al plano 2D del dibujo. */
const plano = (p: THREE.Vector3): Punto2 => ({
  x: p.x + p.z * PROFUNDIDAD_X,
  y: p.y,
});

/** Gira un vector 2D un ángulo (radianes, CCW positivo). */
const girar2 = (x: number, y: number, ang: number): Punto2 => ({
  x: x * Math.cos(ang) - y * Math.sin(ang),
  y: x * Math.sin(ang) + y * Math.cos(ang),
});

/**
 * Antebrazo 2D: parte del codo y flexiona dentro del plano. En 3D el codo
 * giraba en profundidad y al proyectarlo parecía que el brazo se estiraba
 * hacia un lado; flexionando en el plano el gesto se lee de frente.
 * Izquierda (lado -1) flexiona CCW; derecha (lado 1) flexiona CW.
 */
const antebrazo2D = (hombro: Punto2, codo: Punto2, e: number, lado: -1 | 1): Punto2 => {
  const dx = codo.x - hombro.x;
  const dy = codo.y - hombro.y;
  const L = Math.hypot(dx, dy) || 1;
  const ang = (lado < 0 ? 1 : -1) * -e;
  const r = girar2(dx / L, dy / L, ang);
  return { x: codo.x + r.x * 0.48, y: codo.y + r.y * 0.48 };
};

const Barra: React.FC<{
  a: Punto2;
  b: Punto2;
  r: number;
  color: string;
  opacity: number;
  orden: number;
}> = ({ a, b, r, color, opacity, orden }) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const largo = Math.hypot(dx, dy);
  if (largo < 0.001) return null;
  const comun = {
    position: [(a.x + b.x) / 2, (a.y + b.y) / 2, 0] as [number, number, number],
    rotation: [0, 0, Math.atan2(dy, dx)] as [number, number, number],
  };
  const forma = (radio: number) => {
    const h = largo / 2;
    const s = new THREE.Shape();
    s.moveTo(-h, -radio);
    s.lineTo(h, -radio);
    s.absarc(h, 0, radio, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-h, radio);
    s.absarc(-h, 0, radio, Math.PI / 2, Math.PI * 1.5, false);
    return s;
  };
  return (
    <>
      <mesh {...comun} renderOrder={ORDEN_BASE + orden}>
        <shapeGeometry args={[forma(r + 0.014)]} />
        <meshBasicMaterial
          color={CONTORNO}
          transparent
          opacity={opacity * 0.72}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh {...comun} renderOrder={ORDEN_BASE + orden + 0.5}>
        <shapeGeometry args={[forma(r)]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
};

const Circulo: React.FC<{
  p: Punto2;
  r: number;
  color: string;
  opacity: number;
  orden: number;
  sx?: number;
  sy?: number;
}> = ({ p, r, color, opacity, orden, sx = 1, sy = 1 }) => (
  <>
    <mesh position={[p.x, p.y, 0]} scale={[sx, sy, 1]} renderOrder={ORDEN_BASE + orden}>
      <circleGeometry args={[r + 0.014, 28]} />
      <meshBasicMaterial
        color={CONTORNO}
        transparent
        opacity={opacity * 0.72}
        side={THREE.DoubleSide}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
    <mesh position={[p.x, p.y, 0]} scale={[sx, sy, 1]} renderOrder={ORDEN_BASE + orden + 0.5}>
      <circleGeometry args={[r, 28]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  </>
);

/**
 * Stickman 2D: cabeza circular, torso y extremidades de barras planas con
 * articulaciones solapadas. Sin cuello cilíndrico ni piezas flotantes.
 */
export const Stickman: React.FC<StickmanProps> = ({
  pose,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = "#f5f1e8",
  emissive = "#ffe9c4",
  emissiveIntensity = 0.16,
  opacity = 1,
  visible = true,
}) => {
  if (!visible) return null;

  const relleno = React.useMemo(() => {
    const base = new THREE.Color(color);
    const calido = new THREE.Color(emissive);
    base.lerp(calido, clamp(emissiveIntensity * 0.45, 0, 0.28));
    return `#${base.getHexString()}`;
  }, [color, emissive, emissiveIntensity]);

  const qTorso = quat(pose.torso);
  const qHead = quat(pose.head);
  const qBrazoL = quat(pose.armL.s);
  const qBrazoR = quat(pose.armR.s);
  const qPiernaL = quat(pose.legL.h);
  const qPiernaR = quat(pose.legR.h);
  const qRodillaL = quat([pose.legL.k, 0, 0]);
  const qRodillaR = quat([pose.legR.k, 0, 0]);

  const origen = vec(0, pose.pelvisY, 0);
  const pelvis3 = origen.clone().add(vec(0, 0.02, 0));
  const pecho3 = origen.clone().add(vec(0, 1.04, 0).applyQuaternion(qTorso));
  const pivoteCabeza3 = origen.clone().add(vec(0, 1.02, 0).applyQuaternion(qTorso));
  const cabeza3 = pivoteCabeza3.clone().add(vec(0, 0.21, 0).applyQuaternion(qHead).applyQuaternion(qTorso));

  // En 2D los hombros van pegados al borde del torso: si se separan como en
  // 3D (donde la profundidad los escondía) los brazos parecen flotar.
  const hombroL3 = origen.clone().add(vec(-0.17, 0.66, 0).applyQuaternion(qTorso));
  const hombroR3 = origen.clone().add(vec(0.17, 0.66, 0).applyQuaternion(qTorso));
  const codoL3 = hombroL3.clone().add(vec(0, -0.48, 0).applyQuaternion(qBrazoL));
  const codoR3 = hombroR3.clone().add(vec(0, -0.48, 0).applyQuaternion(qBrazoR));

  const caderaL3 = origen.clone().add(vec(-0.15, -0.02, 0));
  const caderaR3 = origen.clone().add(vec(0.15, -0.02, 0));
  const rodillaL3 = caderaL3.clone().add(vec(0, -0.56, 0).applyQuaternion(qPiernaL));
  const rodillaR3 = caderaR3.clone().add(vec(0, -0.56, 0).applyQuaternion(qPiernaR));
  const tobilloL3 = rodillaL3.clone().add(vec(0, -0.56, 0).applyQuaternion(qRodillaL).applyQuaternion(qPiernaL));
  const tobilloR3 = rodillaR3.clone().add(vec(0, -0.56, 0).applyQuaternion(qRodillaR).applyQuaternion(qPiernaR));

  // La cabeza se apoya directamente sobre el torso: no hay una pieza de
  // cuello independiente que pueda verse rara o flotante.
  const pelvis = plano(pelvis3);
  const pecho = plano(pecho3);
  const cabeza = plano(cabeza3);

  const hombroL = plano(hombroL3);
  const hombroR = plano(hombroR3);
  const codoL = plano(codoL3);
  const codoR = plano(codoR3);
  const manoL = antebrazo2D(hombroL, codoL, pose.armL.e, -1);
  const manoR = antebrazo2D(hombroR, codoR, pose.armR.e, 1);

  const caderaL = plano(caderaL3);
  const caderaR = plano(caderaR3);
  const rodillaL = plano(rodillaL3);
  const rodillaR = plano(rodillaR3);
  const tobilloL = plano(tobilloL3);
  const tobilloR = plano(tobilloR3);

  return (
    // Billboards: el dibujo siempre mira a cámara. Girarlo en Y lo escorzaba
    // (la cabeza pasaba de círculo a óvalo), así que solo se aplica la
    // inclinación en el plano (Z).
    <group position={position} rotation={[0, 0, rotation[2]]} scale={scale}>
      {/* piernas: primero la izquierda (más lejana) y luego la derecha */}
      <Barra a={caderaL} b={rodillaL} r={0.1} color={relleno} opacity={opacity} orden={18} />
      <Barra a={rodillaL} b={tobilloL} r={0.094} color={relleno} opacity={opacity} orden={19} />
      <Circulo p={tobilloL} r={0.095} color={relleno} opacity={opacity} orden={20} sx={1.5} sy={0.82} />

      <Barra a={caderaR} b={rodillaR} r={0.1} color={relleno} opacity={opacity} orden={21} />
      <Barra a={rodillaR} b={tobilloR} r={0.094} color={relleno} opacity={opacity} orden={22} />
      <Circulo p={tobilloR} r={0.095} color={relleno} opacity={opacity} orden={23} sx={1.5} sy={0.82} />

      {/* pelvis y torso */}
      <Circulo p={pelvis} r={0.2} color={relleno} opacity={opacity} orden={25} />
      <Barra a={pelvis} b={pecho} r={0.18} color={relleno} opacity={opacity} orden={30} />
      <Circulo p={pecho} r={0.18} color={relleno} opacity={opacity} orden={31} />

      {/* brazos: izquierdo detrás, derecho delante; el hombro se funde con el torso */}
      <Circulo p={hombroL} r={0.1} color={relleno} opacity={opacity} orden={34} />
      <Circulo p={hombroR} r={0.1} color={relleno} opacity={opacity} orden={34} />
      <Barra a={hombroL} b={codoL} r={0.088} color={relleno} opacity={opacity} orden={36} />
      <Barra a={codoL} b={manoL} r={0.082} color={relleno} opacity={opacity} orden={37} />
      <Circulo p={manoL} r={0.1} color={relleno} opacity={opacity} orden={39} />

      <Barra a={hombroR} b={codoR} r={0.088} color={relleno} opacity={opacity} orden={41} />
      <Barra a={codoR} b={manoR} r={0.082} color={relleno} opacity={opacity} orden={42} />
      <Circulo p={manoR} r={0.1} color={relleno} opacity={opacity} orden={44} />

      {/* cabeza */}
      <Circulo p={cabeza} r={0.275} color={relleno} opacity={opacity} orden={50} />
    </group>
  );
};

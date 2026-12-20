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
// Personaje 2D plano
//
// La animación sigue viviendo en las poses 3D (walk, idle, sentado, héroe…).
// Calculamos las articulaciones con la misma jerarquía y las dibujamos como un
// dibujo plano: cabeza redonda con cara y pelo, camiseta negra, vaqueros cortos
// azules, brazos y piernas finos y zapatillas blancas. La profundidad Z se
// convierte en un pequeño desplazamiento horizontal para conservar el gesto de
// las piernas al caminar o al estar sentado, pero el personaje siempre se ve
// como un dibujo 2D.
// ---------------------------------------------------------------------------

type Punto2 = { x: number; y: number };

const PROFUNDIDAD_X = 0.72;
const CONTORNO = "#241b14";
const ORDEN_BASE = 1000;
const GRUESO = 0.014;
const RIM = 0.024;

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

/** Punto a una fracción f del segmento a→b (para mangas y perneras). */
const tramo = (a: Punto2, b: Punto2, f: number): Punto2 => ({
  x: lerp(a.x, b.x, f),
  y: lerp(a.y, b.y, f),
});

// ------------------------------- color -------------------------------------

type RGB = [number, number, number];

const aRGB = (hex: string): RGB => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const aHex = (c: RGB): string =>
  "#" + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
const mezcla = (a: string, b: string, t: number): string => {
  const A = aRGB(a);
  const B = aRGB(b);
  const k = clamp(t, 0, 1);
  return aHex([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k]);
};
const atenua = (a: string, ratio: RGB): string => {
  const A = aRGB(a);
  return aHex([A[0] * ratio[0], A[1] * ratio[1], A[2] * ratio[2]]);
};

type Paleta = {
  piel: string;
  pielSombra: string;
  pelo: string;
  camiseta: string;
  denim: string;
  zapato: string;
  suela: string;
  contorno: string;
  borde: string;
  ojo: string;
  brilloOjo: string;
  rubor: string;
};

const REF_NEUTRO = aRGB("#f6f1e6");

/**
 * Paleta del personaje. `ratio` viene del color/emissive que pide cada plano:
 * los planos fríos o en sombra lo atenúan y lo enfrian; `calido` (0..1) funde
 * los colores con la luz dorada del clímax sin perder la ropa ni la cara.
 */
const paletaDe = (ratio: RGB, cal: number): Paleta => {
  const fr = (h: string) => atenua(h, ratio);
  const cl = (h: string, hacia: string, t: number) => mezcla(fr(h), hacia, cal * t);
  return {
    piel: cl("#f1c095", "#ffd38f", 0.5),
    pielSombra: cl("#dca077", "#eeb06a", 0.5),
    pelo: cl("#3a2a22", "#8a5f31", 0.4),
    camiseta: cl("#20242e", "#6a5435", 0.34),
    denim: cl("#4a75a8", "#ffcf80", 0.3),
    zapato: cl("#f8f4ea", "#ffe2a6", 0.85),
    suela: cl("#c9c0ae", "#e0a85c", 0.7),
    contorno: mezcla(fr(CONTORNO), "#8a5a24", cal * 0.6),
    borde: mezcla("#f6eddc", "#ffd27a", cal),
    ojo: "#241b14",
    brilloOjo: "#fff8ec",
    rubor: "#ee9c80",
  };
};

// ------------------------------ primitivas ---------------------------------

/** Trazo redondeado sin contorno (cejas, detalles). */
const Trazo: React.FC<{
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
  if (largo < 0.0005) return null;
  const h = largo / 2;
  const forma = (radio: number) => {
    const s = new THREE.Shape();
    s.moveTo(-h, -radio);
    s.lineTo(h, -radio);
    s.absarc(h, 0, radio, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-h, radio);
    s.absarc(-h, 0, radio, Math.PI / 2, Math.PI * 1.5, false);
    return s;
  };
  return (
    <mesh
      position={[(a.x + b.x) / 2, (a.y + b.y) / 2, 0]}
      rotation={[0, 0, Math.atan2(dy, dx)]}
      renderOrder={ORDEN_BASE + orden}
    >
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
  );
};

/**
 * Barra (cápsula plana) con tres capas: halo claro de silueta (para que la
 * camiseta negra y el resto del cuerpo se despeguen del fondo oscuro),
 * contorno y relleno. El halo se dibuja con renderOrder bajo para que solo
 * asome por fuera de la silueta del personaje.
 */
const Barra: React.FC<{
  a: Punto2;
  b: Punto2;
  r: number;
  color: string;
  contorno: string;
  borde: string;
  opacity: number;
  orden: number;
  rim?: boolean;
}> = ({ a, b, r, color, contorno, borde, opacity, orden, rim = true }) => {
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
      {rim && (
        <mesh {...comun} renderOrder={ORDEN_BASE - 100 + orden}>
          <shapeGeometry args={[forma(r + GRUESO + RIM)]} />
          <meshBasicMaterial
            color={borde}
            transparent
            opacity={opacity}
            side={THREE.DoubleSide}
            depthTest={false}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
      <mesh {...comun} renderOrder={ORDEN_BASE + orden}>
        <shapeGeometry args={[forma(r + GRUESO)]} />
        <meshBasicMaterial
          color={contorno}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh {...comun} renderOrder={ORDEN_BASE + orden + 0.4}>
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

/** Círculo/elipse plana con halo, contorno y relleno. */
const Circulo: React.FC<{
  p: Punto2;
  r: number;
  color: string;
  contorno: string;
  borde: string;
  opacity: number;
  orden: number;
  sx?: number;
  sy?: number;
}> = ({ p, r, color, contorno, borde, opacity, orden, sx = 1, sy = 1 }) => (
  <>
    <mesh position={[p.x, p.y, 0]} scale={[sx, sy, 1]} renderOrder={ORDEN_BASE - 100 + orden}>
      <circleGeometry args={[r + GRUESO + RIM, 36]} />
      <meshBasicMaterial
        color={borde}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
    <mesh position={[p.x, p.y, 0]} scale={[sx, sy, 1]} renderOrder={ORDEN_BASE + orden}>
      <circleGeometry args={[r + GRUESO, 36]} />
      <meshBasicMaterial
        color={contorno}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
    <mesh position={[p.x, p.y, 0]} scale={[sx, sy, 1]} renderOrder={ORDEN_BASE + orden + 0.4}>
      <circleGeometry args={[r, 36]} />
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

/** Mancha elíptica sin contorno (detalles de la cara, en coordenadas locales). */
const Mancha: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  color: string;
  opacity: number;
  orden: number;
}> = ({ cx, cy, rx, ry, color, opacity, orden }) => (
  <mesh position={[cx, cy, 0]} scale={[rx, ry, 1]} renderOrder={ORDEN_BASE + orden}>
    <circleGeometry args={[1, 28]} />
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
);

/** Ceja redondeada de un lado (lado -1 izquierda, 1 derecha): arco amable. */
const Ceja: React.FC<{ lado: -1 | 1; color: string; opacity: number; orden: number }> = ({
  lado,
  color,
  opacity,
  orden,
}) => (
  <>
    <Trazo
      a={{ x: lado * 0.05, y: 0.052 }}
      b={{ x: lado * 0.104, y: 0.066 }}
      r={0.015}
      color={color}
      opacity={opacity}
      orden={orden}
    />
    <Trazo
      a={{ x: lado * 0.104, y: 0.066 }}
      b={{ x: lado * 0.152, y: 0.054 }}
      r={0.015}
      color={color}
      opacity={opacity}
      orden={orden + 0.2}
    />
  </>
);

/** Pelo: casquete superior con flequillo ondulado barrido a un lado. */
const formaPelo = (): THREE.Shape => {
  const s = new THREE.Shape();
  s.moveTo(0.29, 0.04);
  s.bezierCurveTo(0.278, 0.018, 0.245, 0.086, 0.185, 0.108);
  s.bezierCurveTo(0.132, 0.127, 0.07, 0.11, 0.018, 0.128);
  s.bezierCurveTo(-0.045, 0.147, -0.125, 0.104, -0.19, 0.108);
  s.bezierCurveTo(-0.245, 0.111, -0.278, 0.062, -0.29, 0.04);
  // Arco exterior por la coronilla, de la sien izquierda a la derecha.
  s.absarc(0, 0.004, 0.292, Math.PI - 0.1236, 0.1236, true);
  return s;
};

/**
 * Camiseta: forma propia (no una cápsula) con bajo recto a la altura de la
 * cadera y hombros que suben por detrás de la cabeza. En coordenadas locales:
 * +y sube por el torso y el bajo queda a la altura de la pelvis.
 */
const formaCamiseta = (e = 0): THREE.Shape => {
  const s = new THREE.Shape();
  s.moveTo(-0.185 - e, -0.045 - e);
  s.quadraticCurveTo(0, -0.085 - e, 0.185 + e, -0.045 - e);
  s.quadraticCurveTo(0.208 + e, 0.3, 0.203 + e, 0.6);
  // Hombros que suben en diagonal bajo la barbilla y cuello oculto tras la
  // cabeza: así no asoma una columna negra alta a los lados de la cara.
  s.quadraticCurveTo(0.2 + e, 0.72, 0.215 + e, 0.82);
  s.quadraticCurveTo(0.175 + e, 0.92, 0.075, 1.0 + e);
  s.quadraticCurveTo(0.04, 1.04 + e, 0, 1.04 + e);
  s.quadraticCurveTo(-0.04, 1.04 + e, -0.075, 1.0 + e);
  s.quadraticCurveTo(-0.175 - e, 0.92, -0.215 - e, 0.82);
  s.quadraticCurveTo(-0.2 - e, 0.72, -0.203 - e, 0.55);
  s.quadraticCurveTo(-0.208 - e, 0.3, -0.185 - e, -0.045 - e);
  return s;
};

const Camiseta: React.FC<{
  pelvis: Punto2;
  pecho: Punto2;
  color: string;
  contorno: string;
  borde: string;
  opacity: number;
  orden: number;
}> = ({ pelvis, pecho, color, contorno, borde, opacity, orden }) => {
  const dx = pecho.x - pelvis.x;
  const dy = pecho.y - pelvis.y;
  const ang = Math.atan2(-dx, dy);
  return (
    <group position={[pelvis.x, pelvis.y, 0]} rotation={[0, 0, ang]}>
      <mesh renderOrder={ORDEN_BASE - 100 + orden}>
        <shapeGeometry args={[formaCamiseta(GRUESO + RIM)]} />
        <meshBasicMaterial
          color={borde}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh renderOrder={ORDEN_BASE + orden}>
        <shapeGeometry args={[formaCamiseta(GRUESO)]} />
        <meshBasicMaterial
          color={contorno}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh renderOrder={ORDEN_BASE + orden + 0.4}>
        <shapeGeometry args={[formaCamiseta(0)]} />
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
    </group>
  );
};

/** Zapatilla blanca con suela: siempre con la puntera hacia delante (+x). */
const Zapatilla: React.FC<{
  p: Punto2;
  pal: Paleta;
  opacity: number;
  orden: number;
}> = ({ p, pal, opacity, orden }) => (
  <>
    <Barra
      a={{ x: p.x - 0.058, y: p.y + 0.012 }}
      b={{ x: p.x + 0.098, y: p.y + 0.012 }}
      r={0.062}
      color={pal.zapato}
      contorno={pal.contorno}
      borde={pal.borde}
      opacity={opacity}
      orden={orden}
    />
    <Barra
      a={{ x: p.x - 0.062, y: p.y - 0.048 }}
      b={{ x: p.x + 0.102, y: p.y - 0.048 }}
      r={0.026}
      color={pal.suela}
      contorno={pal.contorno}
      borde={pal.borde}
      opacity={opacity}
      orden={orden + 1}
      rim={false}
    />
  </>
);

/**
 * Pernera del vaquero corto: tubo que se ensancha hacia un bajo casi recto
 * (no una cápsula redondeada, que parecía un calzoncillo). `a` es la cadera y
 * `b` el bajo; la dirección a→b marca la inclinación del muslo.
 */
const Pernera: React.FC<{
  a: Punto2;
  b: Punto2;
  pal: Paleta;
  opacity: number;
  orden: number;
}> = ({ a, b, pal, opacity, orden }) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const L = Math.hypot(dx, dy);
  if (L < 0.001) return null;
  const ang = Math.atan2(-dx, dy);
  const forma = (e: number) => {
    const wt = 0.098 + e;
    const wb = 0.114 + e;
    const ab = 0.024 + e;
    const s = new THREE.Shape();
    s.moveTo(wt, 0);
    s.quadraticCurveTo(wb + 0.004, L * 0.55, wb, L);
    s.quadraticCurveTo(wb * 0.55, L + ab, 0, L + ab);
    s.quadraticCurveTo(-wb * 0.55, L + ab, -wb, L);
    s.quadraticCurveTo(-wb - 0.004, L * 0.55, -wt, 0);
    s.lineTo(wt, 0);
    return s;
  };
  const capas: Array<{ e: number; color: string; orden: number }> = [
    { e: GRUESO + RIM, color: pal.borde, orden: ORDEN_BASE - 100 + orden },
    { e: GRUESO, color: pal.contorno, orden: ORDEN_BASE + orden },
    { e: 0, color: pal.denim, orden: ORDEN_BASE + orden + 0.4 },
  ];
  return (
    <group position={[a.x, a.y, 0]} rotation={[0, 0, ang]}>
      {capas.map((capa) => (
        <mesh key={capa.orden} renderOrder={capa.orden}>
          <shapeGeometry args={[forma(capa.e)]} />
          <meshBasicMaterial
            color={capa.color}
            transparent
            opacity={opacity}
            side={THREE.DoubleSide}
            depthTest={false}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
};

// ------------------------------ personaje ----------------------------------

/**
 * Personaje 2D: cabeza redonda con cara y pelo, camiseta negra, vaqueros
 * cortos azules, brazos y piernas finos y zapatillas blancas. Sin cuello
 * cilíndrico ni piezas flotantes; todo son formas planas solapadas.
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

  const R = aRGB(relleno);
  const ratio: RGB = [
    clamp(R[0] / REF_NEUTRO[0], 0.5, 1.04),
    clamp(R[1] / REF_NEUTRO[1], 0.5, 1.04),
    clamp(R[2] / REF_NEUTRO[2], 0.5, 1.04),
  ];
  const calido = clamp((emissiveIntensity - 0.22) / 0.36, 0, 1);
  const pal = paletaDe(ratio, calido);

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

  // Inclinación de la cara dentro del plano: la «arriba» de la cabeza en 3D
  // proyectada al dibujo (así la cara acompaña cuando el torso se inclina).
  const arribaCabeza = plano(vec(0, 1, 0).applyQuaternion(qHead).applyQuaternion(qTorso));
  const inclinacion = Math.atan2(-arribaCabeza.x, arribaCabeza.y);

  const hombroL = plano(hombroL3);
  const hombroR = plano(hombroR3);
  const codoL = plano(codoL3);
  const codoR = plano(codoR3);
  const manoL = antebrazo2D(hombroL, codoL, pose.armL.e, -1);
  const manoR = antebrazo2D(hombroR, codoR, pose.armR.e, 1);
  const mangaL = tramo(hombroL, codoL, 0.32);
  const mangaR = tramo(hombroR, codoR, 0.32);

  const caderaL = plano(caderaL3);
  const caderaR = plano(caderaR3);
  const rodillaL = plano(rodillaL3);
  const rodillaR = plano(rodillaR3);
  const tobilloL = plano(tobilloL3);
  const tobilloR = plano(tobilloR3);
  const perneraL = tramo(caderaL, rodillaL, 0.5);
  const perneraR = tramo(caderaR, rodillaR, 0.5);
  // Refuerzo de entrepierna: une las dos perneras por dentro para que no se
  // cuele el halo claro entre las piernas del vaquero (y se lea como short).
  const entrepiernaA = { x: (caderaL.x + caderaR.x) / 2, y: caderaL.y + 0.03 };
  const entrepiernaB = {
    x: (perneraL.x + perneraR.x) / 2,
    y: Math.min(perneraL.y, perneraR.y) + 0.032,
  };
  const cinturaA = { x: caderaL.x, y: caderaL.y + 0.02 };
  const cinturaB = { x: caderaR.x, y: caderaR.y + 0.02 };

  return (
    // Billboards: el dibujo siempre mira a cámara. Girarlo en Y lo escorzaba
    // (la cabeza pasaba de círculo a óvalo), así que solo se aplica la
    // inclinación en el plano (Z).
    <group position={position} rotation={[0, 0, rotation[2]]} scale={scale}>
      {/* Pierna izquierda (detrás): piel, zapatilla y pernera vaquera */}
      <Barra a={caderaL} b={rodillaL} r={0.07} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={8} />
      <Barra a={rodillaL} b={tobilloL} r={0.063} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={9} />
      <Zapatilla p={tobilloL} pal={pal} opacity={opacity} orden={10} />
      <Pernera a={caderaL} b={perneraL} pal={pal} opacity={opacity} orden={12} />

      {/* Pierna derecha (delante) */}
      <Barra a={caderaR} b={rodillaR} r={0.07} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={16} />
      <Barra a={rodillaR} b={tobilloR} r={0.063} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={17} />
      <Zapatilla p={tobilloR} pal={pal} opacity={opacity} orden={18} />
      <Pernera a={caderaR} b={perneraR} pal={pal} opacity={opacity} orden={20} />

      {/* Entrepierna, cadera vaquera y camiseta negra (el bajo queda sobre la cadera) */}
      <Barra a={entrepiernaA} b={entrepiernaB} r={0.05} color={pal.denim} contorno={pal.denim} borde={pal.borde} opacity={opacity} orden={21} rim={false} />
      <Barra a={cinturaA} b={cinturaB} r={0.092} color={pal.denim} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={22} />
      <Camiseta pelvis={pelvis} pecho={pecho} color={pal.camiseta} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={26} />

      {/* Brazo izquierdo con manga corta */}
      <Barra a={hombroL} b={codoL} r={0.068} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={32} />
      <Barra a={codoL} b={manoL} r={0.062} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={33} />
      <Circulo p={manoL} r={0.082} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={35} />
      <Barra a={hombroL} b={mangaL} r={0.084} color={pal.camiseta} contorno={pal.camiseta} borde={pal.borde} opacity={opacity} orden={37} />

      {/* Brazo derecho con manga corta */}
      <Barra a={hombroR} b={codoR} r={0.068} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={42} />
      <Barra a={codoR} b={manoR} r={0.062} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={43} />
      <Circulo p={manoR} r={0.082} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={45} />
      <Barra a={hombroR} b={mangaR} r={0.084} color={pal.camiseta} contorno={pal.camiseta} borde={pal.borde} opacity={opacity} orden={47} />

      {/* Cabeza: orejas, cara, pelo y expresión */}
      <group position={[cabeza.x, cabeza.y, 0]} rotation={[0, 0, inclinacion]}>
        <Circulo p={{ x: -0.258, y: -0.035 }} r={0.062} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={60} />
        <Circulo p={{ x: 0.258, y: -0.035 }} r={0.062} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={61} />
        <Circulo p={{ x: 0, y: 0 }} r={0.275} color={pal.piel} contorno={pal.contorno} borde={pal.borde} opacity={opacity} orden={64} />

        {/* Pelo */}
        <mesh renderOrder={ORDEN_BASE + 66}>
          <shapeGeometry args={[formaPelo()]} />
          <meshBasicMaterial
            color={pal.pelo}
            transparent
            opacity={opacity}
            side={THREE.DoubleSide}
            depthTest={false}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Mejillas, cejas, ojos, nariz y sonrisa */}
        <Mancha cx={-0.168} cy={-0.082} rx={0.04} ry={0.026} color={pal.rubor} opacity={opacity * 0.42} orden={68} />
        <Mancha cx={0.168} cy={-0.082} rx={0.04} ry={0.026} color={pal.rubor} opacity={opacity * 0.42} orden={68.2} />
        <Ceja lado={-1} color={pal.pelo} opacity={opacity} orden={70} />
        <Ceja lado={1} color={pal.pelo} opacity={opacity} orden={70.4} />
        <Mancha cx={-0.098} cy={-0.012} rx={0.034} ry={0.05} color={pal.ojo} opacity={opacity} orden={72} />
        <Mancha cx={0.098} cy={-0.012} rx={0.034} ry={0.05} color={pal.ojo} opacity={opacity} orden={72.4} />
        <Mancha cx={-0.086} cy={0.008} rx={0.012} ry={0.014} color={pal.brilloOjo} opacity={opacity} orden={73} />
        <Mancha cx={0.11} cy={0.008} rx={0.012} ry={0.014} color={pal.brilloOjo} opacity={opacity} orden={73.4} />
        <Mancha cx={0} cy={-0.062} rx={0.026} ry={0.02} color={pal.pielSombra} opacity={opacity} orden={74} />
        <mesh position={[0, -0.105, 0]} renderOrder={ORDEN_BASE + 76}>
          <ringGeometry args={[0.06, 0.082, 28, 1, Math.PI * 1.11, Math.PI * 0.78]} />
          <meshBasicMaterial
            color={pal.contorno}
            transparent
            opacity={opacity}
            side={THREE.DoubleSide}
            depthTest={false}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
};

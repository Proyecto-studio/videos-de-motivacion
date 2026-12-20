import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { clamp, ease, lerp, rng } from "../theme";

export type V3 = [number, number, number];

// ---------------------------------------------------------------------------
// Texturas radiales (canvas) para suelos, sombras, halos y partículas
// ---------------------------------------------------------------------------
const texCache = new Map<string, THREE.CanvasTexture>();

export const radialTexture = (key: string, stops: Array<[number, string]>, size = 256): THREE.CanvasTexture => {
  const cached = texCache.get(key);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  texCache.set(key, tex);
  return tex;
};

const TEX_SUELO = () =>
  radialTexture("suelo", [
    [0, "rgba(58,61,78,0.98)"],
    [0.28, "rgba(34,36,49,0.90)"],
    [0.58, "rgba(15,16,23,0.55)"],
    [0.82, "rgba(8,9,13,0.16)"],
    [1, "rgba(0,0,0,0)"],
  ]);

const TEX_SOMBRA = () =>
  radialTexture("sombra", [
    [0, "rgba(0,0,0,0.78)"],
    [0.5, "rgba(0,0,0,0.48)"],
    [1, "rgba(0,0,0,0)"],
  ]);

const TEX_PUNTO = () =>
  radialTexture("punto", [
    [0, "rgba(255,255,255,1)"],
    [0.32, "rgba(255,255,255,0.9)"],
    [0.7, "rgba(255,255,255,0.28)"],
    [1, "rgba(255,255,255,0)"],
  ]);

const TEX_BLANCO = () => radialTexture("blanco", [[0, "rgba(255,255,255,1)"], [1, "rgba(255,255,255,0)"]]);

// ---------------------------------------------------------------------------
// Suelo, sombra y halos
// ---------------------------------------------------------------------------
export const Suelo: React.FC<{ y?: number; escala?: number; opacity?: number }> = ({
  y = -0.012,
  escala = 1,
  opacity = 1,
}) => {
  const tex = TEX_SUELO();
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, -0.3]} scale={[escala, escala, 1]}>
      <circleGeometry args={[10, 64]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};

export const Sombra: React.FC<{ position?: V3; escala?: [number, number]; opacity?: number }> = ({
  position = [0, 0, 0],
  escala = [1.15, 0.9],
  opacity = 0.7,
}) => {
  const tex = TEX_SOMBRA();
  return (
    <mesh position={[position[0], position[1] > 0.01 ? position[1] : 0.004, position[2] + 0.05]} rotation={[-Math.PI / 2, 0, 0]} scale={[escala[0] * 1.6, escala[1] * 1.2, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};

/** Mancha de luz de color sobre el suelo (additive). */
export const HaloSuelo: React.FC<{
  position?: V3;
  rgb?: string;
  escala?: [number, number];
  opacity?: number;
  keyId?: string;
}> = ({ position = [0, 0, 0], rgb = "255,194,74", escala = [2.2, 1.7], opacity = 0.55, keyId }) => {
  const key = keyId ?? rgb;
  const tex = radialTexture(`halo:${key}:${rgb}`, [
    [0, `rgba(${rgb},0.95)`],
    [0.35, `rgba(${rgb},0.48)`],
    [0.7, `rgba(${rgb},0.12)`],
    [1, `rgba(${rgb},0)`],
  ]);
  return (
    <mesh position={[position[0], 0.008, position[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[escala[0], escala[1], 1]}>
      <planeGeometry args={[2, 2]} />
      <meshBasicMaterial
        map={tex}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

/** Resplandor vertical (detrás de una puerta o figura). */
export const HaloVertical: React.FC<{
  position?: V3;
  rgb?: string;
  size?: [number, number];
  opacity?: number;
}> = ({ position = [0, 1.6, -1.2], rgb = "255,194,74", size = [4, 4.5], opacity = 0.5 }) => {
  const tex = radialTexture(`halov:${rgb}`, [
    [0, `rgba(${rgb},0.9)`],
    [0.4, `rgba(${rgb},0.38)`],
    [0.75, `rgba(${rgb},0.08)`],
    [1, `rgba(${rgb},0)`],
  ]);
  return (
    <mesh position={position} scale={[size[0], size[1], 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={tex}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

// ---------------------------------------------------------------------------
// Partículas
// ---------------------------------------------------------------------------
export const Particulas: React.FC<{
  t: number;
  n?: number;
  seed?: number;
  color?: string;
  size?: number;
  center?: V3;
  area?: V3;
  speed?: number;
  drift?: number;
  opacity?: number;
  dir?: 1 | -1;
}> = ({
  t,
  n = 80,
  seed = 7,
  color = "#ffd27a",
  size = 0.055,
  center = [0, 2.8, 0],
  area = [6.2, 5.2, 4.2],
  speed = 0.22,
  drift = 0.16,
  opacity = 0.75,
  dir = 1,
}) => {
  const semilla = useMemo(() => {
    const r = rng(seed);
    const base = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      base[i * 4] = r();
      base[i * 4 + 1] = r();
      base[i * 4 + 2] = r();
      base[i * 4 + 3] = 0.45 + r() * 0.85;
    }
    return base;
  }, [n, seed]);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    return g;
  }, [n]);

  useLayoutEffect(() => {
    const attr = geom.getAttribute("position") as THREE.BufferAttribute;
    const [cx, cy, cz] = center;
    const [ax, ay, az] = area;
    for (let i = 0; i < n; i++) {
      const rx = semilla[i * 4];
      const ry = semilla[i * 4 + 1];
      const rz = semilla[i * 4 + 2];
      const vel = semilla[i * 4 + 3];
      const yy = (((ry * ay + dir * speed * vel * t) % ay) + ay) % ay;
      const x = cx + (rx - 0.5) * ax + Math.sin(t * 0.34 + i * 1.7) * drift;
      const y = cy - ay / 2 + yy + Math.cos(t * 0.22 + i * 0.6) * drift * 0.4;
      const z = cz + (rz - 0.5) * az + Math.cos(t * 0.27 + i * 1.3) * drift;
      attr.setXYZ(i, x, y, z);
    }
    attr.needsUpdate = true;
  }, [geom, semilla, t, center, area, speed, dir, drift, n]);

  const tex = TEX_PUNTO();
  return (
    <points geometry={geom} frustumCulled={false}>
      <pointsMaterial
        map={tex}
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

/** Explosión de chispas doradas desde un punto. */
export const Burst: React.FC<{
  tSince: number;
  origin?: V3;
  n?: number;
  seed?: number;
  color?: string;
  size?: number;
  power?: number;
  gravity?: number;
  life?: number;
}> = ({ tSince, origin = [0, 3.2, 0.3], n = 90, seed = 11, color = "#ffd27a", size = 0.075, power = 1, gravity = 2.2, life = 1.7 }) => {
  const semilla = useMemo(() => {
    const r = rng(seed);
    const base = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const ang = r() * Math.PI * 2;
      const up = r() * 0.9 + 0.1;
      const sp = 1.1 + r() * 2.8;
      base[i * 4] = Math.cos(ang) * sp;
      base[i * 4 + 1] = up * sp * 1.35;
      base[i * 4 + 2] = Math.sin(ang) * sp * 0.55;
      base[i * 4 + 3] = 0.55 + r() * 0.75;
    }
    return base;
  }, [n, seed]);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    return g;
  }, [n]);

  useLayoutEffect(() => {
    const attr = geom.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < n; i++) {
      const vel = semilla[i * 4 + 3];
      const x = origin[0] + semilla[i * 4] * power * tSince * vel;
      const y = origin[1] + semilla[i * 4 + 1] * power * tSince * vel - 0.5 * gravity * tSince * tSince;
      const z = origin[2] + semilla[i * 4 + 2] * power * tSince * vel;
      attr.setXYZ(i, x, y, z);
    }
    attr.needsUpdate = true;
  }, [geom, semilla, tSince, origin, power, gravity, n]);

  if (tSince < 0 || tSince > life) return null;
  const fade = clamp(1 - tSince / life, 0, 1);
  return (
    <points geometry={geom} frustumCulled={false}>
      <pointsMaterial
        map={TEX_PUNTO()}
        color={color}
        size={size * (0.7 + fade * 0.5)}
        sizeAttenuation
        transparent
        opacity={Math.pow(fade, 1.15)}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// ---------------------------------------------------------------------------
// Bloques / escalones / anillos
// ---------------------------------------------------------------------------
export const Bloque: React.FC<{
  position: V3;
  size: V3;
  color?: string;
  top?: string;
  emissiveTop?: number;
  rotation?: V3;
  opacity?: number;
  metalness?: number;
}> = ({ position, size, color = "#171a24", top, emissiveTop = 1.2, rotation = [0, 0, 0], opacity = 1, metalness = 0.5 }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.36}
        metalness={metalness}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
    {top && (
      <mesh position={[0, size[1] / 2 + 0.01, 0]}>
        <boxGeometry args={[size[0] * 1.012, 0.028, size[2] * 1.012]} />
        <meshStandardMaterial
          color={top}
          emissive={top}
          emissiveIntensity={emissiveTop}
          roughness={0.28}
          metalness={0.35}
        />
      </mesh>
    )}
  </group>
);

export const Anillo: React.FC<{
  position?: V3;
  rotation?: V3;
  radius: number;
  tube: number;
  color?: string;
  opacity?: number;
  emissive?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotation = [Math.PI / 2, 0, 0], radius, tube, color = "#ffc24a", opacity = 1, emissive = 2.2, scale = 1 }) => (
  <mesh position={position} rotation={rotation} scale={[scale, scale, scale]}>
    <torusGeometry args={[radius, tube, 10, 72]} />
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={emissive}
      transparent={opacity < 1}
      opacity={opacity}
      depthWrite={opacity >= 0.99}
      roughness={0.3}
      metalness={0.3}
    />
  </mesh>
);

/** Onda expansiva dorada en el suelo. */
export const OndaSuelo: React.FC<{ tSince: number; position?: V3; duration?: number; color?: string; maxRadius?: number }> = ({
  tSince,
  position = [0, 0.03, 0],
  duration = 1.2,
  color = "#ffc24a",
  maxRadius = 4.2,
}) => {
  if (tSince < 0 || tSince > duration) return null;
  const x = clamp(tSince / duration, 0, 1);
  const r = lerp(0.35, maxRadius, ease.outCubic(x));
  const op = (1 - x) * 0.85;
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[Math.max(0.05, r - 0.09), r, 72]} />
      <meshBasicMaterial color={color} transparent opacity={op} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
};

// ---------------------------------------------------------------------------
// Props 3D: puerta, pesa, reloj, libro, teléfono
// ---------------------------------------------------------------------------
export const Puerta: React.FC<{ position?: V3; brightness?: number; scale?: number; rotationY?: number }> = ({
  position = [0, 0, 0],
  brightness = 0.5,
  scale = 1,
  rotationY = 0,
}) => {
  const tex = radialTexture("puerta", [
    [0, "rgba(255,246,220,1)"],
    [0.35, "rgba(255,206,110,0.85)"],
    [0.75, "rgba(255,170,54,0.36)"],
    [1, "rgba(255,150,30,0)"],
  ]);
  const b = clamp(brightness, 0, 1);
  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.7, 1.32, 0]}>
          <boxGeometry args={[0.16, 2.64, 0.22]} />
          <meshStandardMaterial
            color="#ffc24a"
            emissive="#ffb13a"
            emissiveIntensity={0.6 + 1.5 * b}
            roughness={0.28}
            metalness={0.65}
          />
        </mesh>
      ))}
      <mesh position={[0, 2.7, 0]}>
        <boxGeometry args={[1.56, 0.18, 0.24]} />
        <meshStandardMaterial
          color="#ffc24a"
          emissive="#ffb13a"
          emissiveIntensity={0.6 + 1.5 * b}
          roughness={0.28}
          metalness={0.65}
        />
      </mesh>
      {/* hoja de luz */}
      <mesh position={[0, 1.32, -0.02]}>
        <planeGeometry args={[1.26, 2.52]} />
        <meshBasicMaterial
          map={tex}
          color="#ffd98a"
          transparent
          opacity={0.28 + 0.68 * b}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* umbral */}
      <mesh position={[0, 0.05, 0.16]}>
        <boxGeometry args={[1.62, 0.1, 0.5]} />
        <meshStandardMaterial
          color="#2a2115"
          emissive="#ffb13a"
          emissiveIntensity={0.2 + 0.8 * b}
          roughness={0.35}
          metalness={0.5}
        />
      </mesh>
      <pointLight position={[0, 1.4, 0.7]} color="#ffc24a" intensity={1.5 + 6 * b} distance={6} decay={2} />
    </group>
  );
};

export const Pesa: React.FC<{ position?: V3; rotation?: V3; tachada?: number; scale?: number }> = ({
  position = [-1.1, 0.37, 0.6],
  rotation = [0, 0.35, 0],
  tachada = 1,
  scale = 1,
}) => {
  const xPop = clamp(tachada, 0, 1);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.085, 0.085, 1.35, 12]} />
        <meshStandardMaterial color="#5a6070" roughness={0.3} metalness={0.85} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.37, 0.37, 0.24, 18]} />
            <meshStandardMaterial color="#3d4250" roughness={0.34} metalness={0.8} />
          </mesh>
          <mesh position={[s * 0.98, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 0.16, 16]} />
            <meshStandardMaterial color="#525a6b" roughness={0.32} metalness={0.82} />
          </mesh>
        </group>
      ))}
      {/* X roja */}
      {xPop > 0.01 && (
        <group position={[0, 0, 0.5]} scale={ease.outBack(xPop)}>
          {[-1, 1].map((s) => (
            <mesh key={s} rotation={[0, 0, s * Math.PI * 0.25]}>
              <boxGeometry args={[1.75, 0.12, 0.06]} />
              <meshStandardMaterial color="#ff5c52" emissive="#ff3b30" emissiveIntensity={2.2} roughness={0.35} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

export const Reloj3D: React.FC<{ position?: V3; rotation?: V3; time: number; color?: string; scale?: number }> = ({
  position = [-0.95, 2.0, 0.2],
  rotation = [0, 0.2, 0],
  time,
  color = "#ffc24a",
  scale = 1,
}) => {
  const minA = -time * 2.35 - 0.4;
  const hourA = -time * 0.28 - 0.9;
  const ticks = Array.from({ length: 12 }, (_, i) => i);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <torusGeometry args={[0.92, 0.075, 12, 64]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.7} roughness={0.3} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <circleGeometry args={[0.86, 48]} />
        <meshStandardMaterial color="#0f121a" roughness={0.55} metalness={0.3} />
      </mesh>
      {ticks.map((i) => {
        const a = (i / 12) * Math.PI * 2;
        const big = i % 3 === 0;
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * 0.71, Math.cos(a) * 0.71, 0.03]}
            rotation={[0, 0, -a]}
          >
            <boxGeometry args={[0.036, big ? 0.17 : 0.085, 0.035]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} />
          </mesh>
        );
      })}
      {/* aguja de minutos */}
      <group rotation={[0, 0, minA]}>
        <mesh position={[0, 0.25, 0.055]}>
          <boxGeometry args={[0.052, 0.5, 0.035]} />
          <meshStandardMaterial color="#fff3d6" emissive="#ffe2a0" emissiveIntensity={0.9} roughness={0.35} />
        </mesh>
      </group>
      {/* aguja de horas */}
      <group rotation={[0, 0, hourA]}>
        <mesh position={[0, 0.16, 0.075]}>
          <boxGeometry args={[0.075, 0.34, 0.04]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} roughness={0.35} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.09]}>
        <sphereGeometry args={[0.085, 16, 12]} />
        <meshStandardMaterial color="#fff3d6" emissive="#ffd98a" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
};

export const Libro3D: React.FC<{ position?: V3; rotation?: V3; time: number; scale?: number }> = ({
  position = [-0.95, 2.0, 0.2],
  rotation = [0, 0.15, 0],
  time,
  scale = 1,
}) => {
  const sway = Math.sin(time * 1.6) * 0.09;
  const paginas = [0.24, 0.145, 0.05, -0.045, -0.14, -0.235];
  return (
    <group position={position} rotation={[rotation[0] - 0.22, rotation[1] + sway, rotation[2] + 0.03]} scale={scale}>
      {[-1, 1].map((s) => {
        const ang = s * 0.2;
        return (
          <group key={s} rotation={[0, ang, 0]}>
            {/* tapa */}
            <mesh position={[s * 0.3, 0, -0.055]}>
              <boxGeometry args={[0.6, 0.9, 0.045]} />
              <meshStandardMaterial color="#1c2740" roughness={0.45} metalness={0.35} />
            </mesh>
            {/* bloque de páginas */}
            <mesh position={[s * 0.29, 0, 0]}>
              <boxGeometry args={[0.56, 0.84, 0.085]} />
              <meshStandardMaterial color="#f2ead9" emissive="#fff1d4" emissiveIntensity={0.13} roughness={0.85} />
            </mesh>
            {paginas.map((y, i) => (
              <mesh key={i} position={[s * 0.3, y, 0.046]}>
                <boxGeometry args={[i === 5 ? 0.28 : 0.4 - (i % 2) * 0.05, 0.022, 0.008]} />
                <meshStandardMaterial color="#a88a58" emissive="#c9964a" emissiveIntensity={0.25} roughness={0.7} />
              </mesh>
            ))}
            {/* marcador dorado */}
            {s === 1 && (
              <mesh position={[0.42, -0.36, 0.056]}>
                <boxGeometry args={[0.06, 0.3, 0.01]} />
                <meshStandardMaterial color="#ffc24a" emissive="#ffb13a" emissiveIntensity={1.0} roughness={0.5} />
              </mesh>
            )}
          </group>
        );
      })}
      {/* lomo */}
      <mesh position={[0, 0, -0.005]}>
        <boxGeometry args={[0.075, 0.9, 0.14]} />
        <meshStandardMaterial color="#b98a3c" roughness={0.35} metalness={0.55} emissive="#ffb13a" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
};

export const Telefono3D: React.FC<{ position?: V3; rotation?: V3; time: number; scale?: number }> = ({
  position = [-0.95, 2.0, 0.2],
  rotation = [0, 0.22, 0],
  time,
  scale = 1,
}) => {
  const vib = Math.sin(time * 42) * 0.026;
  const tex = radialTexture("pantalla", [
    [0, "rgba(160,255,235,0.98)"],
    [0.35, "rgba(110,231,208,0.72)"],
    [0.72, "rgba(40,140,150,0.28)"],
    [1, "rgba(10,20,30,0)"],
  ]);
  return (
    <group position={position} rotation={[rotation[0], rotation[1], rotation[2] + vib]} scale={scale}>
      <mesh>
        <boxGeometry args={[0.74, 1.42, 0.095]} />
        <meshStandardMaterial color="#10131c" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.051]}>
        <boxGeometry args={[0.64, 1.28, 0.012]} />
        <meshStandardMaterial color="#0a2228" emissive="#13434c" emissiveIntensity={0.75} roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.05, 0.058]}>
        <planeGeometry args={[0.6, 1.05]} />
        <meshBasicMaterial map={tex} color="#6ee7d0" transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, 0.63, 0.062]}>
        <boxGeometry args={[0.2, 0.028, 0.012]} />
        <meshStandardMaterial color="#6ee7d0" emissive="#6ee7d0" emissiveIntensity={1.2} />
      </mesh>
      {/* icono de llamada: círculo + auricular estilizado */}
      <mesh position={[0, 0.1, 0.07]}>
        <ringGeometry args={[0.2, 0.245, 40]} />
        <meshStandardMaterial color="#d9fff7" emissive="#9ef7e7" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[-0.035, 0.12, 0.072]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.065, 0.19, 0.016]} />
        <meshStandardMaterial color="#d9fff7" emissive="#9ef7e7" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[0.075, 0.08, 0.072]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.065, 0.075, 0.016]} />
        <meshStandardMaterial color="#d9fff7" emissive="#9ef7e7" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[0.05, -0.02, 0.072]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.065, 0.15, 0.016]} />
        <meshStandardMaterial color="#d9fff7" emissive="#9ef7e7" emissiveIntensity={1.8} />
      </mesh>
      {/* ondas de llamada */}
      {[0, 1, 2].map((k) => {
        const phase = (time * 1.15 + k * 0.34) % 1;
        const rad = 0.58 + phase * 0.55;
        return (
          <mesh key={k} position={[0, 0, 0.03]}>
            <torusGeometry args={[rad, 0.022, 8, 56]} />
            <meshBasicMaterial
              color="#6ee7d0"
              transparent
              opacity={(1 - phase) * 0.62}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        );
      })}
      <pointLight position={[0, 0.1, 0.8]} color="#6ee7d0" intensity={2.6} distance={4.5} decay={2} />
    </group>
  );
};

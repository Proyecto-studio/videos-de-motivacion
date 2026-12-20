import React, { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Shot } from "../timeline";
import { POSE_STAND, poseIdle, type Pose } from "./Stickman";
import type { V3 } from "./Props";

export type Ctx = {
  shot: Shot;
  t: number;
  tAbs: number;
  dur: number;
  p: number;
  v0: number;
  vd: number;
};

export const ctxDeShot = (shot: Shot, frame: number, fps: number): Ctx => {
  const t = frame / fps;
  const dur = Math.max(0.001, shot.durFrame / fps);
  const p = Math.min(1, Math.max(0, t / Math.max(0.001, dur - 1 / fps)));
  const v0 = shot.voz ? shot.voz.start - shot.start : 0.3;
  const vd = shot.voz ? shot.voz.dur : Math.max(0.2, dur - 0.6);
  return { shot, t, tAbs: shot.start + t, dur, p, v0, vd };
};

/** Fija la cámara en cada frame (pos + lookAt + fov). */
export const Camara: React.FC<{ pos: V3; target: V3; fov?: number }> = ({ pos, target, fov = 34 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateMatrixWorld();
  }, [camera, pos[0], pos[1], pos[2], target[0], target[1], target[2], fov]);
  return null;
};

export type Tone = "warm" | "cool" | "red" | "climax";

/** Iluminación base de la escena. k escala la luz principal; red/goldSpot añaden matices. */
export const Luces: React.FC<{ tone?: Tone; k?: number; red?: number; goldSpot?: number; keyPos?: V3 }> = ({
  tone = "warm",
  k = 1,
  red = 0,
  goldSpot = 3.0,
  keyPos = [3.2, 5.4, 6.4],
}) => {
  const keyCol = tone === "cool" ? "#cfdcf7" : tone === "red" ? "#ffd9d0" : "#ffeacb";
  const keyInt = (tone === "cool" ? 1.9 : tone === "red" ? 1.45 : tone === "climax" ? 3.1 : 2.7) * k;
  const rimCol = tone === "climax" ? "#ffc24a" : tone === "cool" ? "#9ab6ff" : "#86a4ff";
  const rimInt = (tone === "climax" ? 2.8 : 2.2) * k;
  return (
    <>
      <ambientLight intensity={0.34} color="#b8c3e8" />
      <hemisphereLight args={["#6f7ea8", "#24170e", 0.5]} />
      <directionalLight position={keyPos} intensity={keyInt} color={keyCol} />
      <directionalLight position={[-4.4, 3.4, -3.2]} intensity={rimInt} color={rimCol} />
      <directionalLight position={[-3.4, 1.4, 4.2]} intensity={0.55 * k} color="#ffb45e" />
      <pointLight position={[0, 1.3, 2.9]} intensity={goldSpot} color="#ffbe5c" distance={7} decay={2} />
      {red > 0.01 && <pointLight position={[0, 1.0, 3.4]} intensity={7.5 * red} color="#ff4d3f" distance={8} decay={2} />}
      {red > 0.01 && <pointLight position={[0, 2.6, -1.5]} intensity={4.0 * red} color="#ff3b30" distance={7} decay={2} />}
    </>
  );
};

/** Cámara por defecto según plano (con push-in suave). */
export const camaraDe = (c: Ctx): { pos: V3; target: V3; fov: number } => {
  const { shot, t, p, dur } = c;
  const tipo = shot.tipo;
  const p2 = Math.min(1, Math.max(0, t / Math.max(0.001, dur)));
  const ei = (x: number) => {
    const v = Math.min(1, Math.max(0, x));
    return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
  };
  switch (tipo) {
    case "gancho":
      return { pos: [0, 2.35 + 0.04 * Math.sin(t), 9.8 - 0.35 * ei(p2)], target: [0, 1.32, 0], fov: 34 };
    case "espera":
      return { pos: [0, 2.45, 10.7 - 0.3 * ei(p2)], target: [0, 1.72, 0], fov: 34 };
    case "tiempo":
      return { pos: [0, 2.5, 10.8 - 0.3 * ei(p2)], target: [0, 1.7, 0], fov: 34 };
    case "comparativa":
      return { pos: [0, 3.2, 14.3 - 0.35 * ei(p2)], target: [0, 2.0, 0], fov: 34 };
    case "disciplina":
      return { pos: [0, 2.5, 10.9 - 0.45 * ei(p2)], target: [0, 1.7, 0], fov: 34 };
    case "ganas":
      return { pos: [0, 2.6, 11.7 - 0.35 * ei(p2)], target: [0, 1.82, 0], fov: 34 };
    case "listo":
      return { pos: [0, 2.75, 11.4 - 0.25 * ei(p2)], target: [0, 1.95, 0], fov: 34 };
    case "empezar":
      return { pos: [0, 2.65, 10.95 - 0.25 * ei(p2)], target: [0, 1.95, 0], fov: 34 };
    case "paso":
      return { pos: [0, 2.45, 10.9 - 0.25 * ei(p2)], target: [0, 1.62, 0], fov: 34 };
    case "escalera":
      return { pos: [0, 3.1, 13.2 - 0.3 * ei(p2)], target: [0, 1.98, 0], fov: 34 };
    case "caida":
      return { pos: [0, 2.0, 8.7 - 0.2 * ei(p2)], target: [0, 1.3, 0], fov: 34 };
    case "futuro":
      return { pos: [0, 3.2, 14.4 - 0.35 * ei(p2)], target: [0, 2.05, 0], fov: 34 };
    case "levanta":
      return { pos: [0, 2.45, 10.85 - 0.45 * ei(p2)], target: [0, 1.62 + 0.08 * ei(p2), 0], fov: 34 };
    case "poder1":
      return { pos: [0, 2.3, 9.9 - 0.45 * ei(p2)], target: [0, 1.5, 0], fov: 34 };
    case "poder2":
      return { pos: [0, 2.9, 11.3 - 0.55 * ei(Math.min(1, p2 / 0.9))], target: [0, 2.05, 0], fov: 34 };
    case "final":
      return { pos: [0, 2.4, 16.6 - 0.5 * ei(Math.min(1, p2 / 0.55))], target: [0, 1.25, 0], fov: 34 };
    default:
      return { pos: [0, 2.5, 10.8], target: [0, 1.7, 0], fov: 34 };
  }
};

/** Pose base con ligeras variaciones para planos de pie. */
export const poseConCalma = (t: number, amplitud = 1): Pose => poseIdle(t, amplitud);

export const POSE_BASE = POSE_STAND;

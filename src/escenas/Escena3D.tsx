import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import type { Shot } from "../timeline";
import { STAGE_H, STAGE_W } from "../theme";
import { Camara, Luces, camaraDe, ctxDeShot, type Tone } from "./base3d";
import { EscenaComparativa, EscenaDisciplina, EscenaEspera, EscenaGancho, EscenaTiempo } from "./EscenasA";
import { EscenaEscalera, EscenaGanas, EscenaPaso, EscenaPuerta } from "./EscenasB";
import { EscenaCaida, EscenaFinal, EscenaFuturo, EscenaLevanta, EscenaPoder } from "./EscenasC";
import { ease, lerp, seg } from "../theme";

/** Rayos de luz radiales (2D, CSS) que giran lentamente. */
const Rayos: React.FC<{ opacity: number; angle: number; topPct?: number }> = ({ opacity, angle, topPct = 44 }) => {
  const mask = "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 22%, rgba(0,0,0,0) 66%)";
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: `${topPct}%`,
        width: 2300,
        height: 2300,
        marginLeft: -1150,
        marginTop: -1150,
        opacity,
        transform: `rotate(${angle}deg)`,
        background:
          "repeating-conic-gradient(from 0deg, rgba(255,200,90,0.28) 0deg 2.4deg, rgba(255,200,90,0) 2.4deg 13deg)",
        WebkitMaskImage: mask,
        maskImage: mask,
        pointerEvents: "none",
      }}
    />
  );
};

type Mood = {
  warm: number;
  red: number;
  rays: number;
  leftCool: number;
  rightWarm: number;
  accentRgb: string;
  accentOp: number;
  tone: Tone;
  k: number;
  goldSpot: number;
  rayTop: number;
  raySpeed: number;
};

const moodDe = (shot: Shot, c: ReturnType<typeof ctxDeShot>): Mood => {
  const { tipo, indice } = shot;
  const { p, t } = c;
  const base: Mood = {
    warm: 0.4,
    red: 0,
    rays: 0,
    leftCool: 0,
    rightWarm: 0,
    accentRgb: "255,194,74",
    accentOp: 0,
    tone: "warm",
    k: 1,
    goldSpot: 3.0,
    rayTop: 43,
    raySpeed: 3.0,
  };
  switch (tipo) {
    case "gancho":
      return { ...base, warm: 0.55, k: 0.95, goldSpot: 3.2 };
    case "espera":
      return { ...base, warm: 0.34, k: 0.92, goldSpot: 2.7 };
    case "tiempo":
      return { ...base, warm: 0.34, k: 0.95, goldSpot: 2.8 };
    case "comparativa":
      return { ...base, warm: 0.08, leftCool: 0.34, rightWarm: 0.62, k: 1.0, goldSpot: 2.6 };
    case "disciplina":
      return { ...base, warm: 0.52, k: 1.0, goldSpot: 3.0 };
    case "ganas":
      return { ...base, warm: 0.48, k: 0.98, goldSpot: 2.9 };
    case "listo":
      return { ...base, warm: 0.36, accentRgb: "255,194,74", accentOp: 0.2, k: 0.95, goldSpot: 2.6 };
    case "empezar":
      return { ...base, warm: 0.78, rays: 0.18, k: 1.04, goldSpot: 3.6, rayTop: 45, raySpeed: 2.4 };
    case "paso": {
      const idx = indice ?? 0;
      if (idx === 0) return { ...base, warm: 0.6, goldSpot: 3.0 };
      if (idx === 1) return { ...base, warm: 0.16, accentRgb: "120,170,255", accentOp: 0.26, goldSpot: 2.0 };
      return { ...base, warm: 0.14, accentRgb: "80,220,200", accentOp: 0.25, goldSpot: 2.0 };
    }
    case "escalera":
      return { ...base, warm: 0.78, rays: 0.15, k: 1.06, goldSpot: 3.4 };
    case "caida":
      return { ...base, warm: 0.04, red: 0.9, tone: "red", k: 0.82, goldSpot: 0.4, rayTop: 52 };
    case "futuro":
      return { ...base, warm: 0.12, leftCool: 0.32, rightWarm: 0.72, red: 0.12, rays: 0.08, k: 0.98, goldSpot: 2.5, rayTop: 46 };
    case "levanta": {
      const avance = ease.inOut(seg(p, 0.16, 0.95));
      const rayos = lerp(0, 0.4, ease.inOut(seg(p, 0.2, 0.98)));
      return {
        ...base,
        warm: lerp(0.24, 0.96, avance),
        rays: rayos,
        tone: p > 0.5 ? "climax" : "warm",
        k: lerp(0.58, 1.12, avance),
        goldSpot: lerp(1.2, 4.2, avance),
        rayTop: 46,
        raySpeed: 1.8,
      };
    }
    case "poder1":
      return { ...base, warm: 0.4, rays: 0.16, k: 0.86, goldSpot: 2.4 };
    case "poder2":
      return { ...base, warm: 1.0, rays: 0.95, tone: "climax", k: 1.12, goldSpot: 4.6, rayTop: 42, raySpeed: 4.6 };
    case "final":
      return { ...base, warm: 0.95, rays: 0.85, tone: "climax", k: 1.08, goldSpot: 4.4, rayTop: 39, raySpeed: 2.2 };
    default:
      return base;
  }
};

/**
 * Escena 3D del plano: fondo CSS (atmósfera + rayos), canvas Three.js con
 * cámara/luces y la escena concreta (stickman + props low-poly).
 */
export const Escena3D: React.FC<{ shot: Shot; frame: number }> = ({ shot, frame }) => {
  const { fps } = useVideoConfig();
  const c = ctxDeShot(shot, frame, fps);
  const cam = camaraDe(c);
  const m = moodDe(shot, c);
  const giroRayos = c.tAbs * m.raySpeed * 14;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#06070b" }}>
      {/* Fondo base */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 86% 58% at 50% 42%, #191c28 0%, #0d0f17 46%, #050609 100%)",
        }}
      />
      {m.rays > 0.005 && <Rayos opacity={m.rays} angle={giroRayos} topPct={m.rayTop} />}

      {/* Brillos de ambiente */}
      {m.warm > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 58% 34% at 50% 42%, rgba(255,176,66,${0.25 * m.warm}) 0%, rgba(255,170,60,0) 70%)`,
          }}
        />
      )}
      {m.leftCool > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 46% 32% at 24% 54%, rgba(90,125,235,${0.42 * m.leftCool}) 0%, rgba(90,125,235,0) 72%)`,
          }}
        />
      )}
      {m.rightWarm > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 46% 36% at 77% 46%, rgba(255,172,62,${0.4 * m.rightWarm}) 0%, rgba(255,172,62,0) 72%)`,
          }}
        />
      )}
      {m.accentOp > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 44% 32% at 32% 48%, rgba(${m.accentRgb},${m.accentOp}) 0%, rgba(${m.accentRgb},0) 72%)`,
          }}
        />
      )}
      {m.red > 0.005 && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(ellipse 70% 48% at 50% 56%, rgba(255,58,44,${0.28 * m.red}) 0%, rgba(255,50,40,0) 68%)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, rgba(40,6,8,${0.34 * m.red}) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 70%, rgba(40,4,6,${0.32 * m.red}) 100%)`,
            }}
          />
        </>
      )}

      {/* Canvas 3D transparente */}
      <div style={{ position: "absolute", inset: 0 }}>
        <ThreeCanvas
          width={STAGE_W}
          height={STAGE_H}
          camera={{ position: cam.pos, fov: cam.fov, near: 0.1, far: 80 }}
          gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        >
          <Camara pos={cam.pos} target={cam.target} fov={cam.fov} />
          <Luces tone={m.tone} k={m.k} red={m.red > 0.12 ? m.red : 0} goldSpot={m.goldSpot} />

          {shot.tipo === "gancho" && <EscenaGancho c={c} />}
          {shot.tipo === "espera" && <EscenaEspera c={c} />}
          {shot.tipo === "tiempo" && <EscenaTiempo c={c} />}
          {shot.tipo === "comparativa" && <EscenaComparativa c={c} />}
          {shot.tipo === "disciplina" && <EscenaDisciplina c={c} />}
          {shot.tipo === "ganas" && <EscenaGanas c={c} />}
          {shot.tipo === "listo" && <EscenaPuerta c={c} empezar={false} />}
          {shot.tipo === "empezar" && <EscenaPuerta c={c} empezar={true} />}
          {shot.tipo === "paso" && <EscenaPaso c={c} />}
          {shot.tipo === "escalera" && <EscenaEscalera c={c} />}
          {shot.tipo === "caida" && <EscenaCaida c={c} />}
          {shot.tipo === "futuro" && <EscenaFuturo c={c} />}
          {shot.tipo === "levanta" && <EscenaLevanta c={c} />}
          {shot.tipo === "poder1" && <EscenaPoder c={c} climax={false} />}
          {shot.tipo === "poder2" && <EscenaPoder c={c} climax={true} />}
          {shot.tipo === "final" && <EscenaFinal c={c} />}
        </ThreeCanvas>
      </div>

      {/* Oscurecido inferior para que los subtítulos siempre se lean */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 560,
          background: "linear-gradient(180deg, rgba(4,5,8,0) 0%, rgba(4,5,8,0.62) 58%, rgba(4,5,8,0.86) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

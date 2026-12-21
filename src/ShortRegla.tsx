import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { timelineRegla, type ShotRegla } from "./timeline-regla";
import { STAGE_H, STAGE_W } from "./theme";
import { Fuentes } from "./Fuentes";
import { EscenaRegla } from "./escenas/regla/EscenasRegla";
import { SubtitulosRegla } from "./escenas/regla/SubtitulosRegla";
import { MarcaCinta } from "./escenas/Marca";
import { CorteFlash, Grano } from "./escenas/PostFx";

/** Plano 2D: escena + grano + destello de corte. */
const Plano: React.FC<{ shot: ShotRegla }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const esFinal = shot.tipo === "final";
  const esClimax = shot.tipo === "patrimonio" || shot.tipo === "cierre" || esFinal;

  return (
    <AbsoluteFill style={{ width: STAGE_W, height: STAGE_H, overflow: "hidden", background: "#05060a" }}>
      <EscenaRegla shot={shot} />
      <Grano frame={shot.startFrame + frame} opacidad={esFinal ? 0.055 : 0.07} />
      <CorteFlash
        frame={frame}
        fuerza={esFinal ? 0.2 : shot.tipo === "factura" ? 0.18 : 0.1}
        color={esClimax ? "#ffe9bf" : "#ffe4b8"}
      />
    </AbsoluteFill>
  );
};

export const ShortRegla: React.FC = () => {
  const { width } = useVideoConfig();
  const frameRaiz = useCurrentFrame();
  const k = width / STAGE_W;
  const t = frameRaiz / timelineRegla.fps;
  const shotActivo = [...timelineRegla.shots].reverse().find((s) => t >= s.start) ?? timelineRegla.shots[0];

  return (
    <AbsoluteFill style={{ background: "#04050a", overflow: "hidden" }}>
      <Fuentes />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${k})`,
          transformOrigin: "0 0",
        }}
      >
        {timelineRegla.shots.map((shot) => (
          <Sequence
            key={shot.id}
            from={shot.startFrame}
            durationInFrames={shot.durFrame}
            name={`${shot.id} · ${shot.tipo}`}
          >
            <Plano shot={shot} />
          </Sequence>
        ))}

        {shotActivo.tipo !== "final" && <MarcaCinta opacidad={0.8} />}

        <SubtitulosRegla />
      </div>

      <Audio src={staticFile("audio/regla.wav")} volume={1} />
    </AbsoluteFill>
  );
};

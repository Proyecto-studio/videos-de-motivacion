import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { shotDeFrame, timeline, type Shot } from "./timeline";
import { STAGE_H, STAGE_W } from "./theme";
import { Fuentes } from "./Fuentes";
import { Escena3D } from "./escenas/Escena3D";
import { Hud } from "./escenas/Hud";
import { MarcaCinta } from "./escenas/Marca";
import { Subtitulos } from "./escenas/Subtitulos";
import { CorteFlash, Grano, Vineta } from "./escenas/PostFx";

/** Un plano: escena 3D + HUD 2D + capas de acabado. */
const Plano: React.FC<{ shot: Shot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const esFinal = shot.tipo === "final";
  const esClimax = shot.tipo === "poder2" || esFinal;

  return (
    <AbsoluteFill style={{ width: STAGE_W, height: STAGE_H, overflow: "hidden", background: "#06070b" }}>
      <Escena3D shot={shot} frame={frame} />
      <Hud shot={shot} />
      <Vineta fuerza={shot.tipo === "caida" ? 1.15 : 1} />
      <Grano frame={shot.startFrame + frame} opacidad={esFinal ? 0.06 : 0.075} />
      <CorteFlash
        frame={frame}
        fuerza={esFinal ? 0.22 : shot.tipo === "poder2" ? 0.18 : 0.11}
        color={esClimax ? "#ffe9bf" : "#ffe4b8"}
      />
    </AbsoluteFill>
  );
};

export const Short: React.FC = () => {
  const { width, height } = useVideoConfig();
  const frameRaiz = useCurrentFrame();
  const k = width / STAGE_W;
  const shotActivo = shotDeFrame(Math.min(frameRaiz, timeline.totalFrames - 1));

  return (
    <AbsoluteFill style={{ background: "#04050a", overflow: "hidden" }}>
      <Fuentes />

      {/* Lienzo lógico 1080×1920 escalado al tamaño real de la composición */}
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
        {timeline.shots.map((shot) => (
          <Sequence
            key={shot.id}
            from={shot.startFrame}
            durationInFrames={shot.durFrame}
            name={`${shot.id} · ${shot.tipo}`}
          >
            <Plano shot={shot} />
          </Sequence>
        ))}

        {/* Marca propia arriba (nunca en el plano final) */}
        {shotActivo.tipo !== "final" && <MarcaCinta opacidad={0.82} />}

        {/* Subtítulos por encima de todos los planos */}
        <Subtitulos />
      </div>

      {/* Pista de audio completa: voz + música + SFX */}
      <Audio src={staticFile("audio/master.wav")} volume={1} />

      {/* Referencia para evitar variables sin usar si cambia la composición */}
      <div style={{ display: "none" }}>{height}</div>
    </AbsoluteFill>
  );
};

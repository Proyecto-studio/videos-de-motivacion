import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { timeline, type Beat } from "../timeline";
import { FUENTE_CUERPO, clamp, interp } from "../theme";

const FINAL_START = timeline.shots.find((s) => s.tipo === "final")?.start ?? Infinity;

type Trozo = { texto: string; enfasis: boolean };

/** Convierte «texto con *énfasis*» en trozos para pintar. */
const parsearEnfasis = (texto: string): Trozo[] => {
  const out: Trozo[] = [];
  const partes = texto.split("*");
  partes.forEach((p, i) => {
    if (p.length === 0) return;
    out.push({ texto: p, enfasis: i % 2 === 1 });
  });
  return out.length ? out : [{ texto, enfasis: false }];
};

const textoDeBeat = (beat: Beat): Trozo[] => {
  const shot = timeline.shots.find((s) => s.id === beat.shot);
  const fuente = shot?.sub;
  if (fuente && fuente.includes("*")) return parsearEnfasis(fuente);
  return [{ texto: beat.text, enfasis: false }];
};

const tamanoPara = (texto: string): number => {
  const n = texto.length;
  if (n <= 22) return 70;
  if (n <= 40) return 62;
  if (n <= 56) return 56;
  return 50;
};

/**
 * Subtítulos globales (capa 2D) sincronizados con los beats de la narración.
 * El plano final no lleva subtítulo: su texto vive en el HUD («EMPIEZA HOY.»).
 */
export const Subtitulos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t >= FINAL_START - 0.04) return null;

  // Beat cuyo margen visible contiene el tiempo actual (el más reciente).
  const beat = [...timeline.beats]
    .reverse()
    .find((b) => t >= b.start - 0.12 && t <= b.start + b.dur + 0.34);
  if (!beat) return null;

  const inicio = beat.start - 0.12;
  const fin = beat.start + beat.dur + 0.34;
  const fIn = (t - inicio) * fps;
  const fOut = (fin - t) * fps;
  const op = Math.min(interp(fIn, [0, 5], [0, 1]), interp(fOut, [0, 6], [0, 1]));
  const esc = interp(fIn, [0, 7], [0.955, 1]);
  const trozos = textoDeBeat(beat);
  const tamano = tamanoPara(beat.text);
  const trazo = tamano >= 62 ? 8 : 7;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 164,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      <div
        style={{
          maxWidth: 1010,
          padding: "0 24px",
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 900,
          fontSize: tamano,
          lineHeight: 1.16,
          letterSpacing: 0.1,
          color: "#ffffff",
          WebkitTextStroke: `${trazo}px rgba(4,5,9,0.92)`,
          paintOrder: "stroke fill",
          textShadow: "0 6px 22px rgba(0,0,0,0.72), 0 2px 4px rgba(0,0,0,0.85)",
          opacity: op,
          transform: `translateY(${(1 - op) * 12}px) scale(${esc})`,
          transformOrigin: "50% 60%",
        }}
      >
        {trozos.map((tr, i) => (
          <span
            key={i}
            style={{
              color: tr.enfasis ? "#ffe08a" : "#ffffff",
              WebkitTextStroke: `${trazo}px rgba(4,5,9,0.92)`,
            }}
          >
            {tr.texto}
          </span>
        ))}
      </div>
    </div>
  );
};

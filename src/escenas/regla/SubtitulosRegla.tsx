import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { timelineRegla, type BeatRegla } from "../../timeline-regla";
import { FUENTE_CUERPO, interp } from "../../theme";

const FINAL_START = timelineRegla.shots.find((s) => s.tipo === "final")?.start ?? Infinity;

type Trozo = { texto: string; enfasis: boolean };

const parsearEnfasis = (texto: string): Trozo[] => {
  const out: Trozo[] = [];
  texto.split("*").forEach((p, i) => {
    if (p.length === 0) return;
    out.push({ texto: p, enfasis: i % 2 === 1 });
  });
  return out.length ? out : [{ texto, enfasis: false }];
};

const textoDeBeat = (beat: BeatRegla): Trozo[] => {
  const shot = timelineRegla.shots.find((s) => s.id === beat.shot);
  const fuente = shot?.sub;
  if (fuente && fuente.includes("*")) return parsearEnfasis(fuente);
  return [{ texto: beat.text, enfasis: false }];
};

const tamanoPara = (texto: string): number => {
  const n = texto.length;
  if (n <= 22) return 68;
  if (n <= 40) return 60;
  if (n <= 56) return 54;
  return 48;
};

/** Subtítulos del short de finanzas, sincronizados con los beats. */
export const SubtitulosRegla: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t >= FINAL_START - 0.04) return null;

  const beat = [...timelineRegla.beats]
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
  const trazo = tamano >= 60 ? 8 : 7;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 150,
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
              color: tr.enfasis ? "#ffd98a" : "#ffffff",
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

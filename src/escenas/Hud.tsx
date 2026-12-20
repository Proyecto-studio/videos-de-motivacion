import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Shot } from "../timeline";
import { ctxDeShot } from "./base3d";
import { HudComparativa, HudDisciplina, HudEspera, HudGancho, HudGanas, HudTiempo } from "./HudA";
import { HudCaida, HudEmpezar, HudEscalera, HudListo, HudPaso } from "./HudB";
import { HudFinal, HudFuturo, HudLevanta, HudPoder1, HudPoder2 } from "./HudC";

/**
 * Capa de infografías 2D de cada plano. Se dibuja en coordenadas 1080×1920
 * por encima del canvas 3D y por debajo de subtítulos, viñeta y grano.
 */
export const Hud: React.FC<{ shot: Shot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = ctxDeShot(shot, frame, fps);

  let contenido: React.ReactNode = null;
  switch (shot.tipo) {
    case "gancho":
      contenido = <HudGancho c={c} />;
      break;
    case "espera":
      contenido = <HudEspera c={c} />;
      break;
    case "tiempo":
      contenido = <HudTiempo c={c} />;
      break;
    case "comparativa":
      contenido = <HudComparativa c={c} />;
      break;
    case "disciplina":
      contenido = <HudDisciplina c={c} />;
      break;
    case "ganas":
      contenido = <HudGanas c={c} />;
      break;
    case "listo":
      contenido = <HudListo c={c} />;
      break;
    case "empezar":
      contenido = <HudEmpezar c={c} />;
      break;
    case "paso":
      contenido = <HudPaso c={c} />;
      break;
    case "escalera":
      contenido = <HudEscalera c={c} />;
      break;
    case "caida":
      contenido = <HudCaida c={c} />;
      break;
    case "futuro":
      contenido = <HudFuturo c={c} />;
      break;
    case "levanta":
      contenido = <HudLevanta c={c} />;
      break;
    case "poder1":
      contenido = <HudPoder1 c={c} />;
      break;
    case "poder2":
      contenido = <HudPoder2 c={c} />;
      break;
    case "final":
      contenido = <HudFinal c={c} />;
      break;
    default:
      contenido = null;
  }

  return <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}>{contenido}</div>;
};

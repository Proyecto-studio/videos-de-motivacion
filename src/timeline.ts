import raw from "./timeline.json";

export type ShotTipo =
  | "gancho"
  | "espera"
  | "tiempo"
  | "comparativa"
  | "disciplina"
  | "ganas"
  | "listo"
  | "empezar"
  | "paso"
  | "escalera"
  | "caida"
  | "futuro"
  | "levanta"
  | "poder1"
  | "poder2"
  | "final";

export type Shot = {
  id: string;
  tipo: ShotTipo;
  startFrame: number;
  durFrame: number;
  start: number;
  dur: number;
  sub?: string;
  linea?: string;
  voz?: { start: number; dur: number };
  indice?: number;
};

export type Beat = {
  id: string;
  shot: string;
  who: "voz";
  text: string;
  start: number;
  dur: number;
};

export type SfxEvento = {
  tipo: string;
  start: number;
  gain?: number;
  dur?: number;
};

export type Timeline = {
  fps: number;
  width: number;
  height: number;
  marca: string;
  total: number;
  totalFrames: number;
  shots: Shot[];
  beats: Beat[];
  sfx: SfxEvento[];
};

export const timeline = raw as unknown as Timeline;

export const shotDeFrame = (frame: number): Shot => {
  const s = timeline.shots.find(
    (x) => frame >= x.startFrame && frame < x.startFrame + x.durFrame,
  );
  return s ?? timeline.shots[timeline.shots.length - 1];
};

export const beatActivo = (time: number): Beat | undefined =>
  timeline.beats.find(
    (b) => time >= b.start - 0.14 && time <= b.start + b.dur + 0.44,
  );

import raw from "./timeline-regla.json";

export type ShotTipoRegla =
  | "gancho"
  | "gancho2"
  | "problema"
  | "gastos"
  | "problema2"
  | "loop"
  | "factura"
  | "sistema"
  | "regla"
  | "fondo"
  | "basicos"
  | "corte"
  | "patrimonio"
  | "cierre"
  | "final";

export type ShotRegla = {
  id: string;
  tipo: ShotTipoRegla;
  startFrame: number;
  durFrame: number;
  start: number;
  dur: number;
  sub?: string;
  linea?: string;
  voz?: { start: number; dur: number };
};

export type BeatRegla = {
  id: string;
  shot: string;
  who: "voz";
  text: string;
  start: number;
  dur: number;
};

export type SfxEventoRegla = { tipo: string; start: number; gain?: number; dur?: number };

export type TimelineRegla = {
  fps: number;
  width: number;
  height: number;
  marca: string;
  total: number;
  totalFrames: number;
  shots: ShotRegla[];
  beats: BeatRegla[];
  sfx: SfxEventoRegla[];
};

export const timelineRegla = raw as unknown as TimelineRegla;

export const FPS_REGLA = timelineRegla.fps;

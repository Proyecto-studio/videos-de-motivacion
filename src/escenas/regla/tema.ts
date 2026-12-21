import { clamp, lerp } from "../../theme";

/** Paleta de la casa: negro, marfil, oro y un rojo de alerta. */
export const COL = {
  fondo: "#05060a",
  fondo2: "#0a0c12",
  marfil: "#f4f0e4",
  marfilSuave: "#cfc9ba",
  oro: "#f2b544",
  oroClaro: "#ffd98a",
  oroOscuro: "#a8762a",
  rojo: "#ff5f55",
  rojoOscuro: "#8c2f2a",
  gris: "#7e828d",
  linea: "rgba(244,240,228,0.16)",
  lineaOro: "rgba(242,181,68,0.42)",
  panel: "rgba(14,16,22,0.78)",
  panelOro: "rgba(36,28,14,0.82)",
};

export const FUENTE_TITULO = "'Bebas Neue', 'Arial Narrow', sans-serif";
export const FUENTE_CUERPO = "'Nunito', system-ui, sans-serif";

export const recorte = (x: number, a = 0, b = 1) => clamp(x, a, b);

/** Curva de salida suave (0→1). */
export const easeOut = (x: number) => 1 - Math.pow(1 - recorte(x), 3);
export const easeInOut = (x: number) => {
  const t = recorte(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/** Progreso 0→1 de un tramo de frames. */
export const tramo = (frame: number, desde: number, hasta: number) =>
  recorte((frame - desde) / Math.max(0.0001, hasta - desde));

/** Aparición con desplazamiento y opacidad. */
export const aparece = (frame: number, desde: number, dur = 12) => {
  const t = easeOut(tramo(frame, desde, desde + dur));
  return { op: t, dy: (1 - t) * 26, esc: 0.97 + 0.03 * t };
};

export const lerpN = lerp;

// Escenario lógico: todo el diseño 2D se hace en coordenadas de 1080×1920 y
// luego se escala al tamaño real de la composición (ver Short.tsx).

export const STAGE_W = 1080;
export const STAGE_H = 1920;

export const FUENTE_TITULO = "'Bebas Neue', 'Nunito', sans-serif";
export const FUENTE_CUERPO = "'Nunito', system-ui, sans-serif";

export const C = {
  bg: "#06070b",
  bg2: "#0d0f16",
  ink: "#f7f2e8",
  soft: "#d7d2c7",
  muted: "#98a2b3",
  dim: "#5f6776",
  gold: "#ffc24a",
  goldHi: "#ffe6a6",
  goldDeep: "#e08a1e",
  red: "#ff5c52",
  redDeep: "#c2281f",
  blue: "#8fb7ff",
  teal: "#6ee7d0",
  card: "rgba(15,17,24,0.82)",
  line: "rgba(255,255,255,0.13)",
} as const;

export const gradOro = "linear-gradient(180deg, #fff0c4 0%, #ffc24a 46%, #e08a1e 100%)";
export const gradRojo = "linear-gradient(180deg, #ffb3ad 0%, #ff5c52 48%, #c2281f 100%)";

// PRNG determinista (mismo frame => mismas partículas)
export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// Hash determinista 0..1
export const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp(t, 0, 1);
export const mix = lerp;

/** Progreso 0..1 de t dentro de [a, b]. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a || 1), 0, 1);

/** Interpolación por tramos con clamp. */
export const interp = (f: number, input: number[], output: number[]) => {
  if (f <= input[0]) return output[0];
  const last = input.length - 1;
  if (f >= input[last]) return output[last];
  for (let i = 0; i < last; i++) {
    if (f >= input[i] && f <= input[i + 1]) {
      const t = (f - input[i]) / (input[i + 1] - input[i] || 1);
      return output[i] + (output[i + 1] - output[i]) * t;
    }
  }
  return output[last];
};

export const ease = {
  outCubic: (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3),
  outQuint: (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 5),
  inCubic: (t: number) => Math.pow(clamp(t, 0, 1), 3),
  inOut: (t: number) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  outBack: (t: number) => {
    const x = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  },
};

/** Aparición con rebote: 0 antes de `at`, 1 después de `at+dur`. */
export const popT = (t: number, at: number, dur = 0.36) => {
  const x = seg(t, at, at + dur);
  return x <= 0 ? 0 : ease.outBack(x);
};

/** Aparición suave (sin rebote) 0..1. */
export const fadeT = (t: number, at: number, dur = 0.35) => ease.outCubic(seg(t, at, at + dur));

import React from "react";
import {
  C,
  FUENTE_CUERPO,
  FUENTE_TITULO,
  clamp,
  ease,
  fadeT,
  gradOro,
  gradRojo,
  lerp,
  popT,
  seg,
} from "../theme";

export type Variante = "oro" | "rojo" | "azul" | "teal" | "neutro" | "oscuro";

export const ACENTO: Record<Variante, { hex: string; rgb: string; tenue: string; fondo: string }> = {
  oro: { hex: "#ffc24a", rgb: "255,194,74", tenue: "#ffe6a6", fondo: "rgba(255,194,74,0.12)" },
  rojo: { hex: "#ff5c52", rgb: "255,92,82", tenue: "#ffb3ad", fondo: "rgba(255,92,82,0.12)" },
  azul: { hex: "#8fb7ff", rgb: "143,183,255", tenue: "#c9dcff", fondo: "rgba(143,183,255,0.12)" },
  teal: { hex: "#6ee7d0", rgb: "110,231,208", tenue: "#b8f7ec", fondo: "rgba(110,231,208,0.12)" },
  neutro: { hex: "#d7d2c7", rgb: "215,210,199", tenue: "#f7f2e8", fondo: "rgba(215,210,199,0.09)" },
  oscuro: { hex: "#98a2b3", rgb: "152,162,179", tenue: "#c9d0dc", fondo: "rgba(152,162,179,0.08)" },
};

/** Tarjeta de vidrio con borde fino. */
export const Tarjeta: React.FC<{
  style?: React.CSSProperties;
  borde?: string;
  glow?: string;
  children?: React.ReactNode;
  radio?: number;
  fondo?: string;
}> = ({ style, borde = "rgba(255,255,255,0.14)", glow, children, radio = 30, fondo }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: radio,
      background: fondo ?? "linear-gradient(180deg, rgba(22,25,35,0.88) 0%, rgba(11,13,20,0.84) 100%)",
      border: `1.5px solid ${borde}`,
      boxShadow: glow ? `0 0 44px ${glow}, 0 24px 60px rgba(0,0,0,0.55)` : "0 24px 60px rgba(0,0,0,0.5)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Etiqueta pequeña en mayúsculas con tracking. */
export const SobreTitulo: React.FC<{
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
  size?: number;
  peso?: number;
  tracking?: number;
}> = ({ children, color = C.gold, style, size = 31, peso = 800, tracking = 5 }) => (
  <div
    style={{
      fontFamily: FUENTE_CUERPO,
      fontWeight: peso,
      fontSize: size,
      lineHeight: 1.15,
      letterSpacing: tracking,
      textTransform: "uppercase",
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Línea de título Bebas con entrada propia. */
export const TituloLinea: React.FC<{
  text: string;
  t: number;
  at?: number;
  dur?: number;
  size: number;
  color?: string;
  gradient?: string;
  style?: React.CSSProperties;
  delay?: number;
  salida?: number;
}> = ({ text, t, at = 0, dur = 0.34, size, color = C.ink, gradient, style, delay = 0, salida }) => {
  const raw = seg(t, at + delay, at + delay + dur);
  if (raw <= 0) return null;
  const y = (1 - ease.outQuint(raw)) * size * 0.42;
  const esc = 1 + (1 - ease.outCubic(raw)) * 0.08;
  const op = clamp(raw * 3.2, 0, 1) * (salida !== undefined ? 1 - clamp(salida, 0, 1) : 1);
  const grad = gradient ?? (color === "oro" ? gradOro : color === "rojo" ? gradRojo : undefined);
  // Los gradientes con background-clip:text recortan los acentos altos (Ó, Í, Á)
  // si la caja de línea es más baja que el glifo; el padding superior lo evita.
  const padGrad = grad ? { paddingTop: size * 0.2, marginTop: -size * 0.2 } : {};
  return (
    <div style={{ overflow: grad ? "visible" : "hidden", paddingBottom: size * 0.06, marginBottom: -size * 0.06 }}>
      <div
        style={{
          fontFamily: FUENTE_TITULO,
          fontWeight: 400,
          fontSize: size,
          lineHeight: 0.86,
          letterSpacing: 1,
          whiteSpace: "nowrap",
          color: grad ? "transparent" : color,
          backgroundImage: grad,
          WebkitBackgroundClip: grad ? "text" : undefined,
          backgroundClip: grad ? "text" : undefined,
          textShadow: grad ? "none" : "0 8px 34px rgba(0,0,0,0.6)",
          opacity: op,
          transform: `translateY(${y}px) scale(${esc})`,
          transformOrigin: "center 60%",
          ...padGrad,
          ...style,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Título de una línea que aparece con rebote (para golpes rápidos). */
export const TituloPop: React.FC<{
  text: string;
  t: number;
  at?: number;
  dur?: number;
  size: number;
  color?: string;
  gradient?: string;
  style?: React.CSSProperties;
}> = ({ text, t, at = 0, dur = 0.32, size, color = C.ink, gradient, style }) => {
  const x = seg(t, at, at + dur);
  if (x <= 0) return null;
  const e = ease.outBack(x);
  const op = clamp(x * 4, 0, 1);
  const grad = gradient ?? (color === "oro" ? gradOro : color === "rojo" ? gradRojo : undefined);
  return (
    <div
      style={{
        fontFamily: FUENTE_TITULO,
        fontWeight: 400,
        fontSize: size,
        lineHeight: 0.86,
        letterSpacing: 1.5,
        whiteSpace: "nowrap",
        color: grad ? "transparent" : color,
        backgroundImage: grad,
        WebkitBackgroundClip: grad ? "text" : undefined,
        backgroundClip: grad ? "text" : undefined,
        textShadow: grad ? "none" : "0 8px 34px rgba(0,0,0,0.6)",
        opacity: op,
        transform: `scale(${lerp(1.22, 1, e)})`,
        transformOrigin: "center 55%",
        ...(grad ? { paddingTop: size * 0.2, marginTop: -size * 0.2 } : {}),
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Tachón rojo animado; se coloca dentro de un contenedor position:relative. */
export const Tachado: React.FC<{
  progress: number;
  color?: string;
  grosor?: number;
  rot?: number;
  top?: string;
  left?: string;
  width?: string;
}> = ({ progress, color = C.red, grosor = 10, rot = -3.5, top = "50%", left = "-1%", width = "102%" }) => {
  const pr = clamp(progress, 0, 1);
  if (pr <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height: grosor,
        transform: `translateY(-50%) rotate(${rot}deg)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: `${pr * 100}%`,
          height: "100%",
          borderRadius: 99,
          background: `linear-gradient(90deg, #ff8a80 0%, ${color} 45%, #c2281f 100%)`,
          boxShadow: `0 0 22px rgba(255,92,82,0.7), 0 3px 0 rgba(70,8,8,0.55)`,
        }}
      />
    </div>
  );
};

/** Círculo con check animado. */
export const CheckCirculo: React.FC<{
  done: number;
  size?: number;
  color?: string;
  fondo?: string;
}> = ({ done, size = 54, color = C.gold, fondo = "#12141c" }) => {
  const pr = clamp(done, 0, 1);
  const pop = ease.outBack(clamp(pr * 1.35, 0, 1));
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        position: "relative",
        flexShrink: 0,
        background: pr > 0.02 ? color : "transparent",
        border: `3px solid ${color}`,
        opacity: pr > 0.02 ? 1 : 0.55,
        boxShadow: pr > 0.3 ? `0 0 20px rgba(255,194,74,0.45)` : "none",
        transform: `scale(${pr > 0.02 ? lerp(0.8, 1, pop) : 1})`,
      }}
    >
      {pr > 0.02 && (
        <svg width={size - 6} height={size - 6} viewBox="0 0 48 48" style={{ position: "absolute", left: 0, top: 0 }}>
          <path
            d="M13 25 L21 33 L36 16"
            fill="none"
            stroke={fondo}
            strokeWidth={6.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - clamp((pr - 0.12) / 0.88, 0, 1)}
          />
        </svg>
      )}
    </div>
  );
};

/** Píldora / chip. */
export const Pildora: React.FC<{
  children: React.ReactNode;
  color?: string;
  bg?: string;
  borde?: string;
  style?: React.CSSProperties;
  size?: number;
  icono?: React.ReactNode;
  glow?: string;
}> = ({ children, color = C.ink, bg = "rgba(255,255,255,0.07)", borde = "rgba(255,255,255,0.16)", style, size = 30, icono, glow }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: `${Math.round(size * 0.48)}px ${Math.round(size * 0.85)}px`,
      borderRadius: 999,
      background: bg,
      border: `1.5px solid ${borde}`,
      color,
      fontFamily: FUENTE_CUERPO,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: 1.6,
      lineHeight: 1,
      whiteSpace: "nowrap",
      boxShadow: glow ?? "0 10px 30px rgba(0,0,0,0.35)",
      ...style,
    }}
  >
    {icono}
    {children}
  </div>
);

/** Letra de número / estadística grande. */
export const Cifra: React.FC<{
  children: React.ReactNode;
  size: number;
  color?: string;
  gradient?: string;
  style?: React.CSSProperties;
}> = ({ children, size, color = C.ink, gradient, style }) => {
  const grad = gradient ?? (color === "oro" ? gradOro : color === "rojo" ? gradRojo : undefined);
  return (
    <div
      style={{
        fontFamily: FUENTE_TITULO,
        fontWeight: 400,
        fontSize: size,
        lineHeight: 0.86,
        letterSpacing: 1,
        whiteSpace: "nowrap",
        color: grad ? "transparent" : color,
        backgroundImage: grad,
        WebkitBackgroundClip: grad ? "text" : undefined,
        backgroundClip: grad ? "text" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Barra de progreso horizontal con brillo. */
export const Barra: React.FC<{
  valor: number;
  style?: React.CSSProperties;
  color?: string;
  colorFin?: string;
  fondo?: string;
  alto?: number;
  marcas?: number;
  glow?: string;
}> = ({
  valor,
  style,
  color = "#ffc24a",
  colorFin,
  fondo = "rgba(255,255,255,0.09)",
  alto = 22,
  marcas = 0,
  glow = "rgba(255,194,74,0.55)",
}) => {
  const v = clamp(valor, 0, 1);
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: alto,
        borderRadius: 99,
        background: fondo,
        overflow: "hidden",
        boxShadow: "inset 0 2px 6px rgba(0,0,0,0.55)",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: `${v * 100}%`,
          borderRadius: 99,
          background: `linear-gradient(90deg, ${color} 0%, ${colorFin ?? color} 100%)`,
          boxShadow: `0 0 18px ${glow}`,
          transition: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: Math.min(60, Math.max(10, v * 120)),
            background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 100%)",
            opacity: v > 0.04 ? 0.75 : 0,
          }}
        />
      </div>
      {marcas > 0 &&
        Array.from({ length: marcas - 1 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${((i + 1) / marcas) * 100}%`,
              top: 0,
              bottom: 0,
              width: 2,
              background: "rgba(6,7,11,0.55)",
            }}
          />
        ))}
    </div>
  );
};

/** Aparición estándar: fade + desplazamiento. */
export const aparecer = (t: number, at: number, dur = 0.34, dy = 26): React.CSSProperties => {
  const f = fadeT(t, at, dur);
  return {
    opacity: clamp(seg(t, at, at + dur * 0.75), 0, 1),
    transform: `translateY(${(1 - f) * dy}px)`,
  };
};

/** Sacudida corta (para énfasis). */
export const sacudida = (t: number, at: number, dur = 0.35, amp = 8): { x: number; y: number } => {
  const k = seg(t, at, at + dur);
  if (k <= 0 || k >= 1) return { x: 0, y: 0 };
  const dec = Math.pow(1 - k, 2);
  return { x: Math.sin(k * 42) * amp * dec, y: Math.cos(k * 33) * amp * 0.5 * dec };
};

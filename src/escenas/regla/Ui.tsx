import React from "react";
import { Vineta } from "../PostFx";
import { COL, FUENTE_CUERPO, FUENTE_TITULO, easeOut, recorte, tramo } from "./tema";

/* ------------------------------------------------------------------ */
/* Fondo y atmósfera                                                   */
/* ------------------------------------------------------------------ */

type FondoProps = {
  frame: number;
  /** Foco cenital: centro x y fuerza (0 = sin foco). */
  focoX?: number;
  focoFuerza?: number;
  focoColor?: string;
  /** Rayos dorados desde el centro (clímax). */
  rayos?: number;
  /** Tono de fondo (rojo para tensión). */
  tono?: "neutro" | "oro" | "rojo";
  suelo?: number;
};

export const Fondo: React.FC<FondoProps> = ({
  frame,
  focoX = 540,
  focoFuerza = 0,
  focoColor = "255,226,170",
  rayos = 0,
  tono = "neutro",
  suelo = 1540,
}) => {
  const base =
    tono === "rojo"
      ? `radial-gradient(ellipse 90% 70% at 50% 46%, #1a0d0d 0%, #0a0709 46%, ${COL.fondo} 100%)`
      : tono === "oro"
        ? `radial-gradient(ellipse 90% 70% at 50% 44%, #1d170c 0%, #0c0b09 46%, ${COL.fondo} 100%)`
        : `radial-gradient(ellipse 90% 70% at 50% 44%, #10121a 0%, #080a0f 46%, ${COL.fondo} 100%)`;

  const particulas = Array.from({ length: 26 }, (_, i) => {
    const sx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const sy = (Math.sin(i * 78.233) * 12543.123) % 1;
    const vel = 0.15 + (i % 5) * 0.08;
    const px = ((sx + 1) / 2) * 1080 + Math.sin((frame + i * 40) * 0.008 + i) * 18;
    const py = (((sy + 1) / 2) * 1920 - frame * vel + 2000) % 1920;
    const tw = 0.35 + 0.45 * Math.sin(frame * 0.05 + i * 1.7);
    const r = 1.6 + (i % 4) * 0.8;
    return { px, py, r, op: Math.max(0.05, tw) * 0.55, oro: i % 3 === 0 };
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: base }} />

      {rayos > 0 && (
        <div
          style={{
            position: "absolute",
            left: 540 - 900,
            top: 900 - 900,
            width: 1800,
            height: 1800,
            opacity: rayos,
            background:
              "repeating-conic-gradient(from 0deg at 50% 50%, rgba(242,181,68,0.20) 0deg 3.2deg, rgba(242,181,68,0) 3.2deg 11deg)",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 42%, transparent 68%)",
            maskImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 42%, transparent 68%)",
            transform: `rotate(${frame * 0.16}deg)`,
          }}
        />
      )}

      {focoFuerza > 0 && (
        <>
          <div
            style={{
              position: "absolute",
              left: focoX - 430,
              top: -40,
              width: 860,
              height: suelo + 80,
              opacity: focoFuerza,
              background: `linear-gradient(180deg, rgba(${focoColor},0.34) 0%, rgba(${focoColor},0.16) 38%, rgba(${focoColor},0.05) 82%, rgba(${focoColor},0.09) 100%)`,
              clipPath: "polygon(43% 0%, 57% 0%, 100% 100%, 0% 100%)",
              filter: "blur(18px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: focoX - 160,
              top: -20,
              width: 320,
              height: 200,
              opacity: focoFuerza * 0.85,
              background: `radial-gradient(ellipse at 50% 0%, rgba(${focoColor},0.55) 0%, rgba(${focoColor},0) 70%)`,
              filter: "blur(10px)",
            }}
          />
        </>
      )}

      {/* Suelo: línea de horizonte y reflejo */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: suelo,
          height: 1.5,
          background: "linear-gradient(90deg, rgba(244,240,228,0) 0%, rgba(244,240,228,0.22) 22%, rgba(244,240,228,0.30) 50%, rgba(244,240,228,0.22) 78%, rgba(244,240,228,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: suelo,
          height: 380,
          background: "linear-gradient(180deg, rgba(244,240,228,0.035) 0%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {particulas.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.px,
            top: p.py,
            width: p.r * 2,
            height: p.r * 2,
            borderRadius: "50%",
            background: p.oro ? COL.oroClaro : COL.marfil,
            opacity: p.op,
            boxShadow: p.oro ? "0 0 8px rgba(242,181,68,0.8)" : "none",
          }}
        />
      ))}

      <Vineta fuerza={1.05} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Tipografía                                                          */
/* ------------------------------------------------------------------ */

export const Titulo: React.FC<{
  children: React.ReactNode;
  tam?: number;
  top?: number;
  color?: string;
  align?: "center" | "left" | "right";
  ancho?: number;
  left?: number;
  sombra?: boolean;
  style?: React.CSSProperties;
}> = ({ children, tam = 112, top = 210, color = COL.marfil, align = "center", ancho = 980, left, sombra = true, style }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: left ?? (align === "center" ? (1080 - ancho) / 2 : 68),
      width: ancho,
      textAlign: align,
      fontFamily: FUENTE_TITULO,
      fontSize: tam,
      lineHeight: 0.92,
      letterSpacing: 1.2,
      color,
      textTransform: "uppercase",
      textShadow: sombra ? "0 8px 34px rgba(0,0,0,0.65)" : "none",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Línea de título que aparece deslizándose. */
export const LineaTitulo: React.FC<{
  t: number;
  desde: number;
  children: React.ReactNode;
  dur?: number;
  style?: React.CSSProperties;
}> = ({ t, desde, children, dur = 12, style }) => {
  const e = easeOut(tramo(t, desde, desde + dur));
  return (
    <div
      style={{
        opacity: e,
        transform: `translateY(${(1 - e) * 34}px)`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Oro: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = COL.oro }) => (
  <span style={{ color }}>{children}</span>
);

export const Etiqueta: React.FC<{
  children: React.ReactNode;
  color?: string;
  top: number;
  left?: number;
  fondo?: string;
  opacidad?: number;
  tam?: number;
}> = ({ children, color = COL.oro, top, left = 90, fondo = "rgba(10,11,16,0.72)", opacidad = 1, tam = 26 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 24px",
      borderRadius: 999,
      border: `1.5px solid ${color}55`,
      background: fondo,
      color: COL.marfil,
      fontFamily: FUENTE_CUERPO,
      fontWeight: 800,
      fontSize: tam,
      letterSpacing: 2.4,
      textTransform: "uppercase",
      opacity: opacidad,
      boxShadow: `0 0 30px ${color}22`,
    }}
  >
    <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 12px ${color}` }} />
    {children}
  </div>
);

export const Tarjeta: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  oro?: boolean;
}> = ({ children, style, oro = false }) => (
  <div
    style={{
      borderRadius: 26,
      border: `1.5px solid ${oro ? COL.lineaOro : COL.linea}`,
      background: oro ? COL.panelOro : COL.panel,
      boxShadow: oro ? "0 18px 50px rgba(0,0,0,0.5), 0 0 40px rgba(242,181,68,0.10)" : "0 18px 50px rgba(0,0,0,0.45)",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Iconos line-art                                                     */
/* ------------------------------------------------------------------ */

export type IconoTipo =
  | "sobre"
  | "casa"
  | "rayo"
  | "bolsa"
  | "copa"
  | "deuda"
  | "reloj"
  | "telefono"
  | "frasco"
  | "check"
  | "flecha"
  | "puerta"
  | "grafico"
  | "corazon"
  | "escudo"
  | "candado";

const TRAZOS: Record<IconoTipo, React.ReactNode> = {
  sobre: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7.5 12 13.5l8.5-6" />
    </>
  ),
  casa: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10.5V20h13v-9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  rayo: <path d="M13 2.5 5 13.5h6L10 21.5l8-11h-6z" />,
  bolsa: (
    <>
      <path d="M5 8h14l1 12H4z" />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
    </>
  ),
  copa: (
    <>
      <path d="M4.5 4h15l-6 8v6.5h-3V12z" />
      <path d="M8 20.5h8" />
    </>
  ),
  deuda: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
      <path d="M6.5 15h4" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  telefono: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 5.5h3" />
      <path d="M12 18.2h.01" />
    </>
  ),
  frasco: (
    <>
      <path d="M8 3.5h8" />
      <path d="M8.5 6.5h7V9c1.8.9 3 2.7 3 4.8v5.2a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-5.2c0-2.1 1.2-3.9 3-4.8z" />
    </>
  ),
  check: <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />,
  flecha: (
    <>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </>
  ),
  puerta: (
    <>
      <path d="M5 21V4h11v17" />
      <path d="M3 21h18" />
      <path d="M13.5 12h.01" />
    </>
  ),
  grafico: (
    <>
      <path d="M3.5 19.5h17" />
      <path d="M4.5 16 9.5 10.5l3.5 3 6-8" />
      <path d="M15.5 5.5h3.5v3.5" />
    </>
  ),
  corazon: <path d="M12 20.5S4 14.8 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2c0 5.6-8 11.3-8 11.3z" />,
  escudo: (
    <>
      <path d="M12 3 5 5.5v6c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5v-6z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
  candado: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
};

export const Icono: React.FC<{
  tipo: IconoTipo;
  size?: number;
  color?: string;
  grosor?: number;
  style?: React.CSSProperties;
}> = ({ tipo, size = 58, color = COL.marfil, grosor = 1.9, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={grosor}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    {TRAZOS[tipo]}
  </svg>
);

/* ------------------------------------------------------------------ */
/* Piezas gráficas                                                     */
/* ------------------------------------------------------------------ */

/** Anillo de progreso (porcentaje). */
export const Anillo: React.FC<{
  cx: number;
  cy: number;
  r: number;
  grosor?: number;
  fraccion: number;
  color?: string;
  fondo?: string;
  brillo?: number;
  inicio?: number;
}> = ({ cx, cy, r, grosor = 26, fraccion, color = COL.oro, fondo = "rgba(244,240,228,0.10)", brillo = 1, inicio = -90 }) => {
  const c = 2 * Math.PI * r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={fondo} strokeWidth={grosor} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={grosor}
        strokeLinecap="round"
        strokeDasharray={`${c * recorte(fraccion)} ${c}`}
        transform={`rotate(${inicio} ${cx} ${cy})`}
        style={{ filter: `drop-shadow(0 0 ${10 * brillo}px ${color})` }}
      />
    </g>
  );
};

/** Moneda dorada con símbolo $. */
export const Moneda: React.FC<{
  x: number;
  y: number;
  size?: number;
  opacidad?: number;
  giro?: number;
}> = ({ x, y, size = 64, opacidad = 1, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0.12, Math.abs(Math.cos(giro))) * 1} 1)`} opacity={opacidad}>
    <circle r={size / 2} fill="#3a2a10" stroke={COL.oro} strokeWidth={size * 0.07} />
    <circle r={size / 2 - size * 0.13} fill="none" stroke={COL.oroClaro} strokeWidth={size * 0.035} opacity={0.75} />
    <text
      x={0}
      y={size * 0.15}
      textAnchor="middle"
      fontFamily={FUENTE_TITULO}
      fontSize={size * 0.62}
      fill={COL.oroClaro}
    >
      $
    </text>
  </g>
);

/** Billete / papel que sale volando. */
export const Billete: React.FC<{
  x: number;
  y: number;
  rot: number;
  etiqueta: string;
  icono: IconoTipo;
  opacidad?: number;
  escala?: number;
  color?: string;
}> = ({ x, y, rot, etiqueta, icono, opacidad = 1, escala = 1, color = COL.marfil }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${escala})`,
      opacity: opacidad,
      padding: "18px 22px",
      borderRadius: 16,
      border: `1.5px solid ${COL.linea}`,
      background: "linear-gradient(160deg, rgba(30,32,40,0.95), rgba(14,15,21,0.95))",
      boxShadow: "0 14px 30px rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      gap: 14,
      whiteSpace: "nowrap",
    }}
  >
    <Icono tipo={icono} size={44} color={color} />
    <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 28, letterSpacing: 1.6, color }}>{etiqueta}</span>
  </div>
);

/** Texto que cuenta de A a B. */
export const usoNumero = (x: number) => Math.round(x).toLocaleString("en-US");

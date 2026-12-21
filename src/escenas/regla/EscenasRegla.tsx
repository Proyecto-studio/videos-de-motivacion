import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, ease, hash, lerp } from "../../theme";
import type { ShotRegla } from "../../timeline-regla";
import { Stickman as Stickman2D } from "./Stickman2D";
import {
  COL,
  FUENTE_CUERPO,
  FUENTE_TITULO,
  aparece,
  easeOut,
  recorte,
  tramo,
} from "./tema";
import { Anillo, Billete, Etiqueta, Fondo, Icono, Oro, Tarjeta, Titulo } from "./Ui";

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const useTiempo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, fps, t: frame / fps };
};

const Escena: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: COL.fondo, overflow: "hidden" }}>{children}</AbsoluteFill>
);

/** Bloque que entra deslizándose. */
const Entra: React.FC<{
  frame: number;
  at: number;
  dur?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ frame, at, dur = 14, children, style }) => {
  const a = aparece(frame, at, dur);
  return (
    <div style={{ opacity: a.op, transform: `translateY(${a.dy}px) scale(${a.esc})`, ...style }}>
      {children}
    </div>
  );
};

/** Moneda suelta (div) para lluvias y rebotes. */
const MonedaDiv: React.FC<{
  x: number;
  y: number;
  size?: number;
  op?: number;
  giro?: number;
  rot?: number;
}> = ({ x, y, size = 58, op = 1, giro = 0, rot = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: size,
      height: size,
      marginLeft: -size / 2,
      marginTop: -size / 2,
      borderRadius: "50%",
      opacity: op,
      transform: `rotate(${rot}deg) scaleX(${Math.max(0.16, Math.abs(Math.cos(giro)))})`,
      background: "radial-gradient(circle at 34% 28%, #ffe9b8 0%, #f2b544 46%, #a8762a 100%)",
      border: "2px solid rgba(255,240,200,0.75)",
      boxShadow: "0 0 22px rgba(242,181,68,0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: FUENTE_TITULO,
      fontSize: size * 0.62,
      lineHeight: 1,
      color: "#3a2a10",
    }}
  >
    $
  </div>
);

/** Frasco de vidrio con nivel de llenado (0..1). */
const Frasco: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  nivel: number;
  id: string;
  etiqueta?: string;
}> = ({ x, y, w, h, nivel, id, etiqueta }) => {
  const bodyY = h * 0.17;
  const bodyH = h * 0.83;
  const fillH = (bodyH - 14) * clamp(nivel, 0, 1);
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", left: x, top: y, overflow: "visible" }}
    >
      <defs>
        <clipPath id={`clip-${id}`}>
          <rect x={6} y={bodyY + 5} width={w - 12} height={bodyH - 11} rx={32} />
        </clipPath>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COL.oroClaro} />
          <stop offset="55%" stopColor={COL.oro} />
          <stop offset="100%" stopColor={COL.oroOscuro} />
        </linearGradient>
      </defs>
      <rect
        x={6}
        y={bodyY}
        width={w - 12}
        height={bodyH - 6}
        rx={32}
        fill="rgba(12,13,19,0.45)"
      />
      <g clipPath={`url(#clip-${id})`}>
        <rect x={0} y={bodyY + bodyH - fillH} width={w} height={fillH} fill={`url(#grad-${id})`} opacity={0.97} />
        {fillH > 10 && (
          <>
            <rect x={0} y={bodyY + bodyH - fillH} width={w} height={5} fill={COL.oroClaro} opacity={0.95} />
            <ellipse
              cx={w / 2}
              cy={bodyY + bodyH - fillH}
              rx={w / 2 - 4}
              ry={9}
              fill="none"
              stroke={COL.oroClaro}
              strokeWidth={3}
              opacity={0.6}
            />
          </>
        )}
      </g>
      <rect
        x={6}
        y={bodyY}
        width={w - 12}
        height={bodyH - 6}
        rx={32}
        fill="none"
        stroke={COL.marfil}
        strokeWidth={5}
        opacity={0.92}
      />
      <rect
        x={w * 0.31}
        y={bodyY - 26}
        width={w * 0.38}
        height={34}
        rx={8}
        fill="rgba(12,13,19,0.95)"
        stroke={COL.marfil}
        strokeWidth={4.5}
      />
      <rect
        x={w * 0.22}
        y={-8}
        width={w * 0.56}
        height={26}
        rx={12}
        fill={COL.oro}
        stroke={COL.marfil}
        strokeWidth={4}
      />
      {etiqueta && (
        <text
          x={w / 2}
          y={bodyY + bodyH * 0.56}
          textAnchor="middle"
          fontFamily={FUENTE_TITULO}
          fontSize={w * 0.2}
          letterSpacing={3}
          fill={COL.marfil}
          opacity={0.9}
        >
          {etiqueta}
        </text>
      )}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 01 · Gancho                                                         */
/* ------------------------------------------------------------------ */

const S01Gancho: React.FC = () => {
  const { frame, t } = useTiempo();
  const x = lerp(-180, 250, easeOut(clamp(t / 1.8, 0, 1)));
  const noti = aparece(frame, 24, 14);
  const chip = aparece(frame, 66, 12);
  const tacha = tramo(t, 2.35, 2.95);
  const noEs = aparece(frame, 108, 12);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.95} focoX={420} />
      <Titulo top={186} tam={126}>
        NADIE TE <Oro>DICE</Oro>
        <br />
        ESTO
      </Titulo>

      <div
        style={{
          position: "absolute",
          left: 108,
          top: 470,
          width: 864,
          padding: "24px 28px",
          display: "flex",
          alignItems: "center",
          gap: 22,
          borderRadius: 26,
          border: `1.5px solid ${COL.linea}`,
          background: "rgba(16,18,25,0.94)",
          boxShadow: "0 22px 60px rgba(0,0,0,0.55)",
          opacity: noti.op,
          transform: `translateY(${noti.dy}px) scale(${noti.esc})`,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 22,
            border: `1.5px solid ${COL.lineaOro}`,
            background: "rgba(242,181,68,0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icono tipo="telefono" size={52} color={COL.oro} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: FUENTE_CUERPO,
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: COL.marfilSuave,
            }}
          >
            Nómina recibida
          </div>
          <div style={{ fontFamily: FUENTE_TITULO, fontSize: 78, lineHeight: 1, color: COL.marfil }}>
            + $1.250,00
          </div>
        </div>
        <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 22, color: COL.gris }}>
          AHORA
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 172,
          top: 690,
          padding: "16px 34px",
          borderRadius: 999,
          border: `2px solid ${COL.rojo}`,
          background: "rgba(24,10,10,0.85)",
          boxShadow: "0 0 34px rgba(255,95,85,0.22)",
          opacity: chip.op,
          transform: `translateY(${chip.dy}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 62,
            letterSpacing: 3,
            color: COL.marfil,
            opacity: 0.92,
          }}
        >
          «GANO POCO»
        </span>
        <div
          style={{
            position: "absolute",
            left: 22,
            top: "50%",
            height: 6,
            width: `calc((100% - 44px) * ${tacha})`,
            background: COL.rojo,
            borderRadius: 6,
            transform: "rotate(-2deg)",
            boxShadow: "0 0 16px rgba(255,95,85,0.8)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 172,
          top: 812,
          fontFamily: FUENTE_TITULO,
          fontSize: 76,
          letterSpacing: 2,
          color: COL.oro,
          opacity: noEs.op,
          transform: `translateY(${noEs.dy}px)`,
          textShadow: "0 0 40px rgba(242,181,68,0.35)",
        }}
      >
        NO ES ESO.
      </div>

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <Stickman2D x={x} y={1510} alto={560} pose="walk" fase={t * 10} mirando={1} brillo={1.1} />
      </svg>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 02 · Los primeros 10 minutos                                        */
/* ------------------------------------------------------------------ */

const S02Gancho2: React.FC = () => {
  const { frame, t } = useTiempo();
  const prog = tramo(t, 0, 4.2);
  const resta = Math.max(0, 600 - Math.floor(t * 9));
  const mm = Math.floor(resta / 60);
  const ss = resta % 60;
  const colon = Math.floor(t * 2) % 2 === 0 ? ":" : " ";
  const digits = `${String(mm).padStart(2, "0")}${colon}${String(ss).padStart(2, "0")}`;
  const aguja = t * 1.15;
  const entrada = aparece(frame, 6, 14);

  const marcas = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const largo = i % 5 === 0 ? 26 : 12;
    return {
      x1: 540 + Math.cos(a) * 292,
      y1: 1010 + Math.sin(a) * 292,
      x2: 540 + Math.cos(a) * (292 - largo),
      y2: 1010 + Math.sin(a) * (292 - largo),
      fuerte: i % 5 === 0,
    };
  });

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.8} focoX={540} tono="oro" suelo={1720} />
      <div
        style={{
          position: "absolute",
          top: 176,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 84,
          letterSpacing: 8,
          color: COL.marfilSuave,
          opacity: entrada.op,
          transform: `translateY(${entrada.dy}px)`,
        }}
      >
        LOS PRIMEROS
      </div>
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 196,
          lineHeight: 0.95,
          letterSpacing: 2,
          color: COL.oro,
          textShadow: "0 0 70px rgba(242,181,68,0.35)",
          opacity: entrada.op,
          transform: `translateY(${entrada.dy}px)`,
        }}
      >
        10 MINUTOS
      </div>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {marcas.map((m, i) => (
          <line
            key={i}
            x1={m.x1}
            y1={m.y1}
            x2={m.x2}
            y2={m.y2}
            stroke={COL.marfil}
            strokeWidth={m.fuerte ? 4 : 2}
            opacity={m.fuerte ? 0.4 : 0.16}
          />
        ))}
        <Anillo cx={540} cy={1010} r={250} grosor={26} fraccion={0.94 - 0.08 * prog} />
        <circle cx={540} cy={1010} r={14} fill={COL.oro} />
        <circle cx={540 + Math.cos(aguja - Math.PI / 2) * 250} cy={1010 + Math.sin(aguja - Math.PI / 2) * 250} r={16} fill={COL.oroClaro} />
      </svg>

      <div
        style={{
          position: "absolute",
          top: 900,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 176,
          lineHeight: 1,
          letterSpacing: 4,
          color: COL.marfil,
          textShadow: "0 10px 40px rgba(0,0,0,0.7)",
        }}
      >
        {digits}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: 7,
          color: COL.oro,
        }}
      >
        CONTADOR
      </div>

      <div style={{ position: "absolute", top: 1330, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 30px",
            borderRadius: 999,
            border: `1.5px solid ${COL.oro}55`,
            background: "rgba(10,11,16,0.78)",
            boxShadow: "0 0 30px rgba(242,181,68,0.16)",
            opacity: aparece(frame, 30, 12).op,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: COL.oro, boxShadow: `0 0 12px ${COL.oro}` }} />
          <span
            style={{
              fontFamily: FUENTE_CUERPO,
              fontWeight: 900,
              fontSize: 32,
              letterSpacing: 3,
              color: COL.marfil,
            }}
          >
            DESPUÉS DE COBRAR
          </span>
        </div>
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 03 · Trabajas para otros                                            */
/* ------------------------------------------------------------------ */

const S03Problema: React.FC = () => {
  const { frame, t } = useTiempo();
  const barra = tramo(t, 0.6, 3.6);
  const dias = Math.floor(tramo(t, 0.8, 3.9) * 30);
  const x = lerp(-150, 790, easeOut(clamp(t / 1.6, 0, 1)));

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.7} focoX={540} suelo={1570} />
      <Titulo top={158} tam={104}>
        TRABAJAS TODO EL MES
        <br />
        PARA PAGAR <Oro>A OTROS</Oro>
      </Titulo>

      <Tarjeta
        style={{
          position: "absolute",
          left: 108,
          top: 430,
          width: 864,
          padding: "26px 32px",
          opacity: aparece(frame, 10, 12).op,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 26, letterSpacing: 4, color: COL.marfilSuave }}>
            TU SUELDO
          </span>
          <span style={{ fontFamily: FUENTE_TITULO, fontSize: 56, color: COL.marfil }}>$1.250</span>
        </div>
        <div style={{ marginTop: 18, height: 26, borderRadius: 13, background: "rgba(244,240,228,0.10)", overflow: "hidden" }}>
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 13,
              background: "linear-gradient(90deg,#ffe6a6,#f2b544)",
            }}
          />
        </div>
      </Tarjeta>

      {[0, 1, 2].map((i) => {
        const p = ((t * 0.55 + i / 3) % 1);
        return (
          <MonedaDiv
            key={i}
            x={540 + Math.sin(p * 6.28 + i) * 40}
            y={lerp(650, 800, p)}
            size={54}
            op={Math.min(1, Math.sin(p * Math.PI) * 1.6)}
            giro={t * 6 + i}
          />
        );
      })}

      <Tarjeta
        oro
        style={{
          position: "absolute",
          left: 108,
          top: 812,
          width: 864,
          padding: "26px 32px",
          opacity: aparece(frame, 30, 12).op,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 25, letterSpacing: 3.4, color: COL.oro }}>
            LAS CUENTAS DE TODOS
          </span>
          <span style={{ fontFamily: FUENTE_TITULO, fontSize: 56, color: COL.oro }}>
            {Math.round(barra * 100)}%
          </span>
        </div>
        <div style={{ marginTop: 18, height: 26, borderRadius: 13, background: "rgba(244,240,228,0.10)", overflow: "hidden" }}>
          <div
            style={{
              width: `${barra * 100}%`,
              height: "100%",
              borderRadius: 13,
              background: "linear-gradient(90deg,#ff8f7a,#ff5f55)",
            }}
          />
        </div>
      </Tarjeta>

      <div
        style={{
          position: "absolute",
          left: 108,
          top: 1010,
          width: 864,
          display: "flex",
          justifyContent: "space-between",
          gap: 6,
          opacity: aparece(frame, 40, 12).op,
        }}
      >
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 34,
              borderRadius: 6,
              background: i < dias ? COL.oro : "rgba(244,240,228,0.10)",
              boxShadow: i < dias ? "0 0 14px rgba(242,181,68,0.35)" : "none",
            }}
          />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 108,
          top: 1062,
          fontFamily: FUENTE_CUERPO,
          fontWeight: 800,
          fontSize: 25,
          letterSpacing: 4,
          color: COL.gris,
          opacity: aparece(frame, 46, 12).op,
        }}
      >
        30 DÍAS · 30 PAGOS
      </div>

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <Stickman2D x={x} y={1570} alto={460} pose="walk" fase={t * 9} mirando={1} vista="lado" />
      </svg>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 04 · Gastos                                                         */
/* ------------------------------------------------------------------ */

const S04Gastos: React.FC = () => {
  const { frame, t } = useTiempo();
  const items: Array<{ x: number; y: number; rot: number; etiqueta: string; icono: Parameters<typeof Icono>[0]["tipo"]; color?: string; at: number }> = [
    { x: 310, y: 570, rot: -6, etiqueta: "ALQUILER", icono: "casa", at: 6 },
    { x: 782, y: 618, rot: 5, etiqueta: "SERVICIOS", icono: "rayo", at: 14 },
    { x: 262, y: 812, rot: 4, etiqueta: "GUSTOS", icono: "bolsa", at: 22 },
    { x: 806, y: 890, rot: -5, etiqueta: "SALIDAS", icono: "copa", at: 30 },
    { x: 540, y: 1112, rot: -2, etiqueta: "DEUDAS", icono: "deuda", color: COL.rojo, at: 38 },
  ];

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.55} focoX={540} tono="rojo" suelo={1700} />
      <Titulo top={176} tam={120}>
        ¿A DÓNDE SE <Oro>VA</Oro>?
      </Titulo>

      {items.map((it, i) => {
        const a = aparece(frame, it.at, 13);
        const flota = Math.sin(t * 1.6 + i) * 7;
        return (
          <div
            key={it.etiqueta}
            style={{
              position: "absolute",
              left: it.x,
              top: it.y + flota - t * 6,
              opacity: a.op,
              transform: `translate(-50%,-50%) rotate(${it.rot}deg) scale(${a.esc})`,
            }}
          >
            <div
              style={{
                padding: "22px 28px",
                borderRadius: 20,
                border: `1.5px solid ${it.color ? "rgba(255,95,85,0.4)" : COL.linea}`,
                background: "linear-gradient(160deg, rgba(32,34,44,0.96), rgba(13,14,20,0.96))",
                boxShadow: "0 18px 44px rgba(0,0,0,0.55)",
                display: "flex",
                alignItems: "center",
                gap: 16,
                whiteSpace: "nowrap",
              }}
            >
              <Icono tipo={it.icono} size={52} color={it.color ?? COL.marfil} />
              <span
                style={{
                  fontFamily: FUENTE_CUERPO,
                  fontWeight: 900,
                  fontSize: 34,
                  letterSpacing: 2.4,
                  color: it.color ?? COL.marfil,
                }}
              >
                {it.etiqueta}
              </span>
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          top: 1350,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 70,
          letterSpacing: 3,
          color: COL.marfilSuave,
          opacity: aparece(frame, 58, 14).op,
        }}
      >
        Y AL FINAL… <span style={{ color: COL.rojo }}>NADA PARA TI</span>
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 05 · Casi nunca sobra                                               */
/* ------------------------------------------------------------------ */

const S05Problema2: React.FC = () => {
  const { frame, t } = useTiempo();
  const caida = tramo(t, 1.1, 1.85);
  const rebote = t > 1.85 ? Math.max(0, Math.sin((t - 1.85) * 9) * (1 - tramo(t, 1.85, 2.4)) * 26) : 0;
  const coinY = lerp(470, 736, easeOut(caida)) - rebote;
  const coinOp = t < 1.1 ? 0 : t < 2.35 ? 1 : Math.max(0, 1 - (t - 2.35) * 4);
  const sello = aparece(frame, 78, 12);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.6} focoX={540} tono="rojo" suelo={1660} />
      <Titulo top={172} tam={94}>
        SI AL FINAL SOBRA ALGO…
      </Titulo>
      <div
        style={{
          position: "absolute",
          top: 286,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 124,
          letterSpacing: 2,
          color: COL.oro,
          opacity: aparece(frame, 14, 14).op,
        }}
      >
        CASI NUNCA SOBRA
      </div>

      <Frasco x={392} y={690} w={296} h={430} nivel={0.02} id="frasco-vacio" />
      <div
        style={{
          position: "absolute",
          left: 392,
          top: 862,
          width: 296,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 168,
          lineHeight: 1,
          color: "rgba(244,240,228,0.9)",
          textShadow: "0 0 50px rgba(255,95,85,0.35)",
        }}
      >
        0
      </div>

      <MonedaDiv x={540} y={coinY} size={62} op={coinOp} giro={t * 14} rot={-8} />

      <div
        style={{
          position: "absolute",
          left: 190,
          top: 1310,
          width: 700,
          padding: "20px 30px",
          borderRadius: 22,
          border: `3px solid ${COL.rojo}`,
          background: "rgba(20,9,9,0.78)",
          textAlign: "center",
          opacity: sello.op,
          transform: `rotate(-5deg) scale(${0.92 + sello.esc * 0.08})`,
          boxShadow: "0 0 44px rgba(255,95,85,0.18)",
        }}
      >
        <span
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 74,
            letterSpacing: 6,
            color: COL.rojo,
          }}
        >
          EL FUTURO ESPERA
        </span>
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 06 · Bucle                                                          */
/* ------------------------------------------------------------------ */

const S06Loop: React.FC = () => {
  const { frame, t } = useTiempo();
  const x0 = 130;
  const x1 = 950;
  const yBase = 1150;
  const alto = 430;
  const crece = easeOut(tramo(t, 0.2, 3.4));
  const punto = (k: number, subida: number) => {
    const x = lerp(x0, x1, k);
    const y = yBase - alto * subida * Math.pow(k, 0.86) * crece;
    return { x, y };
  };
  const linea = (subida: number) =>
    Array.from({ length: 40 }, (_, i) => punto(i / 39, subida))
      .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" ");
  const sello = aparece(frame, 96, 12);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.5} focoX={540} tono="rojo" suelo={1660} />
      <Titulo top={168} tam={116}>
        MÁS GANAS,
        <br />
        <span style={{ color: COL.rojo }}>MÁS GASTAS.</span>
      </Titulo>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="loopOro" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a8762a" />
            <stop offset="100%" stopColor={COL.oroClaro} />
          </linearGradient>
        </defs>
        <line x1={x0} y1={yBase} x2={x1} y2={yBase} stroke={COL.linea} strokeWidth={2} />
        <polyline points={linea(1.0)} fill="none" stroke="url(#loopOro)" strokeWidth={9} strokeLinecap="round" />
        <polyline points={linea(0.86)} fill="none" stroke={COL.rojo} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
        <circle cx={x1} cy={yBase - alto * crece} r={13} fill={COL.oroClaro} />
        <circle cx={x1} cy={yBase - alto * 0.86 * crece} r={13} fill={COL.rojo} />
      </svg>

      <div style={{ position: "absolute", left: 148, top: 690, fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: COL.oro }}>
        INGRESOS
      </div>
      <div style={{ position: "absolute", left: 148, top: 760, fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 30, letterSpacing: 3, color: COL.rojo }}>
        GASTOS
      </div>

      <div
        style={{
          position: "absolute",
          left: 190,
          top: 1230,
          width: 700,
          padding: "18px 28px",
          borderRadius: 20,
          border: `3px solid ${COL.rojo}`,
          background: "rgba(20,9,9,0.8)",
          textAlign: "center",
          opacity: sello.op,
          transform: `rotate(-4deg) scale(${0.92 + sello.esc * 0.08})`,
        }}
      >
        <span style={{ fontFamily: FUENTE_TITULO, fontSize: 72, letterSpacing: 5, color: COL.rojo }}>
          CARRERA SIN SALIDA
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1390,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 800,
          fontSize: 32,
          letterSpacing: 2,
          color: COL.gris,
          opacity: aparece(frame, 120, 14).op,
        }}
      >
        El bucle no se rompe solo.
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 07 · Tu factura más importante                                      */
/* ------------------------------------------------------------------ */

const S07Factura: React.FC = () => {
  const { frame, t } = useTiempo();
  const card = aparece(frame, 8, 16);
  const sello = aparece(frame, 52, 10);
  const brillo = 0.5 + 0.5 * Math.sin(t * 2.4);

  const fila = (k: string, v: string, oro = false) => (
    <div
      key={k}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "20px 0",
        borderBottom: `1px solid ${COL.linea}`,
      }}
    >
      <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: COL.gris }}>{k}</span>
      <span
        style={{
          fontFamily: FUENTE_TITULO,
          fontSize: oro ? 62 : 48,
          letterSpacing: 1.5,
          color: oro ? COL.oro : COL.marfil,
        }}
      >
        {v}
      </span>
    </div>
  );

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.9} focoX={540} tono="oro" rayos={0.55} suelo={1700} />
      <Titulo top={172} tam={108}>
        TU FACTURA
        <br />
        <Oro>MÁS IMPORTANTE</Oro>
      </Titulo>

      <div
        style={{
          position: "absolute",
          left: 138,
          top: 470,
          width: 804,
          padding: "34px 40px 26px",
          borderRadius: 26,
          border: `2px solid ${COL.lineaOro}`,
          background: "linear-gradient(165deg, rgba(42,32,15,0.96), rgba(15,13,10,0.97))",
          boxShadow: `0 24px 70px rgba(0,0,0,0.6), 0 0 ${40 + 30 * brillo}px rgba(242,181,68,0.18)`,
          opacity: card.op,
          transform: `translateY(${card.dy}px) scale(${card.esc})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 24, letterSpacing: 4, color: COL.oro }}>
            FACTURA Nº 001
          </span>
          <Icono tipo="escudo" size={54} color={COL.oro} />
        </div>
        <div style={{ marginTop: 14, height: 3, background: "linear-gradient(90deg,rgba(242,181,68,0.9),rgba(242,181,68,0))" }} />
        {fila("CLIENTE", "TÚ")}
        {fila("SERVICIO", "TU FUTURO")}
        {fila("PRIORIDAD", "01", true)}
        <div
          style={{
            marginTop: 22,
            padding: "20px 24px",
            borderRadius: 16,
            background: "rgba(242,181,68,0.10)",
            border: `1.5px solid ${COL.lineaOro}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 26, letterSpacing: 3, color: COL.marfilSuave }}>
            SE PAGA ANTES QUE NADA
          </span>
          <span style={{ fontFamily: FUENTE_TITULO, fontSize: 54, color: COL.oro }}>10%</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 168,
          top: 1072,
          width: 744,
          padding: "24px 30px",
          border: `7px solid ${COL.oro}`,
          borderRadius: 18,
          background: "rgba(12,10,7,0.86)",
          textAlign: "center",
          opacity: sello.op,
          transform: `rotate(-7deg) scale(${0.9 + sello.esc * 0.1})`,
          boxShadow: `0 0 ${30 + 24 * brillo}px rgba(242,181,68,0.35)`,
        }}
      >
        <div style={{ fontFamily: FUENTE_TITULO, fontSize: 82, lineHeight: 0.95, letterSpacing: 4, color: COL.oro }}>
          PÁGATE
          <br />
          PRIMERO
        </div>
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 08 · El sistema                                                     */
/* ------------------------------------------------------------------ */

const S08Sistema: React.FC = () => {
  const { frame, t } = useTiempo();
  const pasos = [
    { n: "01", t: "SEPARA EL 10%", s: "apenas cae el pago", at: 8 },
    { n: "02", t: "PAGA LO BÁSICO", s: "casa, comida, servicios", at: 26 },
    { n: "03", t: "DISFRUTA EL RESTO", s: "sin culpa y sin deudas", at: 44 },
  ];
  const x = lerp(120, 900, easeOut(tramo(t, 0.3, 4.3)));

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.65} focoX={540} suelo={1546} />
      <Titulo top={172} tam={110}>
        EL <Oro>SISTEMA</Oro>
      </Titulo>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 900,
          fontSize: 28,
          letterSpacing: 8,
          color: COL.gris,
          opacity: aparece(frame, 10, 12).op,
        }}
      >
        TRES PASOS · CADA PAGO
      </div>

      {pasos.map((p, i) => {
        const a = aparece(frame, p.at, 14);
        return (
          <div
            key={p.n}
            style={{
              position: "absolute",
              left: 112,
              top: 430 + i * 250,
              width: 856,
              padding: "26px 30px",
              display: "flex",
              alignItems: "center",
              gap: 26,
              borderRadius: 22,
              border: `1.5px solid ${i === 2 ? COL.lineaOro : COL.linea}`,
              background: i === 2 ? "rgba(36,28,14,0.72)" : "rgba(14,16,22,0.78)",
              opacity: a.op,
              transform: `translateY(${a.dy}px)`,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 22,
                border: `2px solid ${COL.oro}`,
                background: "rgba(242,181,68,0.10)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FUENTE_TITULO,
                fontSize: 58,
                color: COL.oro,
                flexShrink: 0,
              }}
            >
              {p.n}
            </div>
            <div>
              <div style={{ fontFamily: FUENTE_TITULO, fontSize: 66, lineHeight: 1, letterSpacing: 2, color: COL.marfil }}>
                {p.t}
              </div>
              <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 700, fontSize: 28, color: COL.marfilSuave, marginTop: 4 }}>
                {p.s}
              </div>
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 1542,
          height: 2,
          background: "linear-gradient(90deg, rgba(244,240,228,0), rgba(244,240,228,0.35), rgba(244,240,228,0))",
        }}
      />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <Stickman2D x={x} y={1544} alto={386} pose="walk" fase={t * 10} mirando={1} brillo={0.8} />
      </svg>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 09 · La regla del 10 %                                              */
/* ------------------------------------------------------------------ */

const S09Regla: React.FC = () => {
  const { frame, t } = useTiempo();
  const llena = tramo(t, 0.5, 2.4);
  const a = aparece(frame, 6, 14);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.85} focoX={420} tono="oro" suelo={1640} />
      <Titulo top={168} tam={136}>
        SEPARA EL <Oro>10%</Oro>
      </Titulo>
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 900,
          fontSize: 28,
          letterSpacing: 5,
          color: COL.marfilSuave,
          opacity: a.op,
        }}
      >
        ANTES DE GASTAR UN SOLO CENTAVO
      </div>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <Anillo cx={392} cy={920} r={214} grosor={34} fraccion={0.1} brillo={1.2} />
        <path
          d="M 620 900 C 700 900, 700 960, 762 960"
          fill="none"
          stroke={COL.oro}
          strokeWidth={5}
          strokeDasharray="14 12"
          opacity={llena}
        />
        <path d="M 748 944 L 772 960 L 748 976" fill="none" stroke={COL.oro} strokeWidth={6} strokeLinecap="round" opacity={llena} />
      </svg>

      <div
        style={{
          position: "absolute",
          left: 130,
          top: 830,
          width: 524,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 120,
          lineHeight: 1,
          color: COL.marfil,
        }}
      >
        $100
      </div>
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 952,
          width: 524,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 800,
          fontSize: 30,
          letterSpacing: 4,
          color: COL.oro,
        }}
      >
        DE CADA $1.000
      </div>

      <Frasco x={800} y={790} w={190} h={300} nivel={0.15 + 0.7 * llena} id="frasco-regla" />

      <div
        style={{
          position: "absolute",
          left: 150,
          top: 1230,
          width: 780,
          padding: "22px 30px",
          borderRadius: 20,
          border: `1.5px solid ${COL.lineaOro}`,
          background: "rgba(30,24,12,0.8)",
          display: "flex",
          alignItems: "center",
          gap: 20,
          opacity: aparece(frame, 62, 14).op,
        }}
      >
        <Icono tipo="rayo" size={52} color={COL.oro} />
        <div>
          <div style={{ fontFamily: FUENTE_TITULO, fontSize: 58, lineHeight: 1, letterSpacing: 3, color: COL.oro }}>
            TRANSFERENCIA AUTOMÁTICA
          </div>
          <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 700, fontSize: 27, color: COL.marfilSuave }}>
            Sin fuerza de voluntad. Sin excusas.
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1450,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 56,
          letterSpacing: 4,
          color: COL.marfilSuave,
          opacity: aparece(frame, 90, 14).op,
        }}
      >
        EL 10 % ES TUYO. SIEMPRE.
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 10 · Fondo de libertad                                              */
/* ------------------------------------------------------------------ */

const S10Fondo: React.FC = () => {
  const { frame, t } = useTiempo();
  const nivel = lerp(0.06, 0.88, easeOut(tramo(t, 0.4, 4.6)));
  const badge = aparece(frame, 96, 14);
  const chispas = Array.from({ length: 14 }, (_, i) => {
    const at = 1.4 + i * 0.22;
    const p = clamp((t - at) / 0.9, 0, 1);
    return {
      x: 540 + (hash(i * 3.7) - 0.5) * 420,
      y: 1010 - p * 260 - hash(i * 9.1) * 120,
      op: p > 0 && p < 1 ? Math.sin(p * Math.PI) * 0.85 : 0,
      s: 6 + hash(i * 5.3) * 8,
    };
  });

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.9} focoX={540} tono="oro" rayos={0.35} suelo={1660} />
      <Titulo top={166} tam={104}>
        TU FONDO
        <br />
        <Oro>DE LIBERTAD</Oro>
      </Titulo>

      <Frasco x={390} y={650} w={300} h={440} nivel={nivel} id="frasco-libertad" etiqueta="LIBERTAD" />

      {[0, 1, 2, 3].map((i) => {
        const p = (t * 0.62 + i / 4) % 1;
        return (
          <MonedaDiv
            key={i}
            x={540 + Math.sin(p * 5.4 + i * 2) * 26}
            y={lerp(500, 690, p)}
            size={50}
            op={Math.min(1, Math.sin(p * Math.PI) * 2)}
            giro={t * 9 + i}
          />
        );
      })}

      {chispas.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.x,
            top: c.y,
            width: c.s,
            height: c.s,
            borderRadius: "50%",
            background: COL.oroClaro,
            opacity: c.op,
            boxShadow: "0 0 14px rgba(255,217,138,0.9)",
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          left: 120,
          top: 1220,
          width: 840,
          textAlign: "center",
          opacity: aparece(frame, 30, 14).op,
        }}
      >
        <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: COL.gris }}>
          NO ES PARA VACACIONES NI EMERGENCIAS
        </div>
        <div style={{ fontFamily: FUENTE_TITULO, fontSize: 76, letterSpacing: 2, color: COL.marfil, marginTop: 6 }}>
          ES PODER DECIR <span style={{ color: COL.oro }}>NO</span>
        </div>
      </div>

      <div style={{ position: "absolute", top: 1400, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            padding: "16px 34px",
            borderRadius: 999,
            border: `2px solid ${COL.oro}`,
            background: "rgba(30,24,12,0.85)",
            opacity: badge.op,
            transform: `translateY(${badge.dy}px)`,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <span style={{ fontFamily: FUENTE_TITULO, fontSize: 64, color: COL.oro, lineHeight: 1 }}>5%</span>
          <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 26, letterSpacing: 2, color: COL.marfil }}>
            SI EL 10 % NO ALCANZA, EMPIEZA AQUÍ
          </span>
        </div>
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 11 · Primero lo básico                                              */
/* ------------------------------------------------------------------ */

const S11Basicos: React.FC = () => {
  const { frame, t } = useTiempo();
  const filas = [
    { icono: "casa" as const, texto: "CASA" },
    { icono: "sobre" as const, texto: "COMIDA" },
    { icono: "rayo" as const, texto: "SERVICIOS" },
    { icono: "flecha" as const, texto: "TRANSPORTE" },
  ];
  const final = aparece(frame, 80, 14);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.6} focoX={540} suelo={1700} />
      <Titulo top={166} tam={110}>
        PRIMERO LO <Oro>BÁSICO</Oro>
      </Titulo>

      <Tarjeta style={{ position: "absolute", left: 120, top: 360, width: 840, padding: "12px 34px" }}>
        {filas.map((f, i) => {
          const hecho = t > 0.7 + i * 0.52;
          const pop = ease.outBack(clamp((t - (0.7 + i * 0.52)) / 0.32, 0, 1));
          return (
            <div
              key={f.texto}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "22px 0",
                borderBottom: i < filas.length - 1 ? `1px solid ${COL.linea}` : "none",
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  border: `2px solid ${hecho ? COL.oro : "rgba(244,240,228,0.22)"}`,
                  background: hecho ? "rgba(242,181,68,0.14)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${hecho ? 0.9 + 0.1 * pop : 1})`,
                }}
              >
                <Icono tipo="check" size={42} color={hecho ? COL.oro : "rgba(244,240,228,0.25)"} />
              </div>
              <Icono tipo={f.icono} size={48} color={COL.marfilSuave} />
              <span
                style={{
                  fontFamily: FUENTE_TITULO,
                  fontSize: 62,
                  letterSpacing: 3,
                  color: hecho ? COL.marfil : COL.gris,
                  flex: 1,
                }}
              >
                {f.texto}
              </span>
              <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: COL.gris }}>
                {hecho ? "LISTO" : "…"}
              </span>
            </div>
          );
        })}
      </Tarjeta>

      <div
        style={{
          position: "absolute",
          top: 924,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 800,
          fontSize: 32,
          letterSpacing: 3,
          color: COL.marfilSuave,
          opacity: aparece(frame, 52, 14).op,
        }}
      >
        Y SOLO CON LO QUE QUEDA…
      </div>

      <div
        style={{
          position: "absolute",
          left: 150,
          top: 992,
          width: 780,
          padding: "34px 30px",
          borderRadius: 24,
          border: `2px solid ${COL.oro}`,
          background: "linear-gradient(160deg, rgba(44,34,16,0.92), rgba(16,14,10,0.95))",
          textAlign: "center",
          opacity: final.op,
          transform: `translateY(${final.dy}px) scale(${final.esc})`,
          boxShadow: "0 0 50px rgba(242,181,68,0.18)",
        }}
      >
        <div style={{ fontFamily: FUENTE_TITULO, fontSize: 92, lineHeight: 0.95, letterSpacing: 2, color: COL.oro }}>
          DISFRUTA
          <br />
          SIN CULPA
        </div>
        <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 28, color: COL.marfilSuave, marginTop: 12 }}>
          El gusto no compite con tu futuro.
        </div>
      </div>

      {[0, 1].map((i) => (
        <MonedaDiv
          key={i}
          x={i === 0 ? 84 : 996}
          y={1150 + Math.sin(t * 2 + i * 1.4) * 12}
          size={56}
          giro={t * 4 + i}
          op={final.op}
        />
      ))}
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 12 · El corte del 10 %                                              */
/* ------------------------------------------------------------------ */

const S12Corte: React.FC = () => {
  const { frame, t } = useTiempo();
  const base = 1290;
  const altoMax = 620;
  const crece = easeOut(tramo(t, 0.4, 1.6));
  const altoA = altoMax * crece;
  const altoB = altoMax * 0.9 * crece;
  const etiqueta = aparece(frame, 84, 14);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.55} focoX={540} tono="rojo" suelo={1700} />
      <Titulo top={166} tam={100}>
        SI TE BAJAN EL SUELDO
        <br />
        UN <span style={{ color: COL.rojo }}>10 %</span>
      </Titulo>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <line x1={180} y1={base} x2={900} y2={base} stroke={COL.linea} strokeWidth={3} />
        <line
          x1={210}
          y1={base - altoMax}
          x2={870}
          y2={base - altoMax}
          stroke={COL.oro}
          strokeWidth={3}
          strokeDasharray="12 10"
          opacity={0.65}
        />
        <rect x={300} y={base - altoA} width={180} height={altoA} rx={12} fill="url(#barraOro)" />
        <rect x={620} y={base - altoB} width={180} height={altoB} rx={12} fill="url(#barraRoja)" />
        <defs>
          <linearGradient id="barraOro" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe6a6" />
            <stop offset="100%" stopColor="#a8762a" />
          </linearGradient>
          <linearGradient id="barraRoja" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff9d94" />
            <stop offset="100%" stopColor="#8c2f2a" />
          </linearGradient>
        </defs>
      </svg>

      <div style={{ position: "absolute", left: 300, top: base - altoMax - 92, width: 180, textAlign: "center", fontFamily: FUENTE_TITULO, fontSize: 54, color: COL.oro }}>
        100%
      </div>
      <div style={{ position: "absolute", left: 620, top: base - altoMax - 92, width: 180, textAlign: "center", fontFamily: FUENTE_TITULO, fontSize: 54, color: COL.rojo }}>
        90%
      </div>
      <div style={{ position: "absolute", left: 300, top: base + 24, width: 180, textAlign: "center", fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 28, letterSpacing: 3, color: COL.marfil }}>
        SUELDO
      </div>
      <div style={{ position: "absolute", left: 620, top: base + 24, width: 180, textAlign: "center", fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 28, letterSpacing: 3, color: COL.rojo }}>
        −10 %
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 404,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 800,
          fontSize: 28,
          letterSpacing: 4,
          color: COL.oro,
          opacity: aparece(frame, 30, 12).op,
        }}
      >
        MISMO NIVEL DE VIDA
      </div>

      <div
        style={{
          position: "absolute",
          left: 140,
          top: 1390,
          width: 800,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 82,
          letterSpacing: 3,
          color: COL.oro,
          opacity: etiqueta.op,
          transform: `translateY(${etiqueta.dy}px)`,
        }}
      >
        HAZLO HOY, PERO A TU FAVOR
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 13 · Patrimonio                                                     */
/* ------------------------------------------------------------------ */

const S13Patrimonio: React.FC = () => {
  const { frame, t } = useTiempo();
  const x0 = 140;
  const x1 = 940;
  const yBase = 1230;
  const yTop = 560;
  const prog = easeOut(tramo(t, 0.3, 4.6));
  const vals = [0.02, 0.1, 0.17, 0.25, 0.33, 0.41, 0.5, 0.59, 0.69, 0.8, 0.9, 1];
  const puntos = vals.map((v, i) => ({
    x: lerp(x0, x1, i / (vals.length - 1)),
    y: lerp(yBase, yTop, v),
  }));
  const linea = puntos.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${x0},${yBase} ${linea} ${x1},${yBase}`;
  const avance = x0 + (x1 - x0) * prog;
  const final = aparece(frame, 108, 14);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.75} focoX={540} tono="oro" rayos={0.25} suelo={1660} />
      <Titulo top={164} tam={110}>
        CRECE EN <Oro>SILENCIO</Oro>
      </Titulo>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="areaPat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(242,181,68,0.42)" />
            <stop offset="100%" stopColor="rgba(242,181,68,0)" />
          </linearGradient>
          <clipPath id="clipPat">
            <rect x={x0 - 20} y={yTop - 60} width={avance - x0 + 20} height={yBase - yTop + 80} />
          </clipPath>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <line
            key={g}
            x1={x0}
            y1={lerp(yBase, yTop, g)}
            x2={x1}
            y2={lerp(yBase, yTop, g)}
            stroke={COL.linea}
            strokeWidth={1.5}
          />
        ))}
        <line x1={x0} y1={yBase} x2={x1} y2={yBase} stroke="rgba(244,240,228,0.3)" strokeWidth={2} />

        <polygon points={area} fill="url(#areaPat)" clipPath="url(#clipPat)" />
        <polyline
          points={linea}
          fill="none"
          stroke={COL.oro}
          strokeWidth={9}
          strokeLinejoin="round"
          strokeLinecap="round"
          clipPath="url(#clipPat)"
        />

        {puntos.map((p, i) => {
          const on = p.x <= avance + 2;
          return (
            <g key={i} opacity={on ? 1 : 0}>
              <circle cx={p.x} cy={p.y} r={11} fill={COL.fondo} stroke={COL.oroClaro} strokeWidth={4} />
              {i % 2 === 0 && (
                <text
                  x={p.x}
                  y={yBase + 44}
                  textAnchor="middle"
                  fontFamily={FUENTE_CUERPO}
                  fontWeight={800}
                  fontSize={22}
                  fill={COL.gris}
                >
                  M{i + 1}
                </text>
              )}
            </g>
          );
        })}

        <circle cx={avance} cy={lerp(yBase, yTop, prog * prog)} r={20} fill={COL.oroClaro} opacity={0.35} />
      </svg>

      <div
        style={{
          position: "absolute",
          left: 140,
          top: 470,
          padding: "14px 26px",
          borderRadius: 16,
          border: `1.5px solid ${COL.lineaOro}`,
          background: "rgba(30,24,12,0.82)",
          opacity: final.op,
        }}
      >
        <span style={{ fontFamily: FUENTE_TITULO, fontSize: 52, color: COL.oro }}>+ 1 % CADA MES</span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1340,
          left: 0,
          width: 1080,
          textAlign: "center",
          opacity: final.op,
          transform: `translateY(${final.dy}px)`,
        }}
      >
        <div style={{ fontFamily: FUENTE_TITULO, fontSize: 88, letterSpacing: 2, color: COL.marfil }}>
          MES TRAS MES
        </div>
        <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: COL.marfilSuave, marginTop: 4 }}>
          sin depender de la fuerza de voluntad
        </div>
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 14 · Cierre                                                         */
/* ------------------------------------------------------------------ */

const S14Cierre: React.FC = () => {
  const { frame, t } = useTiempo();
  const x = lerp(210, 620, easeOut(tramo(t, 0.2, 4.4)));
  const cambio = tramo(t, 1.9, 2.5);
  const luz = 0.55 + 0.25 * Math.sin(t * 2.2);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={0.9} focoX={760} tono="oro" rayos={0.3 + 0.2 * cambio} suelo={1500} />

      <div
        style={{
          position: "absolute",
          left: 700,
          top: 700,
          width: 200,
          height: 800,
          borderRadius: 100,
          background: `radial-gradient(ellipse at 50% 50%, rgba(255,235,190,${0.55 * luz}) 0%, rgba(255,214,140,${0.25 * luz}) 45%, rgba(255,200,110,0) 72%)`,
          filter: "blur(14px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 742,
          top: 760,
          width: 116,
          height: 740,
          borderRadius: 60,
          border: `4px solid rgba(255,230,175,${0.65 + 0.2 * luz})`,
          background: "linear-gradient(180deg, rgba(255,246,220,0.85), rgba(255,214,140,0.35))",
          boxShadow: `0 0 ${70 + 40 * luz}px rgba(255,220,150,0.55)`,
        }}
      />

      {cambio < 0.999 && (
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 96,
          lineHeight: 1,
          color: COL.marfil,
          opacity: 1 - cambio,
          transform: `translateY(${-30 * cambio}px)`,
        }}
      >
        LA MOTIVACIÓN
        <br />
        DURA UN DÍA.
      </div>
      )}
      {cambio > 0.001 && (
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 96,
          lineHeight: 1,
          color: COL.oro,
          opacity: cambio,
          transform: `translateY(${(1 - cambio) * 30}px)`,
          textShadow: "0 0 60px rgba(242,181,68,0.4)",
        }}
      >
        UN SISTEMA
        <br />
        TE CAMBIA LA VIDA.
      </div>
      )}

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <Stickman2D x={x} y={1500} alto={540} pose="walk" fase={t * 9} mirando={1} brillo={1.2} />
      </svg>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* 15 · Cierre de marca                                                */
/* ------------------------------------------------------------------ */

const S15Final: React.FC = () => {
  const { frame, t } = useTiempo();
  const uno = aparece(frame, 10, 16);
  const linea = tramo(t, 1.1, 1.8);
  const cta = aparece(frame, 52, 14);
  const comparte = aparece(frame, 74, 14);
  const sigue = aparece(frame, 96, 14);
  const brillo = 0.5 + 0.5 * Math.sin(t * 1.8);

  return (
    <Escena>
      <Fondo frame={frame} focoFuerza={1} focoX={540} tono="oro" rayos={0.55} suelo={1900} />

      <div
        style={{
          position: "absolute",
          top: 210,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 360,
          lineHeight: 0.86,
          letterSpacing: 4,
          background: "linear-gradient(180deg,#fff4d2 0%,#f2b544 52%,#a8762a 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          opacity: uno.op,
          transform: `scale(${0.82 + 0.18 * uno.esc})`,
          filter: `drop-shadow(0 0 ${40 + 26 * brillo}px rgba(242,181,68,0.35))`,
        }}
      >
        1%
      </div>

      <div
        style={{
          position: "absolute",
          top: 560,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 104,
          lineHeight: 1,
          letterSpacing: 3,
          color: COL.marfil,
          opacity: uno.op,
          transform: `translateY(${uno.dy}px)`,
        }}
      >
        MÁS EXITOSO
      </div>
      <div
        style={{
          position: "absolute",
          top: 664,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 104,
          lineHeight: 1,
          letterSpacing: 3,
          color: COL.oro,
          opacity: uno.op,
          transform: `translateY(${uno.dy}px)`,
        }}
      >
        CADA DÍA
      </div>

      <div
        style={{
          position: "absolute",
          left: 540 - 320 * linea,
          top: 810,
          width: 640 * linea,
          height: 3,
          background: "linear-gradient(90deg, rgba(242,181,68,0), #f2b544, rgba(242,181,68,0))",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 130,
          top: 900,
          width: 820,
          padding: "34px 30px",
          borderRadius: 26,
          border: `2px solid ${COL.lineaOro}`,
          background: "linear-gradient(165deg, rgba(40,32,16,0.9), rgba(14,13,10,0.94))",
          textAlign: "center",
          opacity: cta.op,
          transform: `translateY(${cta.dy}px) scale(${cta.esc})`,
          boxShadow: `0 0 ${44 + 24 * brillo}px rgba(242,181,68,0.16)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <Icono tipo="bolsa" size={54} color={COL.oro} />
          <span style={{ fontFamily: FUENTE_TITULO, fontSize: 78, letterSpacing: 2, color: COL.marfil }}>
            GUARDA ESTE VIDEO
          </span>
        </div>
        <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 27, color: COL.marfilSuave, marginTop: 8 }}>
          Para tu próximo pago. Para tu próximo yo.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1140,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_TITULO,
          fontSize: 58,
          letterSpacing: 3,
          color: COL.marfil,
          opacity: comparte.op,
          transform: `translateY(${comparte.dy}px)`,
        }}
      >
        COMPÁRTELO CON ALGUIEN QUE LO NECESITE
      </div>

      <div style={{ position: "absolute", top: 1260, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            padding: "18px 46px",
            borderRadius: 999,
            background: "linear-gradient(180deg,#ffe6a6,#f2b544)",
            color: "#241a08",
            fontFamily: FUENTE_TITULO,
            fontSize: 62,
            letterSpacing: 4,
            opacity: sigue.op,
            transform: `scale(${0.94 + 0.06 * sigue.esc})`,
            boxShadow: "0 12px 40px rgba(242,181,68,0.35)",
          }}
        >
          SÍGUEME
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 170,
          left: 0,
          width: 1080,
          textAlign: "center",
          fontFamily: FUENTE_CUERPO,
          fontWeight: 900,
          fontSize: 26,
          letterSpacing: 8,
          color: "rgba(244,240,228,0.45)",
        }}
      >
        VIDEOS DE MOTIVACIÓN
      </div>
    </Escena>
  );
};

/* ------------------------------------------------------------------ */
/* Selector                                                            */
/* ------------------------------------------------------------------ */

const MAPA: Record<ShotRegla["tipo"], React.FC> = {
  gancho: S01Gancho,
  gancho2: S02Gancho2,
  problema: S03Problema,
  gastos: S04Gastos,
  problema2: S05Problema2,
  loop: S06Loop,
  factura: S07Factura,
  sistema: S08Sistema,
  regla: S09Regla,
  fondo: S10Fondo,
  basicos: S11Basicos,
  corte: S12Corte,
  patrimonio: S13Patrimonio,
  cierre: S14Cierre,
  final: S15Final,
};

export const EscenaRegla: React.FC<{ shot: ShotRegla }> = ({ shot }) => {
  const Comp = MAPA[shot.tipo] ?? S01Gancho;
  return <Comp />;
};

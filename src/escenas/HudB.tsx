import React from "react";
import type { Ctx } from "./base3d";
import {
  C,
  FUENTE_CUERPO,
  FUENTE_TITULO,
  clamp,
  ease,
  gradOro,
  gradRojo,
  lerp,
  popT,
  seg,
} from "../theme";
import {
  ACENTO,
  Barra,
  CheckCirculo,
  Cifra,
  Pildora,
  SobreTitulo,
  Tarjeta,
  TituloLinea,
  TituloPop,
  aparecer,
} from "./HudComun";

const CENTRO: React.CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
};

// ---------------------------------------------------------------------------
// s09 · LISTO (la puerta dorada, aún cerrada)
// ---------------------------------------------------------------------------
export const HudListo: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const pulso = 0.55 + 0.45 * Math.abs(Math.sin(t * 4.4));
  const cardIn = ease.outQuint(seg(t, 0.16, 0.58));
  return (
    <>
      <div style={{ ...CENTRO, top: 108, alignItems: "flex-start", left: 66, right: "auto", ...aparecer(t, 0.02, 0.3, 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 34, height: 2, background: "rgba(255,194,74,0.8)" }} />
          <SobreTitulo size={28} tracking={6} color={C.gold}>
            Antes de empezar
          </SobreTitulo>
        </div>
      </div>

      <div style={{ position: "absolute", left: 62, top: 160 }}>
        <TituloLinea text="SINTIÉNDOTE" t={t} at={0.03} dur={0.34} size={140} color={C.ink} />
        <TituloLinea text="LISTO…" t={t} at={0.12} dur={0.34} size={140} color={C.ink} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 436,
          width: 596,
          height: 248,
          opacity: clamp(seg(t, 0.16, 0.34), 0, 1),
          transform: `translateY(${(1 - cardIn) * 24}px)`,
        }}
      >
        <Tarjeta
          radio={32}
          borde="rgba(255,92,82,0.48)"
          glow="rgba(255,92,82,0.12)"
          fondo="linear-gradient(150deg, rgba(42,24,27,0.94) 0%, rgba(18,15,21,0.92) 60%, rgba(11,13,19,0.9) 100%)"
          style={{ position: "absolute", inset: 0, padding: "22px 28px" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <SobreTitulo size={24} tracking={4} color="rgba(247,242,232,0.66)" peso={800}>
              Nivel de listo
            </SobreTitulo>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                fontFamily: FUENTE_CUERPO,
                fontWeight: 900,
                fontSize: 21,
                letterSpacing: 2,
                color: C.red,
                padding: "8px 14px",
                borderRadius: 99,
                background: "rgba(255,92,82,0.14)",
                border: "1.5px solid rgba(255,92,82,0.55)",
              }}
            >
              <span style={{ width: 9, height: 9, borderRadius: 99, background: C.red, opacity: pulso, boxShadow: "0 0 10px rgba(255,92,82,0.9)" }} />
              ATASCADO
            </div>
          </div>

          <div style={{ position: "absolute", left: 28, top: 62, display: "flex", alignItems: "baseline", gap: 6 }}>
            <Cifra size={132} color="rojo">23</Cifra>
            <Cifra size={62} color="rgba(255,179,173,0.78)">%</Cifra>
          </div>
          <div style={{ position: "absolute", right: 30, top: 88, textAlign: "right" }}>
            <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 23, lineHeight: 1.28, color: "rgba(247,242,232,0.52)" }}>
              Esperando la señal
              <br />
              perfecta…
            </div>
          </div>

          <div style={{ position: "absolute", left: 28, right: 28, top: 176 }}>
            <Barra valor={0.23} alto={20} color="#ffb3ad" colorFin="#e0362c" glow="rgba(255,92,82,0.45)" fondo="rgba(255,255,255,0.07)" />
          </div>
          <div style={{ position: "absolute", left: 28, right: 28, top: 208, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 21, letterSpacing: 2.4, color: "rgba(255,179,173,0.72)" }}>
              SEÑAL PERFECTA: NO ENCONTRADA
            </span>
            <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 21, letterSpacing: 1.5, color: "rgba(247,242,232,0.35)" }}>
              0 / 3
            </span>
          </div>
        </Tarjeta>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s10 · EMPEZAR (la puerta se abre al caminar)
// ---------------------------------------------------------------------------
export const HudEmpezar: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const pct = Math.round(100 * ease.outCubic(seg(t, 0.1, 0.58)));
  const lleno = ease.outCubic(seg(t, 0.1, 0.58));
  const check = seg(t, 0.56, 0.74);
  const cardIn = ease.outQuint(seg(t, 0.08, 0.46));
  const pulso = 0.6 + 0.4 * Math.abs(Math.sin(t * 3.8));
  return (
    <>
      <div style={{ ...CENTRO, top: 108, alignItems: "flex-start", left: 66, right: "auto", ...aparecer(t, 0.02, 0.28, 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 34, height: 2, background: "rgba(255,194,74,0.8)" }} />
          <SobreTitulo size={28} tracking={6} color={C.gold}>
            Después de empezar
          </SobreTitulo>
        </div>
      </div>

      <div style={{ position: "absolute", left: 62, top: 158 }}>
        <TituloLinea text="ACCIÓN" t={t} at={0.03} dur={0.34} size={176} color="oro" />
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 360,
          width: 620,
          height: 238,
          opacity: clamp(seg(t, 0.08, 0.24), 0, 1),
          transform: `translateY(${(1 - cardIn) * 24}px)`,
        }}
      >
        <Tarjeta
          radio={32}
          borde="rgba(255,194,74,0.72)"
          glow="rgba(255,194,74,0.22)"
          fondo="linear-gradient(150deg, rgba(46,37,21,0.94) 0%, rgba(23,20,15,0.92) 60%, rgba(11,13,19,0.9) 100%)"
          style={{ position: "absolute", inset: 0, padding: "22px 28px" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <SobreTitulo size={24} tracking={4} color="rgba(247,242,232,0.68)" peso={800}>
              Nivel de acción
            </SobreTitulo>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                fontFamily: FUENTE_CUERPO,
                fontWeight: 900,
                fontSize: 21,
                letterSpacing: 2,
                color: ACENTO.oro.tenue,
                padding: "8px 14px",
                borderRadius: 99,
                background: "rgba(255,194,74,0.15)",
                border: "1.5px solid rgba(255,194,74,0.6)",
              }}
            >
              <span style={{ width: 9, height: 9, borderRadius: 99, background: C.gold, opacity: pulso, boxShadow: "0 0 10px rgba(255,194,74,0.9)" }} />
              EN MARCHA
            </div>
          </div>

          <div style={{ position: "absolute", left: 28, top: 60, display: "flex", alignItems: "baseline", gap: 6 }}>
            <Cifra size={132} color="oro" style={{ width: 242 }}>{String(pct).padStart(3, "0")}</Cifra>
            <Cifra size={62} color="rgba(255,230,166,0.82)">%</Cifra>
          </div>
          <div style={{ position: "absolute", right: 28, top: 80 }}>
            <CheckCirculo done={check} size={62} color={C.gold} fondo="#17130c" />
          </div>

          <div style={{ position: "absolute", left: 28, right: 28, top: 166 }}>
            <Barra valor={lleno} alto={20} color="#ffe6a6" colorFin="#ffb13a" glow="rgba(255,194,74,0.6)" fondo="rgba(255,255,255,0.07)" />
          </div>
          <div style={{ position: "absolute", left: 28, right: 28, top: 198, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 22, letterSpacing: 1.6, color: "rgba(255,230,166,0.8)" }}>
              ESTAR LISTO SE HACE CAMINANDO
            </span>
            <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 22, color: C.gold }}>3 / 3</span>
          </div>
        </Tarjeta>
      </div>

      <div style={{ position: "absolute", left: 64, top: 626, ...aparecer(t, 0.34, 0.34, 14) }}>
        <Pildora size={25} color={ACENTO.oro.tenue} bg="rgba(12,13,19,0.62)" borde="rgba(255,194,74,0.38)" icono={<span style={{ color: C.gold, fontSize: 26 }}>→</span>} style={{ letterSpacing: 2.6 }}>
          LA PUERTA SE ABRE AL CAMINAR
        </Pildora>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s11–s13 · PASO (reloj, libro, teléfono)
// ---------------------------------------------------------------------------
const PASOS = [
  {
    titulo: "5 MINUTOS",
    pie: "Solo cinco. Nada más.",
    acento: ACENTO.oro,
    grad: gradOro,
    chip: "SÍ, ASÍ DE PEQUEÑO",
  },
  {
    titulo: "1 PÁGINA",
    pie: "Una hoja es suficiente.",
    acento: ACENTO.azul,
    grad: "linear-gradient(180deg, #eaf1ff 0%, #a3c4ff 46%, #5d86e2 100%)",
    chip: "SÍ, ASÍ DE PEQUEÑO",
  },
  {
    titulo: "1 LLAMADA",
    pie: "Un «hola» puede cambiarlo todo.",
    acento: ACENTO.teal,
    grad: "linear-gradient(180deg, #e4fffa 0%, #86efdd 46%, #2eb7a3 100%)",
    chip: "SÍ, ASÍ DE PEQUEÑO",
  },
];

export const HudPaso: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, shot } = c;
  const idx = Math.max(0, Math.min(2, shot.indice ?? 0));
  const info = PASOS[idx];
  const linea = seg(t, 0.06, 0.34);
  const chipIn = popT(t, 0.24, 0.32);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 120,
          width: 800,
          height: 320,
          background: `radial-gradient(ellipse at 50% 50%, rgba(${info.acento.rgb},0.2) 0%, rgba(${info.acento.rgb},0) 68%)`,
          opacity: seg(t, 0.02, 0.28),
          pointerEvents: "none",
        }}
      />

      <div style={{ ...CENTRO, top: 122, ...aparecer(t, 0.01, 0.24, 10) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <SobreTitulo size={28} tracking={6} color={info.acento.tenue}>
            {`PRIMER PASO · ${idx + 1}/3`}
          </SobreTitulo>
          <div style={{ display: "flex", gap: 7 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: i === idx ? 30 : 10,
                  height: 10,
                  borderRadius: 99,
                  background: i === idx ? info.acento.hex : i < idx ? "rgba(247,242,232,0.45)" : "rgba(247,242,232,0.18)",
                  boxShadow: i === idx ? `0 0 14px rgba(${info.acento.rgb},0.8)` : "none",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div style={{ ...CENTRO, top: 186 }}>
        <TituloPop
          text={info.titulo}
          t={t}
          at={0.02}
          dur={0.3}
          size={190}
          gradient={info.grad}
          style={{ filter: "drop-shadow(0 12px 34px rgba(0,0,0,0.55))" }}
        />
      </div>

      <div style={{ ...CENTRO, top: 372 }}>
        <div
          style={{
            height: 5,
            width: 230 * ease.outCubic(linea),
            borderRadius: 99,
            background: info.grad,
            boxShadow: `0 0 18px rgba(${info.acento.rgb},0.65)`,
            opacity: 0.9,
          }}
        />
      </div>

      <div style={{ ...CENTRO, top: 400, opacity: clamp(chipIn * 2, 0, 1), transform: `translateY(${(1 - ease.outCubic(clamp(chipIn, 0, 1))) * 16}px)` }}>
        <Pildora size={26} color={info.acento.tenue} bg={`rgba(${info.acento.rgb},0.12)`} borde={`rgba(${info.acento.rgb},0.5)`} style={{ letterSpacing: 3, fontWeight: 900 }}>
          {info.chip}
        </Pildora>
        <div style={{ marginTop: 14, fontFamily: FUENTE_CUERPO, fontWeight: 700, fontSize: 27, color: "rgba(247,242,232,0.62)", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>
          {info.pie}
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s14 · ESCALERA · un paso pequeño, todos los días
// ---------------------------------------------------------------------------
export const HudEscalera: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, p } = c;
  const q = ease.inOut(seg(p, 0.09, 0.94)) * 6;
  const completo = q >= 4.98;
  const filaIn = ease.outQuint(seg(t, 0.16, 0.56));

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 160,
          width: 840,
          height: 300,
          background: "radial-gradient(ellipse at 50% 50%, rgba(255,170,60,0.2) 0%, rgba(255,170,60,0) 70%)",
          opacity: seg(t, 0.06, 0.4),
          pointerEvents: "none",
        }}
      />
      <div style={{ ...CENTRO, top: 108, ...aparecer(t, 0.02, 0.3, 12) }}>
        <SobreTitulo size={29} tracking={7} color={C.gold}>
          Así se construye
        </SobreTitulo>
      </div>

      <div style={{ ...CENTRO, top: 154 }}>
        <TituloLinea text="UN POCO" t={t} at={0.03} dur={0.32} size={154} color={C.ink} />
        <TituloLinea text="CADA DÍA" t={t} at={0.11} dur={0.34} size={154} color="oro" />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 446,
          display: "flex",
          justifyContent: "center",
          gap: 12,
          opacity: clamp(seg(t, 0.16, 0.34), 0, 1),
          transform: `translateY(${(1 - filaIn) * 20}px)`,
        }}
      >
        {[1, 2, 3, 4, 5].map((n) => {
          const hecho = q >= n - 0.02;
          const activo = !hecho && Math.min(6, Math.floor(q) + 1) >= n;
          const pop = hecho ? ease.outBack(seg(q, n - 0.02, n + 0.34)) : 0;
          const escala = activo ? 1 + 0.03 * Math.sin(t * 6.5) : 1 + 0.08 * Math.sin(clamp(seg(q, n - 0.02, n + 0.3), 0, 1) * Math.PI);
          return (
            <div
              key={n}
              style={{
                width: 128,
                height: 58,
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                background: hecho
                  ? "linear-gradient(180deg, #ffe6a6 0%, #ffc24a 55%, #e08a1e 100%)"
                  : activo
                    ? "rgba(34,28,17,0.92)"
                    : "rgba(18,20,28,0.68)",
                border: `2px solid ${hecho ? "rgba(255,230,166,0.9)" : activo ? "rgba(255,194,74,0.8)" : "rgba(255,255,255,0.12)"}`,
                boxShadow: hecho
                  ? "0 0 24px rgba(255,194,74,0.38), 0 8px 18px rgba(0,0,0,0.4)"
                  : activo
                    ? "0 0 26px rgba(255,194,74,0.32)"
                    : "none",
                opacity: hecho ? 1 : activo ? 1 : 0.56,
                transform: `scale(${escala})`,
              }}
            >
              <span
                style={{
                  fontFamily: FUENTE_TITULO,
                  fontSize: 40,
                  lineHeight: 0.9,
                  letterSpacing: 1.5,
                  color: hecho ? "#1a1206" : activo ? C.ink : "#9aa3b4",
                  marginTop: 3,
                }}
              >
                {`DÍA ${n}`}
              </span>
              {hecho && (
                <svg width={20} height={20} viewBox="0 0 24 24" style={{ opacity: clamp(pop * 2, 0, 1) }}>
                  <path d="M5 12.5 L10 17.5 L19 7.5" fill="none" stroke="#1a1206" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          );
        })}
        <div
          style={{
            width: 42,
            height: 58,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FUENTE_TITULO,
            fontSize: 48,
            color: completo ? C.gold : "rgba(247,242,232,0.35)",
            opacity: seg(t, 0.5, 0.8),
            textShadow: completo ? "0 0 18px rgba(255,194,74,0.6)" : "none",
          }}
        >
          …
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s15 · CAÍDA
// ---------------------------------------------------------------------------
export const HudCaida: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const pct = Math.max(0, Math.round(8 * (1 - ease.inOut(seg(t, 0.08, 0.52)))));
  const meterIn = ease.outQuint(seg(t, 0.14, 0.52));
  const temblor = Math.sin(t * 38) * 2.2 * (1 - seg(t, 0.2, 0.7));
  const lineaRoja = ease.outCubic(seg(t, 0.12, 0.5));

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 170,
          width: 920,
          height: 380,
          background: "radial-gradient(ellipse at 50% 50%, rgba(255,60,46,0.25) 0%, rgba(255,60,46,0) 68%)",
          opacity: seg(t, 0.04, 0.4),
          pointerEvents: "none",
        }}
      />

      <div style={{ ...CENTRO, top: 116, ...aparecer(t, 0.02, 0.28, 14) }}>
        <Pildora size={31} color="#ffd7d2" bg="rgba(255,92,82,0.16)" borde="rgba(255,92,82,0.62)" glow="0 0 28px rgba(255,60,46,0.25)" style={{ letterSpacing: 5, fontWeight: 900 }}>
          DÍA 12
        </Pildora>
      </div>

      <div style={{ ...CENTRO, top: 188, transform: `translateX(${temblor}px)` }}>
        <TituloLinea text="VAS A QUERER" t={t} at={0.05} dur={0.32} size={128} color="#ffe6e1" />
        <TituloLinea text="RENDIRTE" t={t} at={0.18} dur={0.34} size={230} color="rojo" />
      </div>

      <div
        style={{
          position: "absolute",
          left: 140,
          top: 532,
          width: 800,
          height: 122,
          opacity: clamp(seg(t, 0.14, 0.32), 0, 1),
          transform: `translateY(${(1 - meterIn) * 20}px)`,
        }}
      >
        <Tarjeta
          radio={28}
          borde="rgba(255,92,82,0.52)"
          glow="rgba(255,60,46,0.16)"
          fondo="linear-gradient(160deg, rgba(45,20,23,0.94) 0%, rgba(18,14,20,0.92) 100%)"
          style={{ position: "absolute", inset: 0, padding: "18px 26px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 156 }}>
              <SobreTitulo size={21} tracking={3.4} color="rgba(255,179,173,0.72)" peso={800}>
                GANAS
              </SobreTitulo>
              <div style={{ marginTop: 8, width: 150 * (1 - lineaRoja * 0.72), height: 4, borderRadius: 99, background: "linear-gradient(90deg, #ff8a80, #c2281f)", opacity: 0.7 }} />
            </div>
            <div style={{ flex: 1 }}>
              <Barra valor={pct / 100} alto={22} color="#ffb3ad" colorFin="#e0362c" glow="rgba(255,92,82,0.45)" fondo="rgba(255,255,255,0.07)" />
              <div style={{ marginTop: 9, display: "flex", justifyContent: "space-between", gap: 12 }}>
                <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 20, letterSpacing: 1.8, color: "rgba(255,179,173,0.66)", whiteSpace: "nowrap" }}>
                  {pct <= 0 ? "SIN GANAS" : "AGOTÁNDOSE…"}
                </span>
                <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 20, letterSpacing: 1.8, color: "rgba(247,242,232,0.38)", whiteSpace: "nowrap" }}>
                  LO QUE QUEDA
                </span>
              </div>
            </div>
            <Cifra size={78} color="rojo" style={{ width: 116, textAlign: "right" }}>
              {`${pct}%`}
            </Cifra>
          </div>
        </Tarjeta>
      </div>
    </>
  );
};

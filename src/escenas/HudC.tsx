import React from "react";
import type { Ctx } from "./base3d";
import {
  C,
  FUENTE_CUERPO,
  FUENTE_TITULO,
  clamp,
  ease,
  gradOro,
  lerp,
  popT,
  seg,
} from "../theme";
import {
  ACENTO,
  CheckCirculo,
  Pildora,
  SobreTitulo,
  Tarjeta,
  TituloLinea,
  aparecer,
  sacudida,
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
// s16 · FUTURO · yo caído vs. el que podría llegar a ser
// ---------------------------------------------------------------------------
export const HudFuturo: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, p } = c;
  const div = ease.outCubic(seg(t, 0.04, 0.5));
  const badge = popT(t, 0.3, 0.34);
  const apagaIzq = lerp(1, 0.66, seg(p, 0.16, 0.94));
  const enciendeDer = lerp(0.72, 1, seg(p, 0.1, 0.82));

  return (
    <>
      {/* tintes de panel */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 540,
          height: 1920,
          background: "linear-gradient(180deg, rgba(48,60,104,0.3) 0%, rgba(20,26,46,0.1) 46%, rgba(8,10,18,0) 80%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 540,
          height: 1920,
          background: "linear-gradient(180deg, rgba(255,170,60,0.2) 0%, rgba(255,160,50,0.06) 46%, rgba(8,10,18,0) 80%)",
        }}
      />

      {/* divisor */}
      <div
        style={{
          position: "absolute",
          left: 538,
          top: 130,
          width: 3,
          height: 1300,
          transformOrigin: "50% 30%",
          transform: `scaleY(${div})`,
          borderRadius: 99,
          opacity: 0.6,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(150,170,225,0.5) 18%, rgba(255,194,74,0.8) 64%, rgba(255,194,74,0) 100%)",
        }}
      />

      {/* bloque izquierdo */}
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 136,
          width: 496,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: apagaIzq,
          ...aparecer(t, 0.02, 0.34, 18),
        }}
      >
        <Pildora size={32} color="#cfd7e8" bg="rgba(110,122,155,0.2)" borde="rgba(165,178,208,0.5)" style={{ fontWeight: 900, letterSpacing: 2.4 }}>
          SI TE RINDES HOY
        </Pildora>
        <div style={{ marginTop: 22 }}>
          <TituloLinea text="TE QUEDAS AHÍ." t={t} at={0.05} dur={0.34} size={86} color="#dfe5f2" />
        </div>
        <div style={{ marginTop: 16, fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 23, letterSpacing: 4, color: "#97a4bf" }}>
          MISMO SUEÑO · CERO PASOS
        </div>
      </div>

      {/* bloque derecho */}
      <div
        style={{
          position: "absolute",
          left: 566,
          top: 130,
          width: 496,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: enciendeDer,
          ...aparecer(t, 0.1, 0.34, 18),
        }}
      >
        <Pildora size={35} color={ACENTO.oro.tenue} bg="rgba(255,194,74,0.19)" borde="rgba(255,194,74,0.7)" glow="0 0 34px rgba(255,194,74,0.3)" style={{ fontWeight: 900, letterSpacing: 3 }}>
          TU FUTURO
        </Pildora>
        <div style={{ marginTop: 20 }}>
          <TituloLinea text="A UN PASO" t={t} at={0.12} dur={0.34} size={102} color="oro" />
        </div>
        <div style={{ marginTop: 16, fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 23, letterSpacing: 3.4, color: "rgba(255,230,166,0.86)" }}>
          DE LO QUE QUIERES DE VERDAD
        </div>
      </div>

      {/* insignia central: un paso */}
      <div
        style={{
          position: "absolute",
          left: 500,
          top: 452,
          width: 80,
          height: 80,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 35% 30%, #3a2f1c 0%, #0d0f16 100%)",
          border: "2px solid rgba(255,194,74,0.68)",
          boxShadow: "0 0 32px rgba(0,0,0,0.65), 0 0 24px rgba(255,194,74,0.25)",
          opacity: clamp(badge * 2, 0, 1),
          transform: `scale(${lerp(0.5, 1, ease.outBack(clamp(seg(t, 0.3, 0.64), 0, 1)))})`,
        }}
      >
        <span style={{ fontFamily: FUENTE_TITULO, fontSize: 48, lineHeight: 0.9, color: C.gold, marginTop: 4 }}>1</span>
      </div>
      <div
        style={{
          ...CENTRO,
          top: 546,
          opacity: clamp(seg(t, 0.42, 0.66), 0, 1),
          fontFamily: FUENTE_CUERPO,
          fontWeight: 900,
          fontSize: 23,
          letterSpacing: 6,
          color: C.goldHi,
        }}
      >
        PASO
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s17 · LEVANTA · tres movimientos
// ---------------------------------------------------------------------------
const LEVANTA_PASOS = [
  { n: "01", texto: "LEVANTA LA CABEZA" },
  { n: "02", texto: "SACÚDETE EL POLVO" },
  { n: "03", texto: "DA EL SIGUIENTE PASO" },
];
const UMBRALES = [0.36, 0.7, 0.94];

export const HudLevanta: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, p } = c;
  const activo = p < UMBRALES[0] ? 0 : p < UMBRALES[1] ? 1 : p < UMBRALES[2] ? 2 : -1;

  return (
    <>
      <div style={{ ...CENTRO, top: 106, ...aparecer(t, 0.02, 0.3, 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 38, height: 2, background: "rgba(255,194,74,0.65)" }} />
          <SobreTitulo size={29} tracking={6.5} color={C.gold}>
            Cómo se levanta uno
          </SobreTitulo>
          <div style={{ width: 38, height: 2, background: "rgba(255,194,74,0.65)" }} />
        </div>
      </div>

      {LEVANTA_PASOS.map((paso, i) => {
        const hecho = p >= UMBRALES[i];
        const esActivo = activo === i;
        const umbral = UMBRALES[i];
        const inicio = i === 0 ? 0 : UMBRALES[i - 1];
        const pulso = Math.sin(seg(p, inicio, inicio + 0.075) * Math.PI);
        const entrada = ease.outQuint(seg(t, 0.04 + i * 0.07, 0.44 + i * 0.07));
        const opacidad = esActivo ? 1 : hecho ? 0.7 : 0.42;
        const top = 168 + i * 116;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 92,
              top,
              width: 896,
              height: 102,
              opacity: clamp(seg(t, 0.04 + i * 0.07, 0.26 + i * 0.07), 0, 1) * opacidad,
              transform: `translateY(${(1 - entrada) * 22}px) scale(${esActivo ? 1 + 0.022 * pulso + 0.008 * Math.sin(t * 4.2) : 1})`,
              transformOrigin: "50% 50%",
            }}
          >
            <Tarjeta
              radio={28}
              borde={esActivo ? "rgba(255,194,74,0.82)" : hecho ? "rgba(255,194,74,0.3)" : "rgba(255,255,255,0.12)"}
              glow={esActivo ? "rgba(255,194,74,0.24)" : undefined}
              fondo={
                esActivo
                  ? "linear-gradient(100deg, rgba(54,41,19,0.95) 0%, rgba(25,21,15,0.92) 60%, rgba(13,14,20,0.9) 100%)"
                  : "linear-gradient(100deg, rgba(20,22,31,0.9) 0%, rgba(11,13,20,0.84) 100%)"
              }
              style={{ position: "absolute", inset: 0 }}
            >
              {esActivo && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 7,
                    background: gradOro,
                    boxShadow: "0 0 22px rgba(255,194,74,0.8)",
                  }}
                />
              )}
              <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
                {hecho ? (
                  <CheckCirculo done={1} size={58} color={C.gold} fondo="#171208" />
                ) : esActivo ? (
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: gradOro,
                      boxShadow: "0 0 24px rgba(255,194,74,0.55)",
                      fontFamily: FUENTE_TITULO,
                      fontSize: 40,
                      lineHeight: 0.9,
                      color: "#1a1206",
                      paddingTop: 4,
                    }}
                  >
                    {paso.n}
                  </div>
                ) : (
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2.5px solid rgba(255,255,255,0.24)",
                      fontFamily: FUENTE_TITULO,
                      fontSize: 40,
                      lineHeight: 0.9,
                      color: "#808a9c",
                      paddingTop: 4,
                    }}
                  >
                    {paso.n}
                  </div>
                )}
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 116,
                  top: 0,
                  bottom: 0,
                  display: "flex",
                  alignItems: "center",
                  fontFamily: FUENTE_TITULO,
                  fontSize: 66,
                  lineHeight: 0.9,
                  letterSpacing: 1.6,
                  paddingTop: 6,
                  color: esActivo ? C.ink : hecho ? "#d9d3c6" : "#8b93a5",
                  textShadow: esActivo ? "0 4px 22px rgba(0,0,0,0.55)" : "none",
                  whiteSpace: "nowrap",
                }}
              >
                {paso.texto}
              </div>

              <div style={{ position: "absolute", right: 30, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
                {esActivo ? (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 9, fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 22, letterSpacing: 2.4, color: C.gold }}>
                    <span style={{ width: 9, height: 9, borderRadius: 99, background: C.gold, opacity: 0.55 + 0.45 * Math.abs(Math.sin(t * 6)), boxShadow: "0 0 10px rgba(255,194,74,0.9)" }} />
                    AHORA
                  </div>
                ) : hecho ? (
                  <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 21, letterSpacing: 2.2, color: "rgba(255,194,74,0.8)" }}>HECHO</span>
                ) : (
                  <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 21, letterSpacing: 2.2, color: "rgba(247,242,232,0.28)" }}>LUEGO</span>
                )}
              </div>
            </Tarjeta>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------------------
// s18 · PODER 1 · «Nadie viene a salvarte»
// ---------------------------------------------------------------------------
export const HudPoder1: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const linea = ease.outCubic(seg(t, 0.5, 0.94));
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 150,
          width: 900,
          height: 400,
          background: "radial-gradient(ellipse at 50% 50%, rgba(255,170,60,0.22) 0%, rgba(255,170,60,0) 68%)",
          opacity: seg(t, 0.06, 0.40),
          pointerEvents: "none",
        }}
      />
      <div style={{ ...CENTRO, top: 120, ...aparecer(t, 0.02, 0.3, 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 44, height: 2, background: "rgba(255,194,74,0.7)" }} />
          <SobreTitulo size={29} tracking={9} color={C.gold}>
            Recuerda esto
          </SobreTitulo>
          <div style={{ width: 44, height: 2, background: "rgba(255,194,74,0.7)" }} />
        </div>
      </div>

      <div style={{ ...CENTRO, top: 178 }}>
        <TituloLinea
          text="NADIE VIENE"
          t={t}
          at={0.03}
          dur={0.32}
          size={170}
          color={C.ink}
          style={{ textShadow: "0 10px 40px rgba(0,0,0,0.65)" }}
        />
        <TituloLinea text="A SALVARTE" t={t} at={0.36} dur={0.34} size={170} color="oro" />
      </div>

      <div style={{ ...CENTRO, top: 494 }}>
        <div
          style={{
            width: 220 * linea,
            height: 4,
            borderRadius: 99,
            background: gradOro,
            boxShadow: "0 0 20px rgba(255,194,74,0.6)",
            opacity: 0.9,
          }}
        />
        <div style={{ marginTop: 16, fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: "rgba(247,242,232,0.56)", opacity: seg(t, 0.62, 0.9) }}>
          Y ESA ES TU OPORTUNIDAD
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s19 · PODER 2 · clímax · «Ese es tu mayor poder»
// ---------------------------------------------------------------------------
export const HudPoder2: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const atSlam = 0.42;
  const e = ease.outBack(seg(t, atSlam, atSlam + 0.34));
  const op = seg(t, atSlam, atSlam + 0.12);
  const sac = sacudida(t, atSlam, 0.45, 11);
  const regla = ease.outCubic(seg(t, 0.08, 0.44));

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 110,
          width: 1000,
          height: 430,
          background: "radial-gradient(ellipse at 50% 48%, rgba(255,180,70,0.34) 0%, rgba(255,170,60,0.08) 42%, rgba(255,170,60,0) 70%)",
          opacity: seg(t, 0.05, 0.4),
          pointerEvents: "none",
        }}
      />

      <div style={{ ...CENTRO, top: 106, ...aparecer(t, 0.02, 0.28, 12) }}>
        <SobreTitulo size={27} tracking={7} color="rgba(247,242,232,0.68)">
          Nadie viene a salvarte…
        </SobreTitulo>
      </div>

      <div style={{ ...CENTRO, top: 158, ...aparecer(t, 0.06, 0.3, 18) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 52 * regla, height: 3, borderRadius: 99, background: gradOro, boxShadow: "0 0 14px rgba(255,194,74,0.6)" }} />
          <div
            style={{
              fontFamily: FUENTE_TITULO,
              fontSize: 96,
              lineHeight: 0.86,
              letterSpacing: 7,
              color: C.ink,
              whiteSpace: "nowrap",
              textShadow: "0 8px 30px rgba(0,0,0,0.6)",
            }}
          >
            ESE ES TU
          </div>
          <div style={{ width: 52 * regla, height: 3, borderRadius: 99, background: gradOro, boxShadow: "0 0 14px rgba(255,194,74,0.6)" }} />
        </div>
      </div>

      <div style={{ ...CENTRO, top: 248 }}>
        <div
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 214,
            lineHeight: 0.86,
            letterSpacing: 2.5,
            whiteSpace: "nowrap",
            color: "transparent",
            backgroundImage: gradOro,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            opacity: clamp(op, 0, 1),
            transform: `translate(${sac.x}px, ${sac.y}px) scale(${lerp(1.34, 1, clamp(e, 0, 1.2))})`,
            transformOrigin: "50% 55%",
            paddingTop: 44,
            marginTop: -44,
            filter: "drop-shadow(0 14px 42px rgba(0,0,0,0.55)) drop-shadow(0 0 34px rgba(255,180,60,0.25))",
          }}
        >
          MAYOR PODER
        </div>
      </div>

      <div style={{ ...CENTRO, top: 456 }}>
        <div
          style={{
            width: 400 * ease.outCubic(seg(t, 0.62, 0.98)),
            height: 3,
            borderRadius: 99,
            background: "linear-gradient(90deg, rgba(255,194,74,0) 0%, rgba(255,230,166,0.95) 50%, rgba(255,194,74,0) 100%)",
            boxShadow: "0 0 18px rgba(255,194,74,0.5)",
            opacity: 0.85,
          }}
        />
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s20 · FINAL · «Empieza hoy.» + marca
// ---------------------------------------------------------------------------
export const HudFinal: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const linea1 = seg(t, 0.06, 0.36);
  const linea2 = seg(t, 0.34, 0.7);
  const arc = ease.outCubic(seg(t, 0.34, 0.7));
  const sac = sacudida(t, 0.36, 0.42, 8);
  const orn = ease.outCubic(seg(t, 1.05, 1.45));
  const marcaIn = ease.outQuint(seg(t, 1.2, 1.72));
  const marcaOp = clamp(seg(t, 1.2, 1.5), 0, 1);
  const subIn = ease.outQuint(seg(t, 1.46, 1.92));
  const pill = popT(t, 1.72, 0.42);
  const fino = seg(t, 2.1, 2.5);
  const latido = 1 + 0.006 * Math.sin(t * 2.1);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 90,
          width: 940,
          height: 480,
          background: "radial-gradient(ellipse at 50% 50%, rgba(255,180,70,0.26) 0%, rgba(255,170,60,0) 68%)",
          opacity: seg(t, 0.06, 0.5),
          pointerEvents: "none",
        }}
      />

      <div style={{ ...CENTRO, top: 98, ...aparecer(t, 0.02, 0.28, 10) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 40, height: 2, background: "rgba(255,194,74,0.65)" }} />
          <SobreTitulo size={28} tracking={8} color={C.gold}>
            Tu momento es ahora
          </SobreTitulo>
          <div style={{ width: 40, height: 2, background: "rgba(255,194,74,0.65)" }} />
        </div>
      </div>

      <div style={{ ...CENTRO, top: 144 }}>
        <TituloLinea
          text="EMPIEZA"
          t={t}
          at={0.04}
          dur={0.32}
          size={208}
          color={C.ink}
          style={{ letterSpacing: 5, textShadow: "0 10px 44px rgba(0,0,0,0.65)" }}
        />
        <div
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 256,
            lineHeight: 0.86,
            letterSpacing: 4,
            whiteSpace: "nowrap",
            color: "transparent",
            backgroundImage: gradOro,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            opacity: clamp(seg(t, 0.34, 0.46), 0, 1),
            transform: `translate(${sac.x}px, ${sac.y}px) scale(${lerp(1.3, 1, clamp(ease.outBack(linea2), 0, 1.15))})`,
            transformOrigin: "50% 55%",
            paddingTop: 52,
            marginTop: -56,
            filter: "drop-shadow(0 14px 44px rgba(0,0,0,0.55)) drop-shadow(0 0 36px rgba(255,180,60,0.22))",
          }}
        >
          HOY.
        </div>
      </div>

      {/* Ornamento */}
      <div style={{ ...CENTRO, top: 1232, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 14, opacity: seg(t, 1.05, 1.3) }}>
        <div style={{ width: 74 * orn, height: 2, background: "linear-gradient(90deg, rgba(255,194,74,0) 0%, rgba(255,194,74,0.8) 100%)" }} />
        <div style={{ width: 10, height: 10, background: C.gold, transform: "rotate(45deg)", boxShadow: "0 0 16px rgba(255,194,74,0.8)", flexShrink: 0 }} />
        <div style={{ width: 74 * orn, height: 2, background: "linear-gradient(90deg, rgba(255,194,74,0.8) 0%, rgba(255,194,74,0) 100%)" }} />
      </div>

      {/* Marca propia */}
      <div
        style={{
          ...CENTRO,
          top: 1266,
          alignItems: "center",
          opacity: marcaOp,
          transform: `translateY(${(1 - marcaIn) * 26}px) scale(${latido})`,
          transformOrigin: "50% 50%",
        }}
      >
        <div
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 88,
            lineHeight: 0.9,
            letterSpacing: 4,
            whiteSpace: "nowrap",
            textShadow: "0 6px 28px rgba(0,0,0,0.6)",
          }}
        >
          <span style={{ color: C.ink }}>VIDEOS DE </span>
          <span
            style={{
              display: "inline-block",
              color: "transparent",
              backgroundImage: gradOro,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              paddingTop: 18,
              marginTop: -18,
            }}
          >
            MOTIVACIÓN
          </span>
        </div>
      </div>

      <div
        style={{
          ...CENTRO,
          top: 1358,
          opacity: clamp(seg(t, 1.46, 1.72), 0, 1),
          transform: `translateY(${(1 - subIn) * 18}px)`,
          fontFamily: FUENTE_CUERPO,
          fontWeight: 800,
          fontSize: 25,
          letterSpacing: 6,
          color: "rgba(247,242,232,0.6)",
        }}
      >
        SHORTS QUE TE EMPUJAN A AVANZAR
      </div>

      <div style={{ ...CENTRO, top: 1408, opacity: clamp(pill * 2, 0, 1), transform: `translateY(${(1 - ease.outBack(clamp(pill, 0, 1))) * 18}px) scale(${lerp(0.9, 1, clamp(pill, 0, 1))})` }}>
        <Pildora
          size={38}
          color={ACENTO.oro.tenue}
          bg="linear-gradient(180deg, rgba(38,31,19,0.9) 0%, rgba(14,15,21,0.88) 100%)"
          borde="rgba(255,194,74,0.68)"
          glow="0 0 40px rgba(255,194,74,0.28), 0 14px 34px rgba(0,0,0,0.5)"
          icono={<span style={{ width: 12, height: 12, borderRadius: 99, background: C.gold, boxShadow: "0 0 12px rgba(255,194,74,0.9)" }} />}
          style={{ letterSpacing: 1.4, fontWeight: 800, padding: "21px 40px 21px 34px" }}
        >
          proyecto-studio.com
        </Pildora>
      </div>

      <div
        style={{
          ...CENTRO,
          top: 1772,
          opacity: clamp(fino, 0, 1) * 0.85,
          transform: `translateY(${(1 - ease.outCubic(fino)) * 10}px)`,
        }}
      >
        <div style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 23, letterSpacing: 6, color: "rgba(247,242,232,0.4)" }}>
          HECHO PARA QUE DES EL SIGUIENTE PASO
        </div>
      </div>
    </>
  );
};

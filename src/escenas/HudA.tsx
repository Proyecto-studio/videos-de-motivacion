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
  Tachado,
  Tarjeta,
  TituloLinea,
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
// s01 · GANCHO
// ---------------------------------------------------------------------------
export const HudGancho: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t } = c;
  const over = aparecer(t, 0.02, 0.35, 14);
  return (
    <>
      {/* halo detrás del título */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 380,
          width: 900,
          height: 360,
          background: "radial-gradient(ellipse at 50% 50%, rgba(255,170,60,0.20) 0%, rgba(255,170,60,0) 68%)",
          opacity: seg(t, 0.15, 0.7),
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", ...over }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 46, height: 2, background: "rgba(255,194,74,0.7)" }} />
          <SobreTitulo size={27} tracking={6} color="rgba(247,242,232,0.82)">
            Para ti, que llevas días esperando
          </SobreTitulo>
          <div style={{ width: 46, height: 2, background: "rgba(255,194,74,0.7)" }} />
        </div>
      </div>

      <div style={{ ...CENTRO, top: 182 }}>
        <TituloLinea text="NADIE" t={t} at={0.02} dur={0.34} size={202} color={C.ink} />
        <TituloLinea text="VIENE A" t={t} at={0.1} dur={0.34} size={202} color={C.ink} />
        <TituloLinea text="SALVARTE" t={t} at={0.19} dur={0.38} size={202} color="oro" />
      </div>

      {/* marco de esquinas muy sutil, estilo editorial */}
      {[
        { top: 104, left: 54, b: "borderTop", l: "borderLeft" },
        { top: 104, right: 54, b: "borderTop", l: "borderRight" },
      ].map((m, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: m.top,
            left: m.left,
            right: m.right,
            width: 44,
            height: 44,
            [m.b]: "2px solid rgba(255,194,74,0.38)",
            [m.l]: "2px solid rgba(255,194,74,0.38)",
            opacity: seg(t, 0.1, 0.6),
          }}
        />
      ))}
    </>
  );
};

// ---------------------------------------------------------------------------
// s02–s04 · ESPERA
// ---------------------------------------------------------------------------
const ESPERA_ITEMS = [
  { titulo: "EL MOMENTO PERFECTO", sub: "Esperas a que todo esté alineado." },
  { titulo: "LA MOTIVACIÓN", sub: "Esperas a sentir ganas de hacerlo." },
  { titulo: "LA SEÑAL", sub: "Esperas una señal que nunca llega." },
];

export const HudEspera: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, tAbs, v0, vd, shot } = c;
  const idx = shot.indice ?? 0;
  const tachaActiva = seg(t, v0 + vd * 0.66, v0 + vd * 0.66 + 0.32);
  const pulso = 1 + 0.022 * Math.sin(seg(t, 0, 0.36) * Math.PI);

  return (
    <>
      <div style={{ ...CENTRO, top: 126, ...aparecer(t, 0.02, 0.32, 12) }}>
        <SobreTitulo size={29} tracking={6} color="rgba(247,242,232,0.72)">
          Lo que estás esperando
        </SobreTitulo>
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: i === idx ? 44 : 14,
                height: 6,
                borderRadius: 99,
                background: i === idx ? C.gold : i < idx ? "rgba(255,92,82,0.65)" : "rgba(255,255,255,0.22)",
                boxShadow: i === idx ? "0 0 14px rgba(255,194,74,0.7)" : "none",
              }}
            />
          ))}
        </div>
      </div>

      {ESPERA_ITEMS.map((it, i) => {
        const esActiva = i === idx;
        const esPasada = i < idx;
        const entrada = clamp(seg(tAbs, 2.3 + i * 0.08, 2.3 + i * 0.08 + 0.4), 0, 1);
        const pop = ease.outBack(entrada);
        const y = 214 + i * 150;
        const tacha = esPasada ? 1 : esActiva ? tachaActiva : 0;
        const tachada = tacha >= 0.98;
        const acento = esActiva ? ACENTO.oro : esPasada ? ACENTO.rojo : ACENTO.oscuro;
        const opacidad = esActiva ? 1 : esPasada ? 0.62 : 0.42;
        const borde = esActiva ? "rgba(255,194,74,0.78)" : esPasada ? "rgba(255,92,82,0.42)" : "rgba(255,255,255,0.1)";
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 84,
              top: y,
              width: 912,
              height: 130,
              opacity: clamp(entrada * 2.5, 0, 1) * opacidad,
              transform: `translateY(${(1 - pop) * 34}px) scale(${esActiva ? pulso : 1})`,
              transformOrigin: "center center",
            }}
          >
            <Tarjeta
              radio={28}
              borde={borde}
              glow={esActiva ? "rgba(255,194,74,0.26)" : undefined}
              fondo={
                esActiva
                  ? "linear-gradient(100deg, rgba(52,40,20,0.94) 0%, rgba(22,20,17,0.9) 60%, rgba(14,15,21,0.88) 100%)"
                  : "linear-gradient(100deg, rgba(22,24,33,0.9) 0%, rgba(12,14,21,0.86) 100%)"
              }
              style={{ position: "absolute", inset: 0 }}
            >
              {esActiva && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 8,
                    background: gradOro,
                    boxShadow: "0 0 24px rgba(255,194,74,0.8)",
                  }}
                />
              )}
              <div style={{ position: "absolute", left: 34, top: 0, bottom: 0, width: 86, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Cifra size={64} color={esActiva ? "oro" : esPasada ? "rojo" : "#5f6776"}>
                  {`0${i + 1}`}
                </Cifra>
              </div>
              <div style={{ position: "absolute", left: 132, top: 22, bottom: 20, right: 196 }}>
                <div style={{ position: "relative", display: "inline-block", maxWidth: "100%" }}>
                  <div
                    style={{
                      fontFamily: FUENTE_TITULO,
                      fontSize: 67,
                      lineHeight: 0.9,
                      letterSpacing: 1.5,
                      color: esActiva ? C.ink : esPasada ? "#b9b4ab" : "#7a8292",
                      textShadow: esActiva ? "0 4px 22px rgba(0,0,0,0.55)" : "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {it.titulo}
                  </div>
                  <Tachado progress={tacha} grosor={esActiva ? 9 : 8} rot={-2.2} top="52%" left="-1.5%" width="103%" />
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: FUENTE_CUERPO,
                    fontWeight: 700,
                    fontSize: 25,
                    lineHeight: 1.2,
                    color: esActiva ? "rgba(247,242,232,0.72)" : "#747c8c",
                    whiteSpace: "nowrap",
                  }}
                >
                  {it.sub}
                </div>
              </div>
              <div style={{ position: "absolute", right: 28, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
                {tachada ? (
                  <div
                    style={{
                      fontFamily: FUENTE_CUERPO,
                      fontWeight: 900,
                      fontSize: 25,
                      letterSpacing: 2,
                      color: C.red,
                      padding: "12px 18px",
                      borderRadius: 14,
                      border: "2px solid rgba(255,92,82,0.7)",
                      background: "rgba(255,92,82,0.1)",
                      transform: "rotate(-4deg)",
                      boxShadow: "0 0 22px rgba(255,92,82,0.22)",
                    }}
                  >
                    NO EXISTE
                  </div>
                ) : esActiva ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {[0, 1, 2].map((k) => (
                      <div
                        key={k}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 99,
                          background: C.gold,
                          opacity: 0.35 + 0.65 * Math.abs(Math.sin(t * 5.2 - k * 0.8)),
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <div style={{ width: 54, height: 2, background: "rgba(255,255,255,0.14)" }} />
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
// s05 · TIEMPO
// ---------------------------------------------------------------------------
export const HudTiempo: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, dur } = c;
  const prog = ease.inOut(seg(t, 0.16, Math.max(0.6, dur - 0.04)));
  const dia = 1 + Math.floor(364 * prog + 0.0001);
  const texto = String(Math.min(365, dia)).padStart(3, "0");
  const entrada = popT(t, 0.02, 0.38);
  const fin = seg(prog, 0.94, 1);
  const pulso = 1 + 0.035 * Math.sin(fin * Math.PI);
  const sac = 1 + 0.012 * Math.sin(t * 22) * (prog > 0.02 && prog < 0.98 ? 1 : 0);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 128,
          width: 952,
          height: 330,
          opacity: clamp(entrada * 2, 0, 1),
          transform: `translateY(${(1 - ease.outQuint(clamp(entrada, 0, 1))) * -26}px)`,
        }}
      >
        <Tarjeta
          radio={36}
          borde="rgba(255,194,74,0.34)"
          glow="rgba(255,194,74,0.16)"
          fondo="linear-gradient(120deg, rgba(31,28,22,0.92) 0%, rgba(14,16,24,0.9) 58%, rgba(10,12,19,0.9) 100%)"
          style={{ position: "absolute", inset: 0 }}
        >
          <div style={{ position: "absolute", left: 38, top: 28, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 10, height: 10, borderRadius: 99, background: C.gold, boxShadow: "0 0 14px rgba(255,194,74,0.9)" }} />
            <SobreTitulo size={27} tracking={5} color="rgba(247,242,232,0.74)">
              Mientras esperas, la vida sigue
            </SobreTitulo>
          </div>

          <div style={{ position: "absolute", left: 38, right: 38, top: 86, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 22 }}>
              <div style={{ fontFamily: FUENTE_TITULO, fontSize: 64, lineHeight: 0.92, color: C.gold, letterSpacing: 2, paddingBottom: 14 }}>
                DÍA
              </div>
              <div
                style={{
                  fontFamily: FUENTE_TITULO,
                  fontSize: 190,
                  lineHeight: 0.8,
                  letterSpacing: 2,
                  width: 360,
                  color: "transparent",
                  backgroundImage: gradOro,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  transform: `scale(${sac * pulso})`,
                  transformOrigin: "left bottom",
                  filter: "drop-shadow(0 8px 26px rgba(0,0,0,0.45))",
                }}
              >
                {texto}
              </div>
            </div>
            <div style={{ textAlign: "right", paddingBottom: 12 }}>
              <div style={{ fontFamily: FUENTE_TITULO, fontSize: 80, lineHeight: 0.85, color: "rgba(247,242,232,0.32)", letterSpacing: 2 }}>
                / 365
              </div>
              <div style={{ marginTop: 12, fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: "rgba(247,242,232,0.55)" }}>
                DÍAS AL AÑO
              </div>
            </div>
          </div>

          <div style={{ position: "absolute", left: 38, right: 38, bottom: 34 }}>
            <Barra valor={prog} alto={20} marcas={12} color="#ffe6a6" colorFin="#e08a1e" />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
              <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 22, letterSpacing: 2.5, color: "rgba(247,242,232,0.45)" }}>
                HOY
              </span>
              <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 22, letterSpacing: 2.5, color: prog >= 0.98 ? C.gold : "rgba(247,242,232,0.45)" }}>
                {prog >= 0.985 ? "UN AÑO DESPUÉS" : "EL TIEMPO NO ESPERA"}
              </span>
            </div>
          </div>
        </Tarjeta>
      </div>

      {/* pequeño marcador flotante que acompaña el conteo */}
      <div
        style={{
          position: "absolute",
          right: 78,
          top: 488,
          opacity: seg(t, 0.35, 0.65) * (1 - seg(prog, 0.96, 1)),
          transform: `translateY(${(1 - ease.outCubic(seg(t, 0.35, 0.65))) * 12}px)`,
        }}
      >
        <Pildora size={25} color="rgba(247,242,232,0.75)" bg="rgba(10,12,18,0.55)" borde="rgba(255,255,255,0.14)" style={{ letterSpacing: 3 }}>
          {prog >= 0.5 ? "Y TÚ, ESPERANDO" : "UN DÍA MÁS…"}
        </Pildora>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s06 · COMPARATIVA
// ---------------------------------------------------------------------------
export const HudComparativa: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, p } = c;
  const div = ease.outCubic(seg(t, 0.04, 0.5));
  const vs = popT(t, 0.28, 0.34);
  const apagaIzq = lerp(1, 0.62, seg(p, 0.18, 0.94));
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
          background: "linear-gradient(180deg, rgba(64,88,170,0.22) 0%, rgba(30,42,88,0.08) 46%, rgba(8,10,18,0) 78%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 540,
          height: 1920,
          background: "linear-gradient(180deg, rgba(255,170,60,0.16) 0%, rgba(255,160,50,0.05) 46%, rgba(8,10,18,0) 78%)",
        }}
      />

      {/* divisor central */}
      <div
        style={{
          position: "absolute",
          left: 538,
          top: 126,
          width: 4,
          height: 1330,
          transformOrigin: "50% 30%",
          transform: `scaleY(${div})`,
          borderRadius: 99,
          background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(180,195,235,0.5) 14%, rgba(255,194,74,0.85) 62%, rgba(255,194,74,0) 100%)",
          boxShadow: "0 0 18px rgba(255,194,74,0.35)",
        }}
      />

      {/* bloque izquierdo */}
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 132,
          width: 496,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: apagaIzq,
          ...aparecer(t, 0.02, 0.34, 18),
        }}
      >
        <Pildora size={33} color={ACENTO.azul.tenue} bg="rgba(80,110,210,0.22)" borde="rgba(143,183,255,0.55)" style={{ fontWeight: 900, letterSpacing: 3 }}>
          TÚ
        </Pildora>
        <div style={{ marginTop: 18 }}>
          <TituloLinea text="ESPERANDO" t={t} at={0.04} dur={0.34} size={104} color="#e3ebff" />
        </div>
        <div style={{ marginTop: 16, fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 24, letterSpacing: 4.5, color: "#9fb3dc" }}>
          VIENDO PASAR LOS DÍAS
        </div>
        <div style={{ marginTop: 18 }}>
          <Pildora size={25} color="#ffb3ad" bg="rgba(255,92,82,0.12)" borde="rgba(255,92,82,0.5)" style={{ letterSpacing: 2 }}>
            0 PASOS MÁS
          </Pildora>
        </div>
      </div>

      {/* bloque derecho */}
      <div
        style={{
          position: "absolute",
          left: 566,
          top: 132,
          width: 496,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: enciendeDer,
          ...aparecer(t, 0.1, 0.34, 18),
        }}
      >
        <Pildora size={31} color={ACENTO.oro.tenue} bg="rgba(255,194,74,0.18)" borde="rgba(255,194,74,0.65)" glow="0 0 30px rgba(255,194,74,0.25)" style={{ fontWeight: 900, letterSpacing: 3 }}>
          QUIEN SE ATREVIÓ
        </Pildora>
        <div style={{ marginTop: 20 }}>
          <TituloLinea text="UN DÍA MÁS" t={t} at={0.1} dur={0.34} size={104} color="oro" />
        </div>
        <div style={{ marginTop: 16, fontFamily: FUENTE_CUERPO, fontWeight: 800, fontSize: 24, letterSpacing: 4.5, color: "rgba(255,230,166,0.88)" }}>
          MISMO DÍA. OTRA DECISIÓN.
        </div>
        <div style={{ marginTop: 18 }}>
          <Pildora size={25} color="#1c1306" bg={gradOro} borde="rgba(255,230,166,0.9)" glow="0 0 26px rgba(255,194,74,0.35)" style={{ fontWeight: 900, letterSpacing: 2 }}>
            4 ESCALONES MÁS
          </Pildora>
        </div>
      </div>

      {/* insignia VS */}
      <div
        style={{
          position: "absolute",
          left: 500,
          top: 478,
          width: 80,
          height: 80,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 35% 30%, #2a2e3c 0%, #0d0f16 100%)",
          border: "2px solid rgba(255,194,74,0.6)",
          boxShadow: "0 0 32px rgba(0,0,0,0.65), 0 0 22px rgba(255,194,74,0.18)",
          opacity: clamp(vs * 2, 0, 1),
          transform: `scale(${lerp(0.5, 1, ease.outBack(clamp(seg(t, 0.28, 0.62), 0, 1)))})`,
        }}
      >
        <span style={{ fontFamily: FUENTE_TITULO, fontSize: 42, color: C.gold, letterSpacing: 1.5, marginTop: 4 }}>VS</span>
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// s07 · DISCIPLINA
// ---------------------------------------------------------------------------
export const HudDisciplina: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, v0, vd } = c;
  const atTacha = v0 + vd * 0.42;
  const tacha = seg(t, atTacha, atTacha + 0.3);
  const reemplazo = popT(t, atTacha + 0.26, 0.36);
  const entrada = ease.outBack(seg(t, 0.02, 0.38));

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 180,
          width: 800,
          height: 330,
          background: "radial-gradient(ellipse at 50% 50%, rgba(255,170,60,0.25) 0%, rgba(255,170,60,0) 68%)",
          opacity: seg(t, 0.1, 0.5),
          pointerEvents: "none",
        }}
      />
      <div style={{ ...CENTRO, top: 118, ...aparecer(t, 0.02, 0.3, 12) }}>
        <SobreTitulo size={29} tracking={7} color="rgba(247,242,232,0.72)">
          Lo que de verdad se necesita
        </SobreTitulo>
      </div>

      <div style={{ ...CENTRO, top: 168 }}>
        <div
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 214,
            lineHeight: 0.86,
            letterSpacing: 2,
            whiteSpace: "nowrap",
            color: "transparent",
            backgroundImage: gradOro,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            paddingTop: 38,
            marginTop: -38,
            opacity: clamp(seg(t, 0.02, 0.14), 0, 1),
            transform: `scale(${lerp(1.18, 1, entrada)})`,
            transformOrigin: "center 55%",
            filter: "drop-shadow(0 12px 38px rgba(0,0,0,0.55))",
          }}
        >
          DISCIPLINA
        </div>
      </div>

      <div style={{ ...CENTRO, top: 386 }}>
        <div style={{ position: "relative", display: "inline-block", opacity: seg(t, 0.14, 0.36) }}>
          <div
            style={{
              fontFamily: FUENTE_TITULO,
              fontSize: 112,
              lineHeight: 0.9,
              letterSpacing: 3,
              color: tacha > 0.5 ? "#a8a39b" : C.ink,
              textShadow: "0 6px 28px rgba(0,0,0,0.55)",
              whiteSpace: "nowrap",
            }}
          >
            NO ES FUERZA
          </div>
          <Tachado progress={tacha} grosor={13} rot={-2.6} top="54%" left="-2%" width="104%" />
        </div>
      </div>

      {reemplazo > 0.01 && (
        <div
          style={{
            ...CENTRO,
            top: 520,
            opacity: clamp(reemplazo * 2, 0, 1),
            transform: `translateY(${(1 - ease.outQuint(clamp(reemplazo, 0, 1))) * 22}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 40, height: 2, background: "rgba(255,194,74,0.65)" }} />
            <div style={{ fontFamily: FUENTE_TITULO, fontSize: 78, lineHeight: 0.9, letterSpacing: 3, color: "transparent", backgroundImage: gradOro, WebkitBackgroundClip: "text", backgroundClip: "text", whiteSpace: "nowrap" }}>
              ES CONSTANCIA
            </div>
            <div style={{ width: 40, height: 2, background: "rgba(255,194,74,0.65)" }} />
          </div>
        </div>
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// s08 · GANAS
// ---------------------------------------------------------------------------
export const HudGanas: React.FC<{ c: Ctx }> = ({ c }) => {
  const { t, p } = c;
  const pctMot = Math.max(6, Math.round(100 - 94 * ease.inOut(seg(p, 0.16, 0.86))));
  const pctDis = 100;
  const caida = seg(pctMot, 100, 6);
  const checks = [seg(t, 0.3, 0.55), seg(t, 0.78, 1.03), seg(t, 1.26, 1.51)];
  const etiquetas = ["DECIDES", "INSISTES", "SIGUES"];
  const cardIn = (delay: number) => {
    const e = ease.outQuint(seg(t, delay, delay + 0.42));
    return { opacity: clamp(seg(t, delay, delay + 0.24), 0, 1), transform: `translateY(${(1 - e) * -28}px)` };
  };

  return (
    <>
      <div style={{ ...CENTRO, top: 106, ...aparecer(t, 0.02, 0.3, 10) }}>
        <SobreTitulo size={28} tracking={6} color="rgba(247,242,232,0.72)">
          Mismo camino · Dos motores
        </SobreTitulo>
      </div>

      {/* MOTIVACIÓN */}
      <div style={{ position: "absolute", left: 52, top: 162, width: 470, height: 382, ...cardIn(0.03) }}>
        <Tarjeta
          radio={34}
          borde={`rgba(255,92,82,${lerp(0.55, 0.3, caida)})`}
          fondo="linear-gradient(170deg, rgba(48,26,28,0.94) 0%, rgba(21,16,20,0.92) 58%, rgba(12,13,19,0.9) 100%)"
          glow="rgba(255,92,82,0.12)"
          style={{ position: "absolute", inset: 0, padding: "26px 28px" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 12, height: 12, borderRadius: 99, background: C.red, boxShadow: "0 0 14px rgba(255,92,82,0.8)" }} />
              <span style={{ fontFamily: FUENTE_TITULO, fontSize: 55, lineHeight: 0.9, letterSpacing: 1.5, color: C.ink }}>MOTIVACIÓN</span>
            </div>
          </div>
          <div style={{ position: "absolute", right: 24, top: 88, fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 21, letterSpacing: 1.5, color: "#ffb3ad", padding: "7px 13px", borderRadius: 99, background: "rgba(255,92,82,0.16)", border: "1px solid rgba(255,92,82,0.5)" }}>
            SE AGOTA
          </div>
          <div style={{ position: "absolute", left: 26, top: 108, display: "flex", alignItems: "baseline", gap: 6 }}>
            <Cifra size={150} color="rojo">{pctMot}</Cifra>
            <Cifra size={64} color="rgba(255,179,173,0.75)">%</Cifra>
          </div>
          <div style={{ position: "absolute", left: 28, right: 28, top: 262 }}>
            <Barra valor={pctMot / 100} alto={24} color="#ffb3ad" colorFin="#e0362c" glow="rgba(255,92,82,0.55)" fondo="rgba(255,255,255,0.07)" />
          </div>
          <div style={{ position: "absolute", left: 28, right: 24, top: 310, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 700, fontSize: 25, color: "rgba(247,242,232,0.62)", whiteSpace: "nowrap" }}>
              Depende de tus ganas.
            </span>
            <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 22, letterSpacing: 1.5, color: pctMot <= 10 ? C.red : "rgba(255,179,173,0.8)", whiteSpace: "nowrap" }}>
              {pctMot <= 10 ? "CASI 0" : "CAYENDO"}
            </span>
          </div>
        </Tarjeta>
      </div>

      {/* DISCIPLINA */}
      <div style={{ position: "absolute", left: 558, top: 162, width: 470, height: 382, ...cardIn(0.12) }}>
        <Tarjeta
          radio={34}
          borde="rgba(255,194,74,0.7)"
          fondo="linear-gradient(170deg, rgba(46,38,22,0.94) 0%, rgba(24,21,15,0.92) 58%, rgba(12,13,18,0.9) 100%)"
          glow="rgba(255,194,74,0.2)"
          style={{ position: "absolute", inset: 0, padding: "26px 28px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: 99, background: C.gold, boxShadow: "0 0 14px rgba(255,194,74,0.9)" }} />
            <span style={{ fontFamily: FUENTE_TITULO, fontSize: 55, lineHeight: 0.9, letterSpacing: 1.5, color: C.ink }}>DISCIPLINA</span>
          </div>
          <div style={{ position: "absolute", right: 24, top: 88, fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 21, letterSpacing: 1.5, color: ACENTO.oro.tenue, padding: "7px 13px", borderRadius: 99, background: "rgba(255,194,74,0.16)", border: "1px solid rgba(255,194,74,0.55)" }}>
            SE CONSTRUYE
          </div>
          <div style={{ position: "absolute", left: 26, top: 108, display: "flex", alignItems: "baseline", gap: 6 }}>
            <Cifra size={150} color="oro">{pctDis}</Cifra>
            <Cifra size={64} color="rgba(255,230,166,0.8)">%</Cifra>
          </div>
          <div style={{ position: "absolute", left: 28, right: 28, top: 262 }}>
            <Barra valor={1} alto={24} color="#ffe6a6" colorFin="#ffb13a" glow="rgba(255,194,74,0.6)" fondo="rgba(255,255,255,0.07)" />
          </div>
          <div style={{ position: "absolute", left: 26, right: 20, top: 310, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {etiquetas.map((et, i) => (
              <div key={et} style={{ display: "flex", alignItems: "center", gap: 6, opacity: lerp(0.38, 1, checks[i]) }}>
                <CheckCirculo done={checks[i]} size={34} color={C.gold} />
                <span style={{ fontFamily: FUENTE_CUERPO, fontWeight: 900, fontSize: 21, letterSpacing: 0.4, color: checks[i] > 0.5 ? C.ink : "rgba(247,242,232,0.6)", whiteSpace: "nowrap" }}>
                  {et}
                </span>
              </div>
            ))}
          </div>
        </Tarjeta>
      </div>
    </>
  );
};

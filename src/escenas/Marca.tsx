import React from "react";
import { C, FUENTE_TITULO } from "../theme";

/**
 * Cinta de marca propia en la parte superior (planos normales).
 * En el plano final la marca aparece en grande dentro del HUD.
 */
export const MarcaCinta: React.FC<{ opacidad?: number }> = ({ opacidad = 0.8 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 38,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 55,
        opacity: opacidad,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "9px 22px 7px",
          borderRadius: 999,
          background: "rgba(7,8,13,0.42)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            background: C.gold,
            transform: "rotate(45deg)",
            boxShadow: "0 0 10px rgba(255,194,74,0.8)",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: FUENTE_TITULO,
            fontSize: 31,
            lineHeight: 0.95,
            letterSpacing: 5.5,
            color: "rgba(247,242,232,0.92)",
            whiteSpace: "nowrap",
            paddingTop: 3,
          }}
        >
          VIDEOS DE MOTIVACIÓN
        </span>
        <span
          style={{
            width: 5,
            height: 5,
            borderRadius: 99,
            background: "rgba(255,194,74,0.7)",
            flexShrink: 0,
          }}
        />
      </div>
    </div>
  );
};

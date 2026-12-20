import React from "react";
import { staticFile } from "remotion";

/** Viñeta: oscurece bordes y esquinas para concentrar la mirada en el centro. */
export const Vineta: React.FC<{ fuerza?: number }> = ({ fuerza = 1 }) => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse 82% 72% at 50% 46%, rgba(0,0,0,0) 50%, rgba(3,4,10,${0.34 * fuerza}) 84%, rgba(1,2,7,${0.62 * fuerza}) 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `linear-gradient(180deg, rgba(2,3,9,${0.38 * fuerza}) 0%, rgba(0,0,0,0) 11%, rgba(0,0,0,0) 86%, rgba(1,2,7,${0.46 * fuerza}) 100%)`,
        }}
      />
    </>
  );
};

/** Grano de película animado (public/textures/grain.png). */
export const Grano: React.FC<{ frame: number; opacidad?: number }> = ({ frame, opacidad = 0.075 }) => {
  const x = (frame * 37) % 540;
  const y = (frame * 53) % 540;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: `url(${staticFile("textures/grain.png")})`,
        backgroundSize: "540px 540px",
        backgroundPosition: `${x}px ${y}px`,
        opacity: opacidad,
        mixBlendMode: "overlay",
      }}
    />
  );
};

/** Destello cálido muy breve al entrar un plano (transición de corte). */
export const CorteFlash: React.FC<{ frame: number; color?: string; fuerza?: number }> = ({
  frame,
  color = "#ffe8bf",
  fuerza = 0.12,
}) => {
  const k = Math.max(0, 1 - frame / 5);
  if (k <= 0) return null;
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: color,
          opacity: fuerza * k,
          mixBlendMode: "screen",
          zIndex: 50,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(ellipse 70% 46% at 50% 46%, rgba(255,224,160,${0.34 * k}) 0%, rgba(255,224,160,0) 70%)`,
          mixBlendMode: "screen",
          zIndex: 50,
        }}
      />
    </>
  );
};

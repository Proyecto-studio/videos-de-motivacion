import React, { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

/**
 * Carga las tipografías locales de /public/fonts antes de capturar frames.
 */
export const Fuentes: React.FC = () => {
  const [handle] = useState(() => delayRender("Cargando tipografías"));
  useEffect(() => {
    const fonts = (document as Document & { fonts: FontFaceSet }).fonts;
    Promise.all([
      fonts.load("400 80px 'Bebas Neue'"),
      fonts.load("700 40px 'Nunito'"),
      fonts.load("800 40px 'Nunito'"),
      fonts.load("900 40px 'Nunito'"),
    ])
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);

  return (
    <style>{`
      @font-face {
        font-family: 'Bebas Neue';
        src: url('${staticFile("fonts/BebasNeue-Regular.ttf")}') format('truetype');
        font-weight: 400;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Nunito';
        src: url('${staticFile("fonts/Nunito-Bold.ttf")}') format('truetype');
        font-weight: 700;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Nunito';
        src: url('${staticFile("fonts/Nunito-ExtraBold.ttf")}') format('truetype');
        font-weight: 800;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Nunito';
        src: url('${staticFile("fonts/Nunito-Black.ttf")}') format('truetype');
        font-weight: 900;
        font-style: normal;
        font-display: block;
      }
    `}</style>
  );
};

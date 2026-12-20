import React from "react";
import { Composition } from "remotion";
import { Short } from "./Short";
import { timeline } from "./timeline";

/**
 * Composición principal. La duración, el fps y el tamaño salen de
 * src/timeline.json, que genera scripts/build_audio.py con las duraciones
 * reales de las voces y los planos.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="motivacion-short"
      component={Short}
      durationInFrames={timeline.totalFrames}
      fps={timeline.fps}
      width={timeline.width}
      height={timeline.height}
    />
  );
};

import React from "react";
import { Composition } from "remotion";
import { Short } from "./Short";
import { ShortRegla } from "./ShortRegla";
import { timeline } from "./timeline";
import { timelineRegla } from "./timeline-regla";

/**
 * Composiciones del proyecto. La duración, el fps y el tamaño salen de
 * src/timeline.json y src/timeline-regla.json, que genera scripts/build_audio.py
 * y scripts/build_audio_regla.py con las duraciones reales de las voces.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="motivacion-short"
        component={Short}
        durationInFrames={timeline.totalFrames}
        fps={timeline.fps}
        width={timeline.width}
        height={timeline.height}
      />
      <Composition
        id="regla-10-minutos"
        component={ShortRegla}
        durationInFrames={timelineRegla.totalFrames}
        fps={timelineRegla.fps}
        width={timelineRegla.width}
        height={timelineRegla.height}
      />
    </>
  );
};

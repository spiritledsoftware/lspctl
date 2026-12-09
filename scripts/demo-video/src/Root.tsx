import React from "react";
import { Composition } from "remotion";
import { LspctlDemo } from "./DemoVideo";
import { TOTAL_DURATION_FRAMES, VIDEO } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LspctlDemo"
      component={LspctlDemo}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};

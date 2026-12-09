import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { prismWipe } from "./components/PrismWipe";
import { Scene1GrepNoise } from "./scenes/Scene1GrepNoise";
import { Scene2WarmQuery } from "./scenes/Scene2WarmQuery";
import { Scene3PreviewDiff } from "./scenes/Scene3PreviewDiff";
import { Scene4ApplyAndGuard } from "./scenes/Scene4ApplyAndGuard";
import { Scene5InstallOutro } from "./scenes/Scene5InstallOutro";
import { SCENE_DURATIONS } from "./theme";

export const LspctlDemo: React.FC = () => {
  const wipe = prismWipe();
  const transitionTiming = linearTiming({
    durationInFrames: SCENE_DURATIONS.transitionFrames,
  });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence
        name="01 Grep Noise"
        durationInFrames={SCENE_DURATIONS.grepNoise}
      >
        <Scene1GrepNoise />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        name="02 Warm LSP Query"
        durationInFrames={SCENE_DURATIONS.warmQuery}
      >
        <Scene2WarmQuery />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        name="03 Rename Preview Diff"
        durationInFrames={SCENE_DURATIONS.previewDiff}
      >
        <Scene3PreviewDiff />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        name="04 Apply & Fail-Closed"
        durationInFrames={SCENE_DURATIONS.applyAndGuard}
      >
        <Scene4ApplyAndGuard />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        name="05 Install & Outro"
        durationInFrames={SCENE_DURATIONS.installOutro}
      >
        <Scene5InstallOutro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

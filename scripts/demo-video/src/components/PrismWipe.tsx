import type { TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { COLORS } from "../theme";

export const PrismWipePresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, never>>
> = ({ children, presentationDirection, presentationProgress }) => {
  // Smooth ease-in-out cubic for the wipe curtain
  const t =
    presentationProgress < 0.5
      ? 4 * presentationProgress * presentationProgress * presentationProgress
      : 1 - Math.pow(-2 * presentationProgress + 2, 3) / 2;

  if (presentationDirection === "exiting") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          opacity: 1 - Math.max(0, (t - 0.55) / 0.45),
        }}
      >
        {children}
      </div>
    );
  }

  const clipRight = (1 - t) * 100;
  const barLeftPercent = t * 100;
  const barVisible = presentationProgress > 0.01 && presentationProgress < 0.99;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `inset(0 ${clipRight}% 0 0)`,
        }}
      >
        {children}
      </div>
      {barVisible ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${barLeftPercent}%`,
            width: 30,
            translate: "-15px 0",
            display: "flex",
            flexDirection: "row",
            pointerEvents: "none",
          }}
        >
          <div style={{ flex: 1, backgroundColor: COLORS.vermilion }} />
          <div style={{ flex: 1, backgroundColor: COLORS.ochre }} />
          <div style={{ flex: 1, backgroundColor: COLORS.slate }} />
        </div>
      ) : null}
    </div>
  );
};

export const prismWipe = () => ({
  component: PrismWipePresentation,
  props: {} as Record<string, never>,
});

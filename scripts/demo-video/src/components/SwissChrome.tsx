import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";

export const SWISS_EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const PrismStripe: React.FC<{
  width?: number | string;
  height?: number;
}> = ({ width = 84, height = 5 }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "row",
      width,
      height,
      overflow: "hidden",
      borderRadius: 2,
    }}
  >
    <div style={{ flex: 1, backgroundColor: COLORS.vermilion }} />
    <div style={{ flex: 1, backgroundColor: COLORS.ochre }} />
    <div style={{ flex: 1, backgroundColor: COLORS.slate }} />
  </div>
);

export const SceneEyebrow: React.FC<{
  index: string;
  label: string;
  accent?: string;
  dark?: boolean;
}> = ({ index, label, accent = COLORS.vermilion, dark = false }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      fontFamily: FONTS.mono,
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: dark ? COLORS.darkSecondary : COLORS.inkSecondary,
    }}
  >
    <span
      style={{
        display: "inline-block",
        width: 10,
        height: 10,
        borderRadius: 2,
        backgroundColor: accent,
      }}
    />
    <span style={{ color: accent }}>{index}</span>
    <span style={{ opacity: 0.4 }}>/</span>
    <span>{label}</span>
  </div>
);

export const PipelineStepper: React.FC<{
  activeStep: 1 | 2 | 3;
}> = ({ activeStep }) => {
  const steps = [
    { num: 1, label: "RENAME" },
    { num: 2, label: "PREVIEW" },
    { num: 3, label: "APPLY & RECEIPT" },
  ] as const;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 22px",
        backgroundColor: COLORS.darkElevated,
        border: `1px solid ${COLORS.darkBorder}`,
        borderRadius: 10,
        fontFamily: FONTS.mono,
        fontSize: 16,
        fontWeight: 600,
        letterSpacing: "0.06em",
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
    >
      {steps.map((step, i) => {
        const isDone = step.num < activeStep;
        const isActive = step.num === activeStep;
        const activeColor =
          activeStep === 3 ? COLORS.emeraldBright : COLORS.ochreBright;
        const dotColor = isDone
          ? COLORS.emeraldBright
          : isActive
            ? activeColor
            : COLORS.darkMuted;
        const textColor = isActive
          ? COLORS.darkInk
          : isDone
            ? COLORS.emeraldBright
            : COLORS.darkMuted;

        return (
          <React.Fragment key={step.num}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 99,
                  backgroundColor: dotColor,
                  flexShrink: 0,
                }}
              />
              <span style={{ color: textColor }}>
                {step.num}. {step.label}
              </span>
            </div>
            {i < steps.length - 1 ? (
              <span style={{ color: COLORS.darkMuted, opacity: 0.6 }}>→</span>
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const TerminalWindow: React.FC<{
  title: string;
  badge?: {
    text: string;
    color: string;
    bg: string;
    border: string;
  };
  borderColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ title, badge, borderColor = COLORS.darkBorder, children, style }) => (
  <div
    style={{
      backgroundColor: COLORS.dark,
      border: `1.5px solid ${borderColor}`,
      borderRadius: 14,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    <div
      style={{
        height: 52,
        padding: "0 22px",
        backgroundColor: COLORS.darkElevated,
        borderBottom: `1px solid ${COLORS.darkBorder}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", gap: 7 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: COLORS.vermilion,
              opacity: 0.85,
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: COLORS.ochre,
              opacity: 0.85,
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: COLORS.slateSilver,
              opacity: 0.55,
            }}
          />
        </div>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 17,
            fontWeight: 500,
            color: COLORS.darkSecondary,
            marginLeft: 6,
          }}
        >
          {title}
        </span>
      </div>
      {badge ? (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: badge.color,
            backgroundColor: badge.bg,
            border: `1px solid ${badge.border}`,
            padding: "4px 12px",
            borderRadius: 6,
          }}
        >
          {badge.text}
        </div>
      ) : null}
    </div>
    <div
      style={{
        padding: "24px 28px",
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </div>
  </div>
);

export const TypedCommand: React.FC<{
  command: string;
  startFrame: number;
  charsPerFrame?: number;
  prompt?: string;
  promptColor?: string;
  fontSize?: number;
  showCursorAfter?: boolean;
}> = ({
  command,
  startFrame,
  charsPerFrame = 3.2,
  prompt = "$",
  promptColor = COLORS.ochreBright,
  fontSize = 23,
  showCursorAfter = false,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const visibleChars = Math.min(
    command.length,
    Math.floor(elapsed * charsPerFrame),
  );
  const isTyping = elapsed > 0 && visibleChars < command.length;
  const cursorOpacity = isTyping
    ? 1
    : showCursorAfter && Math.floor(frame / 15) % 2 === 0
      ? 1
      : 0;

  return (
    <div
      style={{
        fontFamily: FONTS.mono,
        fontSize,
        lineHeight: 1.5,
        color: COLORS.darkInk,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      }}
    >
      <span style={{ color: promptColor, fontWeight: 700 }}>{prompt} </span>
      <span>{command.slice(0, visibleChars)}</span>
      {cursorOpacity > 0 ? (
        <span
          style={{
            display: "inline-block",
            width: 11,
            height: fontSize * 1.05,
            backgroundColor: COLORS.ochreBright,
            verticalAlign: "text-bottom",
            marginLeft: 2,
          }}
        />
      ) : null}
    </div>
  );
};

export const AnimatedEntrance: React.FC<{
  startFrame: number;
  durationFrames?: number;
  offsetY?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  startFrame,
  durationFrames = 14,
  offsetY = 20,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: SWISS_EASE,
    },
  );

  return (
    <div
      style={{
        opacity: progress,
        translate: `0px ${(1 - progress) * offsetY}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

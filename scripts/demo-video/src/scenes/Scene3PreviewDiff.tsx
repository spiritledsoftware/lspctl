import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  AnimatedEntrance,
  PipelineStepper,
  SceneEyebrow,
  SWISS_EASE,
  TerminalWindow,
  TypedCommand,
} from "../components/SwissChrome";
import { COLORS, FONTS } from "../theme";

type DiffLine = {
  readonly kind: "file" | "hunk" | "ctx" | "del" | "add" | "spacer";
  readonly text: string;
};

const DIFF_LINES: readonly DiffLine[] = [
  { kind: "file", text: "--- tokio/src/sync/mpsc/chan.rs" },
  { kind: "file", text: "+++ tokio/src/sync/mpsc/chan.rs" },
  { kind: "hunk", text: "@@ -177,5 +177,5 @@" },
  { kind: "ctx", text: "     /// Send a message and notify the receiver." },
  { kind: "del", text: "-    pub(crate) fn send(&self, value: T) {" },
  { kind: "add", text: "+    pub(crate) fn send_value(&self, value: T) {" },
  { kind: "ctx", text: "         self.inner.send(value);" },
  { kind: "spacer", text: "" },
  { kind: "file", text: "--- tokio/src/sync/mpsc/bounded.rs" },
  { kind: "file", text: "+++ tokio/src/sync/mpsc/bounded.rs" },
  { kind: "hunk", text: "@@ -929,4 +929,4 @@" },
  { kind: "ctx", text: "         // Send the message" },
  { kind: "del", text: "-        self.chan.send(message);" },
  { kind: "add", text: "+        self.chan.send_value(message);" },
  { kind: "hunk", text: "@@ -1721,4 +1721,4 @@" },
  { kind: "del", text: "-        self.chan.send(value);" },
  { kind: "add", text: "+        self.chan.send_value(value);" },
  { kind: "hunk", text: "@@ -1846,4 +1846,4 @@" },
  { kind: "del", text: "-        chan.send(value);" },
  { kind: "add", text: "+        chan.send_value(value);" },
  { kind: "spacer", text: "" },
  { kind: "file", text: "--- tokio/src/sync/mpsc/unbounded.rs" },
  { kind: "file", text: "+++ tokio/src/sync/mpsc/unbounded.rs" },
  { kind: "hunk", text: "@@ -549,4 +549,4 @@" },
  { kind: "del", text: "-        self.chan.send(message);" },
  { kind: "add", text: "+        self.chan.send_value(message);" },
  { kind: "ctx", text: "         Ok(())" },
];

export const Scene3PreviewDiff: React.FC = () => {
  const frame = useCurrentFrame();

  const previewJsonOpacity = interpolate(frame, [46, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const rightPanelProgress = interpolate(frame, [62, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  // Hold chan.rs + bounded.rs top cleanly, then scroll to show bounded.rs + unbounded.rs
  const diffScrollY = interpolate(frame, [126, 200], [0, -175], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const badgeProgress = interpolate(frame, [56, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const renameCmd = [
    "lspctl rename --workspace . --server rust \\",
    "  --file tokio/src/sync/mpsc/chan.rs \\",
    "  --line 179 --column 18 --new-name send_value",
  ].join("\n");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.dark,
        padding: "54px 96px 52px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <AnimatedEntrance startFrame={0} durationFrames={12} offsetY={12}>
            <SceneEyebrow
              index="03"
              label="GUARDED MUTATIONS"
              accent={COLORS.ochreBright}
              dark
            />
          </AnimatedEntrance>
          <AnimatedEntrance startFrame={4} durationFrames={15} offsetY={18}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: COLORS.darkInk,
                marginTop: 12,
                whiteSpace: "nowrap",
              }}
            >
              Preview every edit before touching disk.
            </div>
          </AnimatedEntrance>
        </div>

        <AnimatedEntrance startFrame={4} durationFrames={14} offsetY={10}>
          <PipelineStepper activeStep={2} />
        </AnimatedEntrance>
      </div>

      {/* Main Split Stage */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          marginTop: 28,
          display: "flex",
          gap: 26,
          alignItems: "stretch",
        }}
      >
        {/* Left: Rename Command + Immutable Preview JSON */}
        <AnimatedEntrance
          startFrame={8}
          durationFrames={15}
          offsetY={20}
          style={{
            flex: 0.92,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <TerminalWindow
            title="1. propose rename"
            borderColor={COLORS.ochreBorder}
            style={{ width: "100%", flex: 1, minHeight: 0 }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flex: 1,
                minHeight: 0,
              }}
            >
              <div>
                <TypedCommand
                  command={renameCmd}
                  startFrame={14}
                  charsPerFrame={4.4}
                  fontSize={19}
                />

                <div
                  style={{
                    opacity: previewJsonOpacity,
                    marginTop: 22,
                    padding: "18px 20px",
                    backgroundColor: COLORS.darkElevated,
                    border: `1px solid ${COLORS.darkBorder}`,
                    borderRadius: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    lineHeight: 1.58,
                  }}
                >
                  <div style={{ color: COLORS.darkSecondary }}>{"{"}</div>
                  <div style={{ paddingLeft: 20 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;ok&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.emeraldBright }}>true</span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 20 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;outcome&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.ochreBright, fontWeight: 700 }}>
                      &quot;previewed&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 20 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;result&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: {"{"}</span>
                  </div>
                  <div style={{ paddingLeft: 40 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;previewId&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.syntaxString }}>
                      &quot;prv_6fd7e71aa29bec3c...&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 40 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;summary&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>
                      : {"{ "}
                    </span>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;filesChanged&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.darkInk, fontWeight: 700 }}>
                      3
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>, </span>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;textEdits&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.darkInk, fontWeight: 700 }}>
                      5
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>{" },"}</span>
                  </div>
                  <div style={{ paddingLeft: 40 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;conflicts&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: [], </span>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;staleReasons&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: []</span>
                  </div>
                  <div style={{ paddingLeft: 20, color: COLORS.darkSecondary }}>
                    {"}"}
                  </div>
                  <div style={{ color: COLORS.darkSecondary }}>{"}"}</div>
                </div>
              </div>

              {/* Immutable Preview Callout */}
              <div
                style={{
                  opacity: badgeProgress,
                  translate: `0px ${(1 - badgeProgress) * 14}px`,
                  padding: "16px 20px",
                  backgroundColor: COLORS.ochreBg,
                  border: `1.5px solid ${COLORS.ochreBorder}`,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: COLORS.ochreBright,
                    letterSpacing: "0.05em",
                  }}
                >
                  DISK UNCHANGED
                </span>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 18,
                    color: COLORS.darkInk,
                  }}
                >
                  Immutable Preview persisted for inspection
                </span>
              </div>
            </div>
          </TerminalWindow>
        </AnimatedEntrance>

        {/* Right: lspctl preview show Contextual Unified Diff */}
        <div
          style={{
            flex: 1.18,
            opacity: rightPanelProgress,
            translate: `${(1 - rightPanelProgress) * 28}px 0px`,
            display: "flex",
          }}
        >
          <TerminalWindow
            title="2. lspctl preview show prv_6fd7e71aa29bec3c..."
            badge={{
              text: "3 FILES · 5 SEMANTIC EDITS",
              color: COLORS.emeraldBright,
              bg: COLORS.emeraldBg,
              border: COLORS.emeraldBorder,
            }}
            borderColor={COLORS.darkBorder}
            style={{ width: "100%", height: "100%" }}
          >
            <div
              style={{
                height: "100%",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  translate: `0px ${diffScrollY}px`,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  lineHeight: 1.56,
                }}
              >
                {DIFF_LINES.map((line, i) => {
                  if (line.kind === "spacer") {
                    return <div key={i} style={{ height: 14 }} />;
                  }

                  let color: string = COLORS.darkSecondary;
                  let bg = "transparent";
                  let borderLeft = "3px solid transparent";
                  let weight = 400;

                  if (line.kind === "file") {
                    color = COLORS.darkInk;
                    weight = 700;
                  } else if (line.kind === "hunk") {
                    color = COLORS.syntaxKey;
                    weight = 500;
                  } else if (line.kind === "del") {
                    color = "#FF9B85";
                    bg = "rgba(224, 78, 38, 0.2)";
                    borderLeft = `3px solid ${COLORS.vermilionBright}`;
                    weight = 600;
                  } else if (line.kind === "add") {
                    color = "#7EE787";
                    bg = "rgba(46, 160, 67, 0.2)";
                    borderLeft = `3px solid ${COLORS.emeraldBright}`;
                    weight = 600;
                  }

                  return (
                    <div
                      key={i}
                      style={{
                        color,
                        backgroundColor: bg,
                        borderLeft,
                        fontWeight: weight,
                        padding: "2px 14px",
                        borderRadius: 4,
                        whiteSpace: "pre",
                      }}
                    >
                      {line.text}
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 44,
                  background: `linear-gradient(to bottom, transparent, ${COLORS.dark})`,
                  pointerEvents: "none",
                }}
              />
            </div>
          </TerminalWindow>
        </div>
      </div>
    </AbsoluteFill>
  );
};

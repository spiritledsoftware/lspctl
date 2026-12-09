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

const CHECK_ITEMS = [
  "Preconditions rechecked before write",
  "Workspace-confined filesystem edits",
  "Durable Receipt stored on disk",
] as const;

export const Scene4ApplyAndGuard: React.FC = () => {
  const frame = useCurrentFrame();

  const applyJsonOpacity = interpolate(frame, [38, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const rightCardProgress = interpolate(frame, [92, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const staleJsonOpacity = interpolate(frame, [132, 146], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const staleStampProgress = interpolate(frame, [152, 168], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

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
              index="04"
              label="APPLY & FAIL-CLOSED SAFETY"
              accent={COLORS.emeraldBright}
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
              Apply with a Receipt. Fail closed on drift.
            </div>
          </AnimatedEntrance>
        </div>

        <AnimatedEntrance startFrame={4} durationFrames={14} offsetY={10}>
          <PipelineStepper activeStep={3} />
        </AnimatedEntrance>
      </div>

      {/* 2-Card Comparison Stage */}
      <div
        style={{
          flex: 1,
          marginTop: 30,
          display: "flex",
          gap: 28,
          alignItems: "stretch",
        }}
      >
        {/* Left Card: Clean Apply + Receipt */}
        <AnimatedEntrance
          startFrame={8}
          durationFrames={15}
          offsetY={22}
          style={{ flex: 1, display: "flex" }}
        >
          <TerminalWindow
            title="clean workspace · apply Preview"
            badge={{
              text: "EXIT 0 · APPLIED",
              color: COLORS.emeraldBright,
              bg: COLORS.emeraldBg,
              border: COLORS.emeraldBorder,
            }}
            borderColor={COLORS.emeraldBorder}
            style={{ width: "100%", height: "100%" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
              }}
            >
              <div>
                <TypedCommand
                  command="lspctl apply prv_6fd7e71aa29bec3c6aa01caccb729513"
                  startFrame={14}
                  charsPerFrame={3.4}
                  fontSize={20}
                />

                <div
                  style={{
                    opacity: applyJsonOpacity,
                    marginTop: 22,
                    padding: "20px 22px",
                    backgroundColor: COLORS.darkElevated,
                    border: `1px solid ${COLORS.darkBorder}`,
                    borderRadius: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 19.5,
                    lineHeight: 1.62,
                  }}
                >
                  <div style={{ color: COLORS.darkSecondary }}>{"{"}</div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;ok&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.emeraldBright, fontWeight: 700 }}>
                      true
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>, </span>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;outcome&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.emeraldBright, fontWeight: 700 }}>
                      &quot;applied&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;result&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: {"{"}</span>
                  </div>
                  <div style={{ paddingLeft: 44 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;receiptId&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.syntaxString }}>
                      &quot;prv_6fd7e71aa29bec3c...&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 44 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;filesystemState&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.emeraldBright }}>
                      &quot;changed&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 44 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;sessionSynchronized&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.emeraldBright }}>true</span>
                  </div>
                  <div style={{ paddingLeft: 22, color: COLORS.darkSecondary }}>
                    {"}"}
                  </div>
                  <div style={{ color: COLORS.darkSecondary }}>{"}"}</div>
                </div>
              </div>

              {/* Verified Guarantees */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginTop: 18,
                }}
              >
                {CHECK_ITEMS.map((item, idx) => {
                  const start = 56 + idx * 10;
                  const op = interpolate(frame, [start, start + 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  const y = interpolate(frame, [start, start + 10], [10, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: SWISS_EASE,
                  });

                  return (
                    <div
                      key={item}
                      style={{
                        opacity: op,
                        translate: `0px ${y}px`,
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "12px 16px",
                        backgroundColor: COLORS.emeraldBg,
                        border: `1px solid ${COLORS.emeraldBorder}`,
                        borderRadius: 8,
                        fontFamily: FONTS.sans,
                        fontSize: 20,
                        fontWeight: 500,
                        color: COLORS.darkInk,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontWeight: 700,
                          color: COLORS.emeraldBright,
                        }}
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </TerminalWindow>
        </AnimatedEntrance>

        {/* Right Card: Stale Preview Rejection */}
        <div
          style={{
            flex: 1,
            opacity: rightCardProgress,
            translate: `${(1 - rightCardProgress) * 32}px 0px`,
            display: "flex",
          }}
        >
          <TerminalWindow
            title="if a file changed after preview"
            badge={{
              text: "EXIT 6 · FAIL CLOSED",
              color: COLORS.vermilionBright,
              bg: COLORS.vermilionBg,
              border: COLORS.vermilionBorder,
            }}
            borderColor={COLORS.vermilionBorder}
            style={{ width: "100%", height: "100%" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
              }}
            >
              <div>
                <div
                  style={{
                    padding: "9px 14px",
                    backgroundColor: COLORS.vermilionBg,
                    borderLeft: `3px solid ${COLORS.vermilionBright}`,
                    borderRadius: 6,
                    marginBottom: 16,
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    color: COLORS.darkInk,
                  }}
                >
                  <span
                    style={{
                      color: COLORS.vermilionBright,
                      fontWeight: 700,
                      marginRight: 10,
                    }}
                  >
                    DISK DRIFT
                  </span>
                  <span>tokio/src/sync/mpsc/bounded.rs edited externally</span>
                </div>

                <TypedCommand
                  command="lspctl apply prv_6fd7e71aa29bec3c6aa01caccb729513"
                  startFrame={106}
                  charsPerFrame={3.6}
                  promptColor={COLORS.vermilionBright}
                  fontSize={20}
                />

                <div
                  style={{
                    opacity: staleJsonOpacity,
                    marginTop: 20,
                    padding: "20px 22px",
                    backgroundColor: COLORS.darkElevated,
                    border: `1px solid ${COLORS.vermilionBorder}`,
                    borderRadius: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    lineHeight: 1.58,
                  }}
                >
                  <div style={{ color: COLORS.darkSecondary }}>{"{"}</div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;ok&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span
                      style={{ color: COLORS.vermilionBright, fontWeight: 700 }}
                    >
                      false
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 22 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;error&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: {"{"}</span>
                  </div>
                  <div style={{ paddingLeft: 44 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;code&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span
                      style={{ color: COLORS.vermilionBright, fontWeight: 700 }}
                    >
                      &quot;preview_stale&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 44 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;retry&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.ochreBright }}>
                      &quot;after_change&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 44 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;data&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: {"{"}</span>
                  </div>
                  <div style={{ paddingLeft: 66 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;reasons&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: [{"{"}</span>
                  </div>
                  <div style={{ paddingLeft: 88 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;code&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.syntaxString }}>
                      &quot;resource_content&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>,</span>
                  </div>
                  <div style={{ paddingLeft: 88 }}>
                    <span style={{ color: COLORS.syntaxKey }}>
                      &quot;path&quot;
                    </span>
                    <span style={{ color: COLORS.darkSecondary }}>: </span>
                    <span style={{ color: COLORS.darkInk }}>
                      &quot;tokio/src/sync/mpsc/bounded.rs&quot;
                    </span>
                  </div>
                  <div style={{ paddingLeft: 66, color: COLORS.darkSecondary }}>
                    {"}]"}
                  </div>
                  <div style={{ paddingLeft: 44, color: COLORS.darkSecondary }}>
                    {"}"}
                  </div>
                  <div style={{ paddingLeft: 22, color: COLORS.darkSecondary }}>
                    {"}"}
                  </div>
                  <div style={{ color: COLORS.darkSecondary }}>{"}"}</div>
                </div>
              </div>

              <div
                style={{
                  opacity: staleStampProgress,
                  translate: `0px ${(1 - staleStampProgress) * 14}px`,
                  padding: "16px 20px",
                  backgroundColor: COLORS.vermilion,
                  color: COLORS.bone,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                  }}
                >
                  ZERO FILES WRITTEN
                </span>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 19,
                    fontWeight: 600,
                  }}
                >
                  No force-apply path. Re-preview safely.
                </span>
              </div>
            </div>
          </TerminalWindow>
        </div>
      </div>
    </AbsoluteFill>
  );
};

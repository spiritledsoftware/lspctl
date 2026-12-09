import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  AnimatedEntrance,
  SceneEyebrow,
  SWISS_EASE,
  TerminalWindow,
  TypedCommand,
} from "../components/SwissChrome";
import { COLORS, FONTS } from "../theme";

type LocationRow = {
  readonly path: string;
  readonly line: number;
  readonly col: number;
  readonly role: string;
};

const LOCATIONS: readonly LocationRow[] = [
  {
    path: "tokio/src/sync/mpsc/chan.rs",
    line: 179,
    col: 18,
    role: "declaration",
  },
  {
    path: "tokio/src/sync/mpsc/bounded.rs",
    line: 931,
    col: 18,
    role: "call site",
  },
  {
    path: "tokio/src/sync/mpsc/bounded.rs",
    line: 1723,
    col: 18,
    role: "call site",
  },
  {
    path: "tokio/src/sync/mpsc/bounded.rs",
    line: 1848,
    col: 13,
    role: "call site",
  },
  {
    path: "tokio/src/sync/mpsc/unbounded.rs",
    line: 551,
    col: 18,
    role: "call site",
  },
];

export const Scene2WarmQuery: React.FC = () => {
  const frame = useCurrentFrame();

  const jsonOpacity = interpolate(frame, [52, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const statProgress = interpolate(frame, [78, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const cmdText = [
    "lspctl references --workspace . --server rust \\",
    "  --file tokio/src/sync/mpsc/chan.rs --line 179 --column 18 \\",
    "  --include-declaration true",
  ].join("\n");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bone,
        padding: "56px 96px 52px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Header Row */}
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
              index="02"
              label="SEMANTIC QUERIES"
              accent={COLORS.ochre}
            />
          </AnimatedEntrance>
          <AnimatedEntrance startFrame={4} durationFrames={15} offsetY={18}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 70,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: COLORS.ink,
                marginTop: 14,
              }}
            >
              Ask the language server instead.
            </div>
          </AnimatedEntrance>
          <AnimatedEntrance startFrame={9} durationFrames={15} offsetY={14}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 27,
                color: COLORS.inkSecondary,
                marginTop: 10,
              }}
            >
              One versioned JSON object per call. Warm background Owner. Zero
              MCP setup.
            </div>
          </AnimatedEntrance>
        </div>

        <AnimatedEntrance startFrame={6} durationFrames={16} offsetY={10}>
          <Img
            src={staticFile("lockup-light.png")}
            style={{
              height: 112,
              width: "auto",
              objectFit: "contain",
              marginTop: 4,
            }}
          />
        </AnimatedEntrance>
      </div>

      {/* Main 2-Column Content */}
      <div
        style={{
          flex: 1,
          marginTop: 30,
          display: "flex",
          gap: 28,
          alignItems: "stretch",
        }}
      >
        {/* Terminal Column */}
        <AnimatedEntrance
          startFrame={10}
          durationFrames={16}
          offsetY={22}
          style={{ flex: 1.75, display: "flex" }}
        >
          <TerminalWindow
            title="lspctl · warm Owner · rust-analyzer"
            badge={{
              text: "WARM SESSION · NO COLD START",
              color: COLORS.ochreBright,
              bg: COLORS.ochreBg,
              border: COLORS.ochreBorder,
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <TypedCommand
              command={cmdText}
              startFrame={16}
              charsPerFrame={4.2}
              fontSize={21}
            />

            {/* JSON Envelope */}
            <div
              style={{
                opacity: jsonOpacity,
                marginTop: 22,
                padding: "20px 22px",
                backgroundColor: COLORS.darkElevated,
                border: `1px solid ${COLORS.darkBorder}`,
                borderRadius: 10,
                fontFamily: FONTS.mono,
                fontSize: 20,
                lineHeight: 1.55,
              }}
            >
              <div style={{ color: COLORS.darkSecondary }}>{"{"}</div>
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: COLORS.syntaxKey }}>
                  &quot;schemaVersion&quot;
                </span>
                <span style={{ color: COLORS.darkSecondary }}>: </span>
                <span style={{ color: COLORS.syntaxNumber }}>1</span>
                <span style={{ color: COLORS.darkSecondary }}>, </span>
                <span style={{ color: COLORS.syntaxKey }}>&quot;ok&quot;</span>
                <span style={{ color: COLORS.darkSecondary }}>: </span>
                <span style={{ color: COLORS.emeraldBright, fontWeight: 700 }}>
                  true
                </span>
                <span style={{ color: COLORS.darkSecondary }}>, </span>
                <span style={{ color: COLORS.syntaxKey }}>
                  &quot;method&quot;
                </span>
                <span style={{ color: COLORS.darkSecondary }}>: </span>
                <span style={{ color: COLORS.syntaxString }}>
                  &quot;textDocument/references&quot;
                </span>
                <span style={{ color: COLORS.darkSecondary }}>,</span>
              </div>
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: COLORS.syntaxKey }}>&quot;page&quot;</span>
                <span style={{ color: COLORS.darkSecondary }}>: {"{ "}</span>
                <span style={{ color: COLORS.syntaxKey }}>
                  &quot;returned&quot;
                </span>
                <span style={{ color: COLORS.darkSecondary }}>: </span>
                <span style={{ color: COLORS.emeraldBright, fontWeight: 700 }}>
                  5
                </span>
                <span style={{ color: COLORS.darkSecondary }}>, </span>
                <span style={{ color: COLORS.syntaxKey }}>
                  &quot;complete&quot;
                </span>
                <span style={{ color: COLORS.darkSecondary }}>: </span>
                <span style={{ color: COLORS.emeraldBright }}>true</span>
                <span style={{ color: COLORS.darkSecondary }}>{" },"}</span>
              </div>
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: COLORS.syntaxKey }}>
                  &quot;result&quot;
                </span>
                <span style={{ color: COLORS.darkSecondary }}>: [</span>
              </div>

              <div
                style={{
                  paddingLeft: 44,
                  marginTop: 6,
                  marginBottom: 6,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                {LOCATIONS.map((loc, idx) => {
                  const rowStart = 60 + idx * 7;
                  const rowOp = interpolate(
                    frame,
                    [rowStart, rowStart + 8],
                    [0, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    },
                  );
                  const rowX = interpolate(
                    frame,
                    [rowStart, rowStart + 9],
                    [-12, 0],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: SWISS_EASE,
                    },
                  );

                  return (
                    <div
                      key={`${loc.path}:${loc.line}`}
                      style={{
                        opacity: rowOp,
                        translate: `${rowX}px 0px`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "5px 12px",
                        borderRadius: 6,
                        backgroundColor: "rgba(46, 160, 67, 0.08)",
                        border: `1px solid ${COLORS.emeraldBorder}`,
                      }}
                    >
                      <div>
                        <span style={{ color: COLORS.darkSecondary }}>
                          {"{ "}
                        </span>
                        <span style={{ color: COLORS.syntaxString }}>
                          &quot;{loc.path}&quot;
                        </span>
                        <span style={{ color: COLORS.darkSecondary }}>, </span>
                        <span style={{ color: COLORS.syntaxKey }}>line</span>
                        <span style={{ color: COLORS.darkSecondary }}>: </span>
                        <span style={{ color: COLORS.darkInk, fontWeight: 700 }}>
                          {loc.line}
                        </span>
                        <span style={{ color: COLORS.darkSecondary }}>, </span>
                        <span style={{ color: COLORS.syntaxKey }}>col</span>
                        <span style={{ color: COLORS.darkSecondary }}>: </span>
                        <span style={{ color: COLORS.darkInk }}>{loc.col}</span>
                        <span style={{ color: COLORS.darkSecondary }}>
                          {" }"}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color:
                            idx === 0
                              ? COLORS.ochreBright
                              : COLORS.emeraldBright,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {loc.role}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div style={{ paddingLeft: 24, color: COLORS.darkSecondary }}>
                ]
              </div>
              <div style={{ color: COLORS.darkSecondary }}>{"}"}</div>
            </div>
          </TerminalWindow>
        </AnimatedEntrance>

        {/* Right Editorial Metrics Rail */}
        <div
          style={{
            flex: 0.72,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 20,
            opacity: statProgress,
            translate: `0px ${(1 - statProgress) * 20}px`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.dark,
              borderRadius: 14,
              padding: "28px 30px",
              borderTop: `5px solid ${COLORS.emerald}`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 76,
                fontWeight: 700,
                color: COLORS.emeraldBright,
                lineHeight: 0.95,
              }}
            >
              5
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 25,
                fontWeight: 700,
                color: COLORS.darkInk,
                marginTop: 12,
              }}
            >
              Exact semantic locations
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 19,
                color: COLORS.darkSecondary,
                marginTop: 6,
                lineHeight: 1.4,
              }}
            >
              Zero false positives across oneshot, watch, broadcast, or UDP.
            </div>
          </div>

          <div
            style={{
              backgroundColor: COLORS.boneCard,
              border: `1.5px solid ${COLORS.boneBorder}`,
              borderRadius: 14,
              padding: "24px 28px",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.vermilion,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Warm per-workspace Owner
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 19,
                  color: COLORS.ink,
                  marginTop: 5,
                  lineHeight: 1.4,
                }}
              >
                Reuses your language server between calls and exits when idle.
              </div>
            </div>

            <div
              style={{
                height: 1,
                backgroundColor: COLORS.boneBorder,
              }}
            />

            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.ochre,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                JSON-only contract
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 19,
                  color: COLORS.ink,
                  marginTop: 5,
                  lineHeight: 1.4,
                }}
              >
                Stable exit codes, offline schema, and zero prose parsing.
              </div>
            </div>

            <div
              style={{
                height: 1,
                backgroundColor: COLORS.boneBorder,
              }}
            />

            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.slate,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Full LSP surface
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16.5,
                  color: COLORS.inkSecondary,
                  marginTop: 6,
                  lineHeight: 1.55,
                }}
              >
                definition · references · hover · symbols · diagnostics · raw
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

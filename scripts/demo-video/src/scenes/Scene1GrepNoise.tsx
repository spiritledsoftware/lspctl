import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  AnimatedEntrance,
  SceneEyebrow,
  SWISS_EASE,
  TerminalWindow,
  TypedCommand,
} from "../components/SwissChrome";
import { COLORS, FONTS } from "../theme";

type GrepRow = {
  readonly file: string;
  readonly line: string;
  readonly code: string;
  readonly matchType: string;
  readonly isTarget?: boolean;
};

const GREP_ROWS: readonly GrepRow[] = [
  {
    file: "tokio/src/sync/oneshot.rs",
    line: "412",
    code: "self.inner.send(t)",
    matchType: "oneshot::Sender",
  },
  {
    file: "tokio/src/sync/watch.rs",
    line: "289",
    code: "tx.send(value)",
    matchType: "watch::Sender",
  },
  {
    file: "tokio/src/sync/broadcast.rs",
    line: "614",
    code: "self.shared.send(val)",
    matchType: "broadcast::Sender",
  },
  {
    file: "tokio/src/net/udp.rs",
    line: "781",
    code: "socket.send(buf).await",
    matchType: "UdpSocket",
  },
  {
    file: "tokio/src/sync/mpsc/chan.rs",
    line: "179",
    code: "pub(crate) fn send(&self, value: T)",
    matchType: "target Tx::send",
    isTarget: true,
  },
  {
    file: "tokio/src/sync/mpsc/bounded.rs",
    line: "742",
    code: "self.send(value).await",
    matchType: "mpsc::Sender (public)",
  },
  {
    file: "tokio/src/sync/mpsc/unbounded.rs",
    line: "204",
    code: "tx.send(message)",
    matchType: "UnboundedSender",
  },
  {
    file: "tokio/src/net/unix/datagram.rs",
    line: "518",
    code: "self.io.send(buf).await",
    matchType: "UnixDatagram",
  },
  {
    file: "tokio/src/sync/mpsc/bounded.rs",
    line: "819",
    code: "permit.send(value)",
    matchType: "Permit::send",
  },
];

export const Scene1GrepNoise: React.FC = () => {
  const frame = useCurrentFrame();

  const matchCount = Math.round(
    interpolate(frame, [42, 118], [0, 187], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: SWISS_EASE,
    }),
  );

  const callCount = Math.round(
    interpolate(frame, [48, 125], [1, 12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const counterOpacity = interpolate(frame, [38, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bannerProgress = interpolate(frame, [126, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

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
              index="01"
              label="THE PROBLEM"
              accent={COLORS.vermilion}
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
              Stop grepping overloaded symbols.
            </div>
          </AnimatedEntrance>
          <AnimatedEntrance startFrame={9} durationFrames={15} offsetY={14}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 27,
                fontWeight: 400,
                color: COLORS.inkSecondary,
                marginTop: 10,
              }}
            >
              An agent trying to rename{" "}
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontWeight: 600,
                  color: COLORS.ink,
                }}
              >
                Tx::send
              </span>{" "}
              in{" "}
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontWeight: 500,
                  color: COLORS.ink,
                }}
              >
                tokio-rs/tokio
              </span>{" "}
              with text search.
            </div>
          </AnimatedEntrance>
        </div>

        {/* Live Match Counter Pill */}
        <div
          style={{
            opacity: counterOpacity,
            display: "flex",
            gap: 16,
            marginTop: 10,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.dark,
              border: `2px solid ${COLORS.vermilion}`,
              borderRadius: 12,
              padding: "14px 22px",
              minWidth: 210,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 44,
                fontWeight: 700,
                color: COLORS.vermilionBright,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {matchCount}
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: COLORS.darkSecondary,
                marginTop: 6,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              text matches
            </div>
          </div>

          <div
            style={{
              backgroundColor: COLORS.boneCard,
              border: `1.5px solid ${COLORS.boneBorder}`,
              borderRadius: 12,
              padding: "14px 22px",
              minWidth: 185,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 44,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {callCount}
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: COLORS.inkSecondary,
                marginTop: 6,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              grep turns
            </div>
          </div>
        </div>
      </div>

      {/* Center Terminal Window */}
      <AnimatedEntrance
        startFrame={12}
        durationFrames={16}
        offsetY={24}
        style={{ flex: 1, marginTop: 28, marginBottom: 22, display: "flex" }}
      >
        <TerminalWindow
          title="opencode · tokio-rs/tokio"
          badge={{
            text: "NO LSP · TEXT SEARCH ONLY",
            color: COLORS.vermilionBright,
            bg: COLORS.vermilionBg,
            border: COLORS.vermilionBorder,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          {/* Agent task line */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 16px",
              backgroundColor: COLORS.darkSurface,
              borderLeft: `3px solid ${COLORS.ochre}`,
              borderRadius: 6,
              marginBottom: 18,
              fontFamily: FONTS.mono,
              fontSize: 20,
              color: COLORS.darkInk,
            }}
          >
            <span style={{ color: COLORS.ochreBright, fontWeight: 700 }}>
              PROMPT
            </span>
            <span>
              Rename{" "}
              <span style={{ color: COLORS.syntaxKey }}>
                tokio::sync::mpsc::chan::Tx::send
              </span>{" "}
              to <span style={{ color: COLORS.emeraldBright }}>send_value</span>{" "}
              across semantic references.
            </span>
          </div>

          <TypedCommand
            command={`rg -n '\\.send\\(|fn send\\(' tokio/src`}
            startFrame={20}
            charsPerFrame={2.4}
            fontSize={22}
          />

          {/* Streaming grep noise */}
          <div
            style={{
              marginTop: 18,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {GREP_ROWS.map((row, idx) => {
              const rowStart = 40 + idx * 7;
              const rowOpacity = interpolate(
                frame,
                [rowStart, rowStart + 7],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              const rowY = interpolate(
                frame,
                [rowStart, rowStart + 8],
                [10, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: SWISS_EASE,
                },
              );

              return (
                <div
                  key={`${row.file}:${row.line}`}
                  style={{
                    opacity: rowOpacity,
                    translate: `0px ${rowY}px`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px 14px",
                    borderRadius: 6,
                    backgroundColor: row.isTarget
                      ? "rgba(235, 176, 67, 0.1)"
                      : "rgba(255, 255, 255, 0.02)",
                    border: row.isTarget
                      ? `1px solid ${COLORS.ochreBorder}`
                      : "1px solid transparent",
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      overflow: "hidden",
                    }}
                  >
                    <span
                      style={{
                        color: COLORS.syntaxKey,
                        minWidth: 385,
                      }}
                    >
                      {row.file}
                      <span style={{ color: COLORS.darkMuted }}>
                        :{row.line}
                      </span>
                    </span>
                    <span style={{ color: COLORS.darkInk }}>{row.code}</span>
                  </div>

                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      padding: "3px 10px",
                      borderRadius: 5,
                      color: row.isTarget
                        ? COLORS.ochreBright
                        : COLORS.vermilionBright,
                      backgroundColor: row.isTarget
                        ? COLORS.ochreBg
                        : COLORS.vermilionBg,
                      border: `1px solid ${
                        row.isTarget
                          ? COLORS.ochreBorder
                          : COLORS.vermilionBorder
                      }`,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.isTarget ? `✓ ${row.matchType}` : `✗ ${row.matchType}`}
                  </span>
                </div>
              );
            })}
          </div>
        </TerminalWindow>
      </AnimatedEntrance>

      {/* Bottom Punchline Banner */}
      <div
        style={{
          opacity: bannerProgress,
          translate: `0px ${(1 - bannerProgress) * 18}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: COLORS.vermilion,
          color: COLORS.bone,
          padding: "16px 28px",
          borderRadius: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.01em",
          }}
        >
          Text search sees strings, not types.
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 600,
            opacity: 0.95,
          }}
        >
          187 text matches for 5 real call sites
        </div>
      </div>
    </AbsoluteFill>
  );
};

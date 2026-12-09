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
  PrismStripe,
  SceneEyebrow,
  SWISS_EASE,
  TerminalWindow,
  TypedCommand,
} from "../components/SwissChrome";
import { COLORS, FONTS } from "../theme";

const PILLAR_CARDS = [
  {
    eyebrow: "ANY CODING AGENT",
    accent: COLORS.vermilion,
    headline: "Antigravity · OpenCode · Claude Code · Codex",
    detail: "Works anywhere an agent can run shell commands and parse JSON.",
  },
  {
    eyebrow: "ANY STDIO LANGUAGE SERVER",
    accent: COLORS.ochre,
    headline: "rust-analyzer · tsserver · basedpyright",
    detail: "Launches installed servers per workspace with warm session reuse.",
  },
  {
    eyebrow: "BUILT FOR REPO SAFETY",
    accent: COLORS.slate,
    headline: "Declaration-bound Trust · Zero MCP lock-in",
    detail: "Committed .lspctl.toml configs require explicit per-workspace approval.",
  },
] as const;

export const Scene5InstallOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (frames 0..138): Install & Ecosystem
  // Phase B (frames 138..245): Clean Swiss Brand End Card
  const phaseAOpacity = interpolate(frame, [126, 142], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phaseBOpacity = interpolate(frame, [138, 156], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const phaseBScale = interpolate(frame, [138, 162], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  const skillOutputOpacity = interpolate(frame, [56, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SWISS_EASE,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bone,
      }}
    >
      {/* PHASE A: Install + Harnesses */}
      <AbsoluteFill
        style={{
          opacity: phaseAOpacity,
          padding: "56px 96px 54px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 28,
        }}
      >
        <div>
          <AnimatedEntrance startFrame={0} durationFrames={12} offsetY={12}>
            <SceneEyebrow
              index="05"
              label="GET STARTED"
              accent={COLORS.vermilion}
            />
          </AnimatedEntrance>
          <AnimatedEntrance startFrame={4} durationFrames={15} offsetY={18}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: COLORS.ink,
                marginTop: 14,
              }}
            >
              One CLI. Any coding agent.
            </div>
          </AnimatedEntrance>
          <AnimatedEntrance startFrame={8} durationFrames={15} offsetY={14}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 27,
                color: COLORS.inkSecondary,
                marginTop: 10,
              }}
            >
              Install the single Rust binary and drop the bundled skill into any
              repo.
            </div>
          </AnimatedEntrance>
        </div>

        <AnimatedEntrance
          startFrame={10}
          durationFrames={15}
          offsetY={20}
          style={{ flex: 1, display: "flex" }}
        >
          <TerminalWindow
            title="install & register agent skill"
            badge={{
              text: "LINUX · MACOS · WINDOWS",
              color: COLORS.ochreBright,
              bg: COLORS.ochreBg,
              border: COLORS.ochreBorder,
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 16,
                flex: 1,
              }}
            >
              <TypedCommand
                command="brew install spiritledsoftware/tap/lspctl"
                startFrame={14}
                charsPerFrame={3.5}
                fontSize={25}
              />
              <TypedCommand
                command="lspctl skill install"
                startFrame={34}
                charsPerFrame={2.8}
                fontSize={25}
              />

              <div
                style={{
                  opacity: skillOutputOpacity,
                  marginTop: 6,
                  padding: "18px 22px",
                  backgroundColor: COLORS.darkElevated,
                  border: `1px solid ${COLORS.emeraldBorder}`,
                  borderRadius: 10,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  lineHeight: 1.6,
                  color: COLORS.darkInk,
                }}
              >
                <div style={{ color: COLORS.darkSecondary }}>{"{"}</div>
                <div style={{ paddingLeft: 24 }}>
                  <span style={{ color: COLORS.syntaxKey }}>&quot;ok&quot;</span>
                  <span style={{ color: COLORS.darkSecondary }}>: </span>
                  <span style={{ color: COLORS.emeraldBright, fontWeight: 700 }}>
                    true
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>, </span>
                  <span style={{ color: COLORS.syntaxKey }}>
                    &quot;result&quot;
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>: {"{"}</span>
                </div>
                <div style={{ paddingLeft: 48 }}>
                  <span style={{ color: COLORS.syntaxKey }}>
                    &quot;resolvedPath&quot;
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>: </span>
                  <span style={{ color: COLORS.syntaxString }}>
                    &quot;.agent/skills/lspctl&quot;
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>, </span>
                  <span style={{ color: COLORS.syntaxKey }}>
                    &quot;skillVersion&quot;
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>: </span>
                  <span style={{ color: COLORS.syntaxString }}>
                    &quot;0.1.3&quot;
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>, </span>
                  <span style={{ color: COLORS.syntaxKey }}>
                    &quot;outcome&quot;
                  </span>
                  <span style={{ color: COLORS.darkSecondary }}>: </span>
                  <span style={{ color: COLORS.emeraldBright }}>
                    &quot;installed&quot;
                  </span>
                </div>
                <div style={{ paddingLeft: 24, color: COLORS.darkSecondary }}>
                  {"}"}
                </div>
                <div style={{ color: COLORS.darkSecondary }}>{"}"}</div>
              </div>
            </div>
          </TerminalWindow>
        </AnimatedEntrance>

        {/* 3-Column Swiss Capability Grid */}
        <div
          style={{
            display: "flex",
            gap: 24,
          }}
        >
          {PILLAR_CARDS.map((card, idx) => (
            <AnimatedEntrance
              key={card.eyebrow}
              startFrame={68 + idx * 8}
              durationFrames={14}
              offsetY={16}
              style={{ flex: 1 }}
            >
              <div
                style={{
                  backgroundColor: COLORS.boneCard,
                  border: `1.5px solid ${COLORS.boneBorder}`,
                  borderTop: `4px solid ${card.accent}`,
                  borderRadius: 12,
                  padding: "24px 26px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: card.accent,
                  }}
                >
                  {card.eyebrow}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 600,
                    color: COLORS.ink,
                    lineHeight: 1.4,
                  }}
                >
                  {card.headline}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 18,
                    color: COLORS.inkSecondary,
                    lineHeight: 1.45,
                  }}
                >
                  {card.detail}
                </div>
              </div>
            </AnimatedEntrance>
          ))}
        </div>
      </AbsoluteFill>

      {/* PHASE B: Magnifying-Glass Prism Outro Lockup */}
      <AbsoluteFill
        style={{
          opacity: phaseBOpacity,
          scale: `${phaseBScale}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 120px",
          gap: 34,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("lockup-light.png")}
          style={{
            width: 740,
            height: "auto",
            objectFit: "contain",
          }}
        />

        <PrismStripe width={200} height={6} />

        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
            textAlign: "center",
            maxWidth: 960,
            lineHeight: 1.22,
          }}
        >
          Language-server code intelligence for coding agents and shell scripts.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginTop: 8,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.dark,
              color: COLORS.bone,
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 600,
              padding: "16px 30px",
              borderRadius: 10,
            }}
          >
            <span style={{ color: COLORS.ochreBright }}>$ </span>
            brew install spiritledsoftware/tap/lspctl
          </div>

          <div
            style={{
              backgroundColor: COLORS.boneCard,
              border: `1.5px solid ${COLORS.boneBorder}`,
              color: COLORS.ink,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 600,
              padding: "16px 28px",
              borderRadius: 10,
            }}
          >
            github.com/spiritledsoftware/lspctl
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

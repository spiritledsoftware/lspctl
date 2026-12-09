import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

const spaceGrotesk = loadSpaceGrotesk("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: spaceGrotesk.fontFamily,
  sans: inter.fontFamily,
  mono: jetBrainsMono.fontFamily,
} as const;

export const COLORS = {
  // Light Editorial (Primary Brand Canvas)
  bone: "#F5F2EB",
  boneCard: "#EBE6DB",
  boneBorder: "#D6CFC1",
  ink: "#121316",
  inkSecondary: "#4A4E57",
  inkMuted: "#6F7480",

  // Dark Surface (GitHub Native / Terminal)
  dark: "#0D1117",
  darkElevated: "#131922",
  darkSurface: "#1B2430",
  darkBorder: "#2A3442",
  darkInk: "#F5F2EB",
  darkSecondary: "#94A3B8",
  darkMuted: "#64748B",

  // Magnifying-Glass Prism Refracted Bands
  vermilion: "#E04E26",
  vermilionBright: "#E85D35",
  vermilionBg: "rgba(224, 78, 38, 0.14)",
  vermilionBorder: "rgba(232, 93, 53, 0.45)",

  ochre: "#E6A635",
  ochreBright: "#EBB043",
  ochreBg: "rgba(230, 166, 53, 0.15)",
  ochreBorder: "rgba(235, 176, 67, 0.45)",

  slate: "#252D35",
  slateSilver: "#8B98A8",

  // Semantic Verification Green (Diff additions / Applied Receipt)
  emerald: "#2EA043",
  emeraldBright: "#3FB950",
  emeraldBg: "rgba(46, 160, 67, 0.15)",
  emeraldBorder: "rgba(63, 185, 80, 0.42)",

  // Syntax Tokens (Muted, high-contrast on #0D1117)
  syntaxKey: "#93C5FD",
  syntaxString: "#EBB043",
  syntaxNumber: "#F9A8D4",
  syntaxBool: "#3FB950",
  syntaxFlag: "#CBD5E1",
  syntaxCmd: "#F5F2EB",
  syntaxComment: "#64748B",
} as const;

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;

export const SCENE_DURATIONS = {
  grepNoise: 185,
  warmQuery: 185,
  previewDiff: 250,
  applyAndGuard: 245,
  installOutro: 245,
  transitionFrames: 12,
} as const;

export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.grepNoise +
  SCENE_DURATIONS.warmQuery +
  SCENE_DURATIONS.previewDiff +
  SCENE_DURATIONS.applyAndGuard +
  SCENE_DURATIONS.installOutro -
  4 * SCENE_DURATIONS.transitionFrames;

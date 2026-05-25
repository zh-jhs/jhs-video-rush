import type { DailyChoiceVideoConfig } from "../videoConfig";

export const commonAssets = {
  logoImage: "common/logo.png",
  magnifierImage: "common/magnifier.png",
  appScreenshot: "common/phone-page.jpg",
  gradeLogoImage: "common/psa10-logo.png",
  audio: "reference-audio.m4a",
} as const;

export const baseDailyChoiceConfig = {
  width: 1080,
  height: 1920,
  fps: 60,
  durationInFrames: 2236,
  common: {
    logoImage: commonAssets.logoImage,
    magnifierImage: commonAssets.magnifierImage,
    audio: commonAssets.audio,
  },
  headerModes: [{ from: 1300, to: 2065, mode: "logoOnly" }],
  captionHiddenRanges: [{ from: 1300, to: 2065 }],
  appOutro: {
    from: 2065,
    duration: 171,
    appScreenshot: commonAssets.appScreenshot,
    logoImage: commonAssets.logoImage,
    caption: "集换社每日之选",
  },
} satisfies Pick<
  DailyChoiceVideoConfig,
  | "width"
  | "height"
  | "fps"
  | "durationInFrames"
  | "common"
  | "headerModes"
  | "captionHiddenRanges"
  | "appOutro"
>;

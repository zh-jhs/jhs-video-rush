import { AbsoluteFill, Audio, Sequence, useCurrentFrame } from "remotion";
import {
  AppOutroTemplate,
  CardIntroScene,
  CaptionOverlay,
  CardShowcaseTemplate,
  DailyChoiceQuickShowTemplate,
  FixedHeader,
  PriceIntroTemplate,
  StoryFrameIntroScene,
  VideoBackground,
  asset,
} from "./templates";
import type { DailyChoiceVideoConfig } from "./videoConfig";
import { gengarVideo } from "./videos";

const CardIntro = ({ config }: { config: DailyChoiceVideoConfig["cardIntroStoryboard"] }) => {
  if (config.kind === "storyFrames") {
    return <StoryFrameIntroScene {...config} />;
  }

  return <CardIntroScene {...config} />;
};

export const DailyChoiceComposition = ({ config }: { config: DailyChoiceVideoConfig }) => {
  const { common } = config;
  const frame = useCurrentFrame();
  const headerMode =
    config.headerModes?.find((mode) => frame >= mode.from && frame < mode.to)?.mode ?? "full";
  const captionsHidden =
    config.captionHiddenRanges?.some((range) => frame >= range.from && frame < range.to) ?? false;

  return (
    <AbsoluteFill style={{ fontFamily: "Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      <VideoBackground />
      <CardShowcaseTemplate {...config.cardShowcase} />
      <CardIntro config={config.cardIntroStoryboard} />
      <DailyChoiceQuickShowTemplate {...config.dailyChoiceQuickShow} />
      <PriceIntroTemplate {...config.priceIntro} />
      <AppOutroTemplate {...config.appOutro} />
      <FixedHeader
        logoImage={common.logoImage}
        magnifierImage={common.magnifierImage}
        mode={headerMode}
      />
      {!captionsHidden && <CaptionOverlay captions={config.captions} />}
      {config.voiceover?.audio ? (
        <Audio src={asset(config.voiceover.audio)} />
      ) : config.voiceover ? (
        config.voiceover.segments.map(
          (segment) =>
            segment.audio && (
              <Sequence
                key={`${segment.from}-${segment.audio}`}
                from={segment.from}
                durationInFrames={segment.to - segment.from}
              >
                <Audio src={asset(segment.audio)} />
              </Sequence>
            ),
        )
      ) : (
        common.audio && <Audio src={asset(common.audio)} />
      )}
    </AbsoluteFill>
  );
};

export const MyComposition = () => <DailyChoiceComposition config={gengarVideo} />;

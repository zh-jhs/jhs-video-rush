import "./index.css";
import { Composition } from "remotion";
import { DailyChoiceComposition } from "./Composition";
import type { DailyChoiceVideoConfig } from "./videoConfig";
import { dailyChoiceVideos } from "./videos";

const DailyChoiceVideo = ({
  id,
  config,
}: {
  id: string;
  config: DailyChoiceVideoConfig;
}) => (
  <Composition
    id={id}
    component={DailyChoiceComposition}
    durationInFrames={config.durationInFrames}
    fps={config.fps}
    width={config.width}
    height={config.height}
    defaultProps={{ config }}
  />
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <DailyChoiceVideo id="KadorabaDailyGengar" config={dailyChoiceVideos.gengar} />
      <DailyChoiceVideo id="KadorabaDailyCharizard" config={dailyChoiceVideos.charizard} />
    </>
  );
};

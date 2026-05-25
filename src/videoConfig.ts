export type CaptionConfig = {
  from: number;
  to: number;
  text: string;
  variant: "normal";
};

export type CommonVideoConfig = {
  logoImage: string;
  magnifierImage: string;
  audio: string;
};

export type VoiceoverSegmentConfig = {
  key?: string;
  from: number;
  to: number;
  text: string;
  audio?: string;
  speed?: number;
};

export type HeaderMode = "full" | "logoOnly";

export type CommercialCardIntroConfig = {
  kind: "commercial";
  from: number;
  duration: number;
  commercialVideo: string;
  readerAdImage: string;
  readerBoxImage: string;
};

export type StoryFrameIntroConfig = {
  kind: "storyFrames";
  from: number;
  duration: number;
  slides: readonly string[];
};

export type DailyChoiceVideoConfig = {
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  common: CommonVideoConfig;
  voiceover?: {
    model: string;
    voice: string;
    audio?: string;
    responseFormat: "mp3" | "wav" | "opus" | "aac" | "flac" | "pcm";
    sampleRate: number;
    gain?: number;
    speed?: number;
    segments: readonly VoiceoverSegmentConfig[];
  };
  captions: readonly CaptionConfig[];
  captionHiddenRanges?: readonly {
    from: number;
    to: number;
  }[];
  headerModes?: readonly {
    from: number;
    to: number;
    mode: HeaderMode;
  }[];
  cardShowcase: {
    from: number;
    duration: number;
    cardImage: string;
    backgroundImage: string;
    logoImage: string;
    headline: string;
  };
  cardIntroStoryboard: CommercialCardIntroConfig | StoryFrameIntroConfig;
  dailyChoiceQuickShow: {
    from: number;
    duration: number;
    fanImages: readonly string[];
    packImage: string;
    featuredCardImage: string;
    heroCardImage: string;
    title: string;
  };
  priceIntro: {
    from: number;
    duration: number;
    chartDuration: number;
    cardImage: string;
    logoImage: string;
    gradeLogoImage: string;
    startLabel: string;
    endLabel: string;
    startPrice: string;
    endPrice: string;
    stats: readonly { label: string; value: string }[];
  };
  appOutro: {
    from: number;
    duration: number;
    appScreenshot: string;
    logoImage: string;
    caption: string;
  };
};

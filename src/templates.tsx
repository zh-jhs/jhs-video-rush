import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  Video,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

type CaptionConfig = {
  from: number;
  to: number;
  text: string;
  variant: "hero" | "normal";
};

type TimedProps = {
  from: number;
  duration: number;
};

export const asset = (name: string) => staticFile(`assets/${name}`);

const full: CSSProperties = {
  position: "absolute",
  inset: 0,
};

const fitContain: CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "contain",
};

const shadow = "0 8px 0 #111, 0 16px 22px rgba(0, 0, 0, 0.65)";

const enter = (frame: number, from: number, duration = 24) =>
  interpolate(frame, [from, from + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const between = (frame: number, from: number, to: number, fade = 18) => {
  const fadeIn = interpolate(frame, [from, from + fade], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [to - fade, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(fadeIn, fadeOut);
};

const textStroke = (stroke: number, color = "#151515"): CSSProperties => ({
  WebkitTextStroke: `${stroke}px ${color}`,
  paintOrder: "stroke fill",
});

const Stage = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: 430,
      height: 1040,
      overflow: "hidden",
    }}
  >
    {children}
  </div>
);

const ImageLayer = ({
  src,
  style,
  imageStyle,
}: {
  src: string;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
}) => (
  <div style={{ position: "absolute", ...style }}>
    <Img src={asset(src)} style={{ ...fitContain, ...imageStyle }} />
  </div>
);

export const VideoBackground = () => (
  <AbsoluteFill style={{ backgroundColor: "#22242b", overflow: "hidden" }}>
    <div
      style={{
        ...full,
        background:
          "radial-gradient(circle at 50% 12%, rgba(255,255,255,0.09), transparent 34%), linear-gradient(180deg, #22242b 0%, #30333d 44%, #252a33 100%)",
      }}
    />
    <div
      style={{
        ...full,
        opacity: 0.32,
        backgroundImage:
          "linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
        backgroundSize: "46px 46px",
        transform: "rotate(1.4deg) scale(1.1)",
      }}
    />
    <div
      style={{
        ...full,
        opacity: 0.16,
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.62) 0 2px, transparent 3px)",
        backgroundSize: "34px 34px",
      }}
    />
    <div
      style={{
        ...full,
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.52), transparent 19%, transparent 78%, rgba(11,15,22,0.72))",
      }}
    />
  </AbsoluteFill>
);

export const FixedHeader = ({
  logoImage,
  magnifierImage,
  mode = "full",
}: {
  logoImage: string;
  magnifierImage: string;
  mode?: "full" | "logoOnly";
}) => {
  const frame = useCurrentFrame();
  const titlePop = enter(frame, 10, 26);
  const glassPop = enter(frame, 24, 18);
  const fullOpacity = mode === "full" ? 1 : 0;

  return (
    <>
      <Img
        src={asset(logoImage)}
        style={{
          position: "absolute",
          top: 70,
          left: 360,
          width: 360,
          height: 140,
          objectFit: "contain",
          filter: "drop-shadow(0 8px 0 rgba(0,0,0,0.48))",
          transform: `translateY(${(1 - titlePop) * -20}px) scale(${0.94 + titlePop * 0.06})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 222,
          left: 112,
          width: 765,
          color: "white",
          fontSize: 150,
          lineHeight: 0.94,
          fontWeight: 1000,
          letterSpacing: 0,
          textAlign: "left",
          textShadow: shadow,
          opacity: fullOpacity,
          transform: `translateY(${(1 - titlePop) * 18}px) scale(${0.96 + titlePop * 0.04})`,
          ...textStroke(12),
        }}
      >
        今日之选
      </div>
      <Img
        src={asset(magnifierImage)}
        style={{
          position: "absolute",
          top: 168,
          right: 58,
          width: 230,
          transform: `rotate(2deg) scale(${0.8 + glassPop * 0.2})`,
          filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.62))",
          opacity: glassPop * fullOpacity,
        }}
      />
    </>
  );
};

export const CaptionOverlay = ({ captions }: { captions: readonly CaptionConfig[] }) => {
  const frame = useCurrentFrame();
  const active = captions.find((caption) => frame >= caption.from && frame < caption.to);

  if (!active) {
    return null;
  }

  const opacity = between(frame, active.from, active.to, active.variant === "hero" ? 12 : 15);

  if (active.variant === "hero") {
    return (
      <div
        style={{
          position: "absolute",
          left: 115,
          right: 115,
          bottom: 166,
          color: "#fff130",
          fontSize: 116,
          lineHeight: 1.05,
          fontWeight: 1000,
          textAlign: "center",
          opacity,
          textShadow: "0 6px 0 #111, 0 12px 20px rgba(0,0,0,0.75)",
          ...textStroke(9),
        }}
      >
        {active.text}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 82,
        right: 82,
        bottom: 204,
        color: "white",
        fontSize: 46,
        lineHeight: 1.24,
        fontWeight: 900,
        textAlign: "center",
        opacity,
        textShadow: "0 5px 0 #141414, 0 9px 16px rgba(0,0,0,0.7)",
        ...textStroke(5),
      }}
    >
      {active.text}
    </div>
  );
};

export const CardShowcaseTemplate = ({
  from,
  duration,
  cardImage,
  backgroundImage,
  logoImage,
  headline,
}: TimedProps & {
  cardImage: string;
  backgroundImage: string;
  logoImage: string;
  headline: string;
}) => {
  const frame = useCurrentFrame();
  const progress = enter(frame, from, 42);
  const opacity = between(frame, from, from + duration, 14);
  const glow = interpolate(frame, [from + 24, from + 54, from + 78], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Sequence from={from} durationInFrames={duration}>
      <Stage>
        <div
          style={{
            position: "absolute",
            left: 185,
            top: 62,
            width: 710,
            height: 555,
            borderRadius: 20,
            background: "#ffd900",
            opacity: opacity * 0.14,
            transform: `scale(${0.96 + progress * 0.04})`,
          }}
        />
        <ImageLayer
          src={logoImage}
          style={{
            left: 265,
            top: 142,
            width: 550,
            height: 214,
            opacity: opacity * 0.22,
            filter: "blur(0.8px)",
          }}
        />
        <ImageLayer
          src={backgroundImage}
          style={{
            left: -130,
            top: -120,
            width: 1340,
            height: 1700,
            opacity: opacity * 0.25,
            filter: "blur(2px) brightness(0.42) saturate(1.2)",
            transform: "scale(1.18)",
          }}
        />
        <ImageLayer
          src={cardImage}
          style={{
            left: 224,
            top: 15,
            width: 632,
            height: 1046,
            opacity,
            transform: `translateY(${(1 - progress) * 90}px) scale(${0.82 + progress * 0.18})`,
            filter: "drop-shadow(0 34px 32px rgba(0,0,0,0.72))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 720,
            width: 1080,
            height: 180,
            opacity: glow,
            background:
              "linear-gradient(90deg, transparent 8%, rgba(255,255,255,0.92) 48%, transparent 88%)",
            transform: "rotate(-9deg)",
            filter: "blur(6px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 115,
            right: 115,
            bottom: 166,
            color: "#fff130",
            fontSize: 116,
            lineHeight: 1.05,
            fontWeight: 1000,
            textAlign: "center",
            opacity,
            textShadow: "0 6px 0 #111, 0 12px 20px rgba(0,0,0,0.75)",
            ...textStroke(9),
          }}
        >
          {headline}
        </div>
      </Stage>
    </Sequence>
  );
};

export const CardIntroScene = ({
  from,
  duration,
  commercialVideo,
  readerAdImage,
  readerBoxImage,
}: TimedProps & {
  commercialVideo: string;
  readerAdImage: string;
  readerBoxImage: string;
}) => {
  const frame = useCurrentFrame();
  const split = from + Math.round(duration * 0.5);
  const commercialOpacity = between(frame, from, split + 20, 20);
  const readerOpacity = between(frame, split - 20, from + duration, 22);
  const local = frame - from;
  const y = interpolate(local, [0, duration * 0.22, duration * 0.5], [14, -10, -22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = enter(frame, split + 34, 32);

  return (
    <Sequence from={from} durationInFrames={duration}>
      <Stage>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 710,
            opacity: commercialOpacity,
            overflow: "hidden",
            boxShadow: "0 24px 40px rgba(0,0,0,0.45)",
          }}
        >
          <Video
            src={asset(commercialVideo)}
            startFrom={Math.max(0, from - 90)}
            muted
            style={{
              width: 1080,
              height: 810,
              transform: `scale(1.06) translateY(${y}px)`,
            }}
          />
        </div>
        <ImageLayer
          src={readerAdImage}
          style={{
            left: 0,
            top: 0,
            width: 1080,
            height: 610,
            opacity: readerOpacity,
            filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.6))",
          }}
          imageStyle={{ objectFit: "cover" }}
        />
        <ImageLayer
          src={readerBoxImage}
          style={{
            left: 245,
            top: 528,
            width: 590,
            height: 458,
            opacity: readerOpacity * pop,
            transform: `translateY(${(1 - pop) * 55}px) rotate(${(1 - pop) * -4}deg)`,
            filter: "drop-shadow(0 28px 25px rgba(0,0,0,0.5))",
          }}
        />
      </Stage>
    </Sequence>
  );
};

export const StoryFrameIntroScene = ({
  from,
  duration,
  slides,
}: TimedProps & {
  slides: readonly string[];
}) => {
  const frame = useCurrentFrame();
  const slideDuration = duration / slides.length;

  return (
    <Sequence from={from} durationInFrames={duration}>
      <Stage>
        {slides.map((slide, index) => {
          const slideStart = from + index * slideDuration;
          const slideEnd = slideStart + slideDuration;
          const opacity = between(frame, slideStart, slideEnd, 18);
          const progress = interpolate(frame, [slideStart, slideEnd], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <Img
              key={slide}
              src={asset(slide)}
              style={{
                position: "absolute",
                left: -22,
                top: -430,
                width: 1124,
                height: 1998,
                objectFit: "cover",
                opacity,
                transform: `scale(${1.02 + progress * 0.035})`,
                filter: "drop-shadow(0 28px 34px rgba(0,0,0,0.48))",
              }}
            />
          );
        })}
      </Stage>
    </Sequence>
  );
};

export const DailyChoiceQuickShowTemplate = ({
  from,
  duration,
  fanImages,
  packImage,
  featuredCardImage,
  heroCardImage,
  title,
}: TimedProps & {
  fanImages: readonly string[];
  packImage: string;
  featuredCardImage: string;
  heroCardImage: string;
  title: string;
}) => {
  const frame = useCurrentFrame();
  const heroStart = from + Math.round(duration * 0.5);
  const fanOpacity = between(frame, from, heroStart + 12, 18);
  const heroOpacity = between(frame, heroStart, from + duration, 18);
  const heroPop = enter(frame, heroStart + 10, 28);

  return (
    <Sequence from={from} durationInFrames={duration}>
      <Stage>
        <div style={{ ...full, opacity: fanOpacity }}>
          {fanImages.map((src, index) => {
            const itemFrom = from + 10 + index * 14;
            const progress = enter(frame, itemFrom, 34);
            const x = [-84, 184, 526, 777][index] ?? 184 + index * 120;
            const y = [450, 290, 502, 238][index] ?? 320;
            const rotate = [-18, 12, -10, 17][index] ?? 0;

            return (
              <ImageLayer
                key={src}
                src={src}
                style={{
                  left: x,
                  top: y,
                  width: 250,
                  height: 350,
                  opacity: progress,
                  transform: `translateY(${(1 - progress) * 95}px) rotate(${rotate}deg) scale(${0.78 + progress * 0.22})`,
                  filter: "drop-shadow(0 18px 16px rgba(0,0,0,0.55))",
                }}
              />
            );
          })}
          <ImageLayer
            src={featuredCardImage}
            style={{
              left: 356,
              top: 330,
              width: 360,
              height: 604,
              transform: "rotate(8deg)",
              filter: "drop-shadow(0 26px 18px rgba(0,0,0,0.55))",
            }}
          />
          <ImageLayer
            src={packImage}
            style={{
              left: 118,
              top: 520,
              width: 330,
              height: 462,
              transform: "rotate(-16deg)",
              filter: "drop-shadow(0 24px 18px rgba(0,0,0,0.52))",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 150,
            width: 900,
            height: 900,
            opacity: heroOpacity * 0.22,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.88), rgba(255,255,255,0.28) 28%, transparent 62%)",
            filter: "blur(20px)",
          }}
        />
        <ImageLayer
          src={heroCardImage}
          style={{
            left: 180,
            top: -15,
            width: 720,
            height: 1198,
            opacity: heroOpacity,
            transform: `translateY(${(1 - heroPop) * 64}px) scale(${0.87 + heroPop * 0.13}) rotate(-2deg)`,
            filter: "drop-shadow(0 35px 30px rgba(0,0,0,0.66))",
          }}
        />
        <ImageLayer
          src={packImage}
          style={{
            right: 62,
            bottom: 64,
            width: 300,
            height: 420,
            opacity: heroOpacity * enter(frame, heroStart + 92, 25),
            transform: "rotate(8deg)",
            filter: "drop-shadow(0 24px 18px rgba(0,0,0,0.5))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 70,
            right: 70,
            bottom: 80,
            color: "white",
            fontSize: 92,
            lineHeight: 1,
            fontWeight: 1000,
            opacity: heroOpacity,
            textShadow: "0 7px 0 #111, 0 14px 18px rgba(0,0,0,0.7)",
            ...textStroke(7),
          }}
        >
          {title}
        </div>
      </Stage>
    </Sequence>
  );
};

export const PriceIntroTemplate = ({
  from,
  duration,
  chartDuration,
  cardImage,
  logoImage,
  gradeLogoImage,
  startLabel,
  endLabel,
  startPrice,
  endPrice,
  stats,
}: TimedProps & {
  chartDuration: number;
  cardImage: string;
  logoImage: string;
  gradeLogoImage: string;
  startLabel: string;
  endLabel: string;
  startPrice: string;
  endPrice: string;
  stats: readonly { label: string; value: string }[];
}) => {
  const frame = useCurrentFrame();
  const chartEnd = from + chartDuration;
  const chartOpacity = between(frame, from, chartEnd, 20);
  const statsOpacity = between(frame, chartEnd, from + duration, 18);
  const local = frame - from;
  const lineProgress = interpolate(local, [100, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pricePop = enter(frame, from + 235, 28);

  return (
    <Sequence from={from} durationInFrames={duration}>
      <Stage>
        <ImageLayer
          src={cardImage}
          style={{
            left: -170,
            top: -95,
            width: 1420,
            height: 1860,
            opacity: chartOpacity * 0.66,
            filter: "brightness(0.45) saturate(1.25)",
          }}
          imageStyle={{ objectFit: "cover" }}
        />
        <ImageLayer
          src={logoImage}
          style={{
            left: 324,
            top: 36,
            width: 430,
            height: 168,
            opacity: 0,
            filter: "drop-shadow(0 12px 16px rgba(0,0,0,0.38))",
          }}
        />
        <ImageLayer
          src={gradeLogoImage}
          style={{
            left: 228,
            top: 82,
            width: 625,
            height: 208,
            opacity: chartOpacity,
            transform: `translateY(${interpolate(local, [0, 170], [40, -10], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
            filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.36))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 90,
            right: 90,
            bottom: 170,
            display: "flex",
            justifyContent: "space-between",
            color: "white",
            fontSize: 42,
            fontWeight: 900,
            opacity: chartOpacity,
            textShadow: "0 4px 0 #111",
            ...textStroke(4),
          }}
        >
          <span>{startLabel}</span>
          <span>{endLabel}</span>
        </div>
        <svg
          viewBox="0 0 760 390"
          style={{
            position: "absolute",
            left: 160,
            top: 438,
            width: 760,
            height: 390,
            opacity: chartOpacity,
            overflow: "visible",
          }}
        >
          <path
            d="M 58 296 C 170 248, 220 245, 315 210 S 500 130, 700 64"
            fill="none"
            stroke="#fff021"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={900 - lineProgress * 900}
            style={{ filter: "drop-shadow(0 5px 0 #121212)" }}
          />
          <path d="M 660 38 L 722 60 L 682 112" fill="none" stroke="#fff021" strokeWidth="16" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 726,
            color: "#fff021",
            fontSize: 54,
            fontWeight: 1000,
            opacity: chartOpacity * enter(frame, from + 86, 20),
            textShadow: "0 5px 0 #111",
            ...textStroke(5),
          }}
        >
          {startPrice}
        </div>
        <div
          style={{
            position: "absolute",
            right: 88,
            top: 392,
            color: "#fff021",
            fontSize: 64,
            fontWeight: 1000,
            opacity: chartOpacity * pricePop,
            transform: `scale(${0.82 + pricePop * 0.18})`,
            textShadow: "0 5px 0 #111",
            ...textStroke(5),
          }}
        >
          ↑ {endPrice}
        </div>
        {stats.map((stat, index) => {
          const statPop = enter(frame, chartEnd + 18 + index * 114, 25);
          return (
            <div
              key={stat.label}
              style={{
                position: "absolute",
                left: 154,
                top: 270 + index * 310,
                width: 772,
                height: 134,
                borderRadius: 8,
                background: "linear-gradient(180deg, #d7d9dd, #aeb3bd)",
                border: "2px solid rgba(255,255,255,0.55)",
                opacity: statsOpacity * statPop,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 76px",
                color: "white",
                boxShadow:
                  "0 18px 28px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.8)",
                transform: `translateY(${(1 - statPop) * 46}px) scale(${0.94 + statPop * 0.06})`,
              }}
            >
              <span
                style={{
                  fontSize: 46,
                  fontWeight: 1000,
                  textShadow: "0 4px 0 rgba(0,0,0,0.55)",
                  ...textStroke(4, "rgba(0,0,0,0.55)"),
                }}
              >
                {stat.label}
              </span>
              <span
                style={{
                  fontSize: 86,
                  fontWeight: 1000,
                  textShadow: "0 5px 0 rgba(0,0,0,0.58)",
                  ...textStroke(4, "rgba(0,0,0,0.52)"),
                }}
              >
                {stat.value}
              </span>
            </div>
          );
        })}
      </Stage>
    </Sequence>
  );
};

export const AppOutroTemplate = ({
  from,
  duration,
  appScreenshot,
  logoImage,
  caption,
}: TimedProps & {
  appScreenshot: string;
  logoImage: string;
  caption: string;
}) => {
  const frame = useCurrentFrame();
  const opacity = between(frame, from, from + duration, 18);
  const progress = enter(frame, from + 8, 42);

  return (
    <Sequence from={from} durationInFrames={duration}>
      <Stage>
        <ImageLayer
          src={logoImage}
          style={{
            left: 326,
            top: 82,
            width: 428,
            height: 166,
            opacity: opacity * 0.18,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 250,
            top: 330 + (1 - progress) * 560,
            width: 580,
            height: 1290,
            borderRadius: 64,
            background: "#0c0c0f",
            padding: 18,
            opacity,
            boxShadow: "0 34px 46px rgba(0,0,0,0.58)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 48,
              overflow: "hidden",
              background: "white",
            }}
          >
            <Img
              src={asset(appScreenshot)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 95,
            right: 95,
            bottom: 38,
            color: "white",
            fontSize: 62,
            fontWeight: 1000,
            textAlign: "center",
            opacity,
            textShadow: "0 6px 0 #111, 0 12px 18px rgba(0,0,0,0.68)",
            ...textStroke(6),
          }}
        >
          {caption}
        </div>
      </Stage>
    </Sequence>
  );
};

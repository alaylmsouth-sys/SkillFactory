import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const HelloWorld: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 12 } });
  const opacity = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const hue = interpolate(frame, [0, durationInFrames], [200, 280]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 70%, 45%), hsl(${hue + 40}, 70%, 25%))`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 96,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        {title}
      </h1>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          color: "rgba(255,255,255,0.8)",
          fontFamily: "monospace",
          fontSize: 28,
        }}
      >
        frame {frame} / {durationInFrames}
      </div>
    </AbsoluteFill>
  );
};

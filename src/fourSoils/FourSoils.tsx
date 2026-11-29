import "@fontsource/noto-serif-kr/700.css";
import "@fontsource/noto-sans-kr/500.css";
import "@fontsource/noto-sans-kr/700.css";
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ALL_TEXT, CUES, EMPHASIS, FPS, Scene, SCENES, TITLE, VERSE_CARDS } from "./data";
import { DurationContext, useDur, GoodScene, LakeScene, PathScene, RockyScene, SeedWordScene, SowScene, ThornScene, VerseBackdrop } from "./Scenes";

const SERIF = "'Noto Serif KR', serif";
const SANS = "'Noto Sans KR', sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 한글 글꼴은 글자 범위별로 나뉘어 있어, 쓰는 글자를 모두 미리 불러온 뒤 렌더링합니다.
const useFonts = () => {
  const [handle] = useState(() => delayRender("Loading Korean fonts"));
  useEffect(() => {
    Promise.all([
      document.fonts.load(`700 40px 'Noto Serif KR'`, ALL_TEXT),
      document.fonts.load(`500 40px 'Noto Sans KR'`, ALL_TEXT),
      document.fonts.load(`700 40px 'Noto Sans KR'`, ALL_TEXT),
    ])
      .then(() => document.fonts.ready)
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};

const fadeInOut = (frame: number, total: number, edge: number) =>
  interpolate(frame, [0, edge, total - edge, total], [0, 1, 1, 0], clamp);

// ── 장면 ─────────────────────────────────────────────
const SceneBody: React.FC<{ scene: Scene }> = ({ scene }) => {
  switch (scene.kind) {
    case "lake":
      return <LakeScene />;
    case "closing":
      return <LakeScene closing />;
    case "sow":
      return <SowScene />;
    case "path":
      return <PathScene />;
    case "rocky":
      return <RockyScene />;
    case "thorns":
      return <ThornScene />;
    case "good":
      return <GoodScene />;
    case "verse":
      return <VerseBackdrop />;
    case "seedWord":
      return <SeedWordScene />;
  }
};

const SceneWrap: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useDur();
  return (
    <AbsoluteFill style={{ opacity: fadeInOut(frame, durationInFrames, 10), backgroundColor: "#1b1510" }}>
      <SceneBody scene={scene} />
      {scene.chapter && <ChapterOverlay chapter={scene.chapter} />}
    </AbsoluteFill>
  );
};

// ── 밭 제목 카드 + 왼쪽 위 표시 ────────────────────────
const ChapterOverlay: React.FC<{ chapter: NonNullable<Scene["chapter"]> }> = ({ chapter }) => {
  const frame = useCurrentFrame();
  const { fps } = useDur();
  const card = interpolate(frame, [0.2 * fps, 0.8 * fps, 3.4 * fps, 4 * fps], [0, 1, 1, 0], clamp);
  const badge = interpolate(frame, [3.8 * fps, 4.4 * fps], [0, 1], clamp);
  return (
    <>
      <AbsoluteFill style={{ backgroundColor: `rgba(20,14,8,${0.55 * card})`, justifyContent: "center", alignItems: "center", opacity: card }}>
        <div style={{ textAlign: "center", color: "#fbf3df", transform: `translateY(${(1 - card) * 12}px)` }}>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 30, letterSpacing: 8, color: "#e7c37a" }}>{chapter.order}</div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 110, margin: "6px 0 14px" }}>{chapter.name}</div>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 34 }}>{chapter.meaning}</div>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 24, marginTop: 14, color: "#e7c37a" }}>{chapter.ref}</div>
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 40,
          opacity: badge,
          display: "flex",
          alignItems: "baseline",
          gap: 14,
          padding: "10px 20px",
          borderRadius: 10,
          backgroundColor: "rgba(20,14,8,0.55)",
          color: "#fbf3df",
        }}
      >
        <span style={{ fontFamily: SANS, fontWeight: 500, fontSize: 20, color: "#e7c37a" }}>{chapter.order}</span>
        <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30 }}>{chapter.name}</span>
      </div>
    </>
  );
};

// ── 오프닝 제목 ───────────────────────────────────────
const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useDur();
  const o = fadeInOut(frame, durationInFrames, 25);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 110, opacity: o }}>
      <div style={{ textAlign: "center", color: "#2e2418", textShadow: "0 2px 18px rgba(255,248,230,0.9)" }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 96 }}>{TITLE.title}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 38, marginTop: 6 }}>{TITLE.subtitle}</div>
        <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 22, marginTop: 16, color: "#5b4630" }}>{TITLE.refs}</div>
      </div>
    </AbsoluteFill>
  );
};

// ── 화면 가운데 구절 카드 ─────────────────────────────
const VerseCardView: React.FC<{ card: (typeof VERSE_CARDS)[number] }> = ({ card }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useDur();
  const o = fadeInOut(frame, durationInFrames, 15);
  const subO = card.sub ? interpolate(frame, [4 * fps, 5 * fps], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: o, paddingTop: card.sub ? 80 : 0 }}>
      <div style={{ textAlign: "center", color: "#fbf3df", maxWidth: 1100, textShadow: "0 2px 16px rgba(0,0,0,0.6)" }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 64, lineHeight: 1.4, whiteSpace: "pre-line" }}>“{card.quote}”</div>
        <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 28, marginTop: 18, color: "#e7c37a" }}>{card.ref}</div>
        {card.sub && (
          <div style={{ opacity: subO, marginTop: 44 }}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 36 }}>“{card.sub.quote}”</div>
            <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 22, marginTop: 10, color: "#e7c37a" }}>{card.sub.ref}</div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ── 강조 자막 (듣고 · 지키어 · 인내로) ───────────────
const Emphasis: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useDur();
  const o = fadeInOut(frame, durationInFrames, 15);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 140, opacity: o }}>
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {EMPHASIS.words.map((w, i) => {
          const wo = interpolate(frame, [(1 + i * 1.6) * fps, (1.6 + i * 1.6) * fps], [0, 1], clamp);
          return (
            <React.Fragment key={w}>
              {i > 0 && <span style={{ color: "#fbf3df", fontSize: 40, opacity: wo }}>·</span>}
              <span
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: 72,
                  color: "#fff6dc",
                  opacity: wo,
                  transform: `translateY(${(1 - wo) * 14}px)`,
                  display: "inline-block",
                  textShadow: "0 3px 18px rgba(80,50,10,0.8)",
                }}
              >
                {w}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── 하단 자막 ─────────────────────────────────────────
const SubtitleLine: React.FC<{ line: string }> = ({ line }) => {
  // 줄 끝의 (성경 구절)은 작게, 금색으로
  const m = line.match(/^(.*?)\s*(\([^()]*\d+:\d+[^()]*\))\s*$/);
  if (!m) return <div>{line}</div>;
  return (
    <div>
      {m[1]}
      {m[1] && " "}
      <span style={{ fontSize: 24, color: "#e7c37a" }}>{m[2]}</span>
    </div>
  );
};

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const cue = CUES.find((c) => sec >= c.start && sec < c.end);
  if (!cue) return null;
  const local = (sec - cue.start) * FPS;
  const total = (cue.end - cue.start) * FPS;
  const o = fadeInOut(local, total, 8);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end" }}>
      <div style={{ height: 200, background: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))", position: "absolute", bottom: 0, left: 0, right: 0 }} />
      <div
        style={{
          position: "relative",
          padding: "0 80px 46px",
          textAlign: "center",
          color: "#ffffff",
          fontFamily: SANS,
          fontWeight: 500,
          fontSize: 34,
          lineHeight: 1.5,
          opacity: o,
          textShadow: "0 2px 6px rgba(0,0,0,0.8)",
        }}
      >
        {cue.text.split("\n").map((l, i) => (
          <SubtitleLine key={i} line={l} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── 전체 ─────────────────────────────────────────────
// 모든 레이아웃은 1280×720 기준으로 짜고, 출력 해상도에 맞춰 통째로 확대합니다.
export const FourSoils: React.FC = () => {
  useFonts();
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1510" }}>
      <div style={{ width: 1280, height: 720, position: "relative", overflow: "hidden", transform: `scale(${width / 1280})`, transformOrigin: "0 0" }}>
        <Stage />
      </div>
    </AbsoluteFill>
  );
};

const Stage: React.FC = () => {
  const sec = (s: number) => Math.round(s * FPS);
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1510" }}>
      {SCENES.map((s) => (
        <Sequence key={s.id} from={sec(s.start)} durationInFrames={sec(s.end - s.start)} name={s.id}>
          <DurationContext.Provider value={sec(s.end - s.start)}>
            <SceneWrap scene={s} />
          </DurationContext.Provider>
        </Sequence>
      ))}
      <Sequence from={sec(TITLE.start)} durationInFrames={sec(TITLE.end - TITLE.start)} name="title">
        <DurationContext.Provider value={sec(TITLE.end - TITLE.start)}>
          <Title />
        </DurationContext.Provider>
      </Sequence>
      {VERSE_CARDS.map((c, i) => (
        <Sequence key={i} from={sec(c.start)} durationInFrames={sec(c.end - c.start)} name={`verse-${i}`}>
          <DurationContext.Provider value={sec(c.end - c.start)}>
            <VerseCardView card={c} />
          </DurationContext.Provider>
        </Sequence>
      ))}
      <Sequence from={sec(EMPHASIS.start)} durationInFrames={sec(EMPHASIS.end - EMPHASIS.start)} name="emphasis">
        <DurationContext.Provider value={sec(EMPHASIS.end - EMPHASIS.start)}>
          <Emphasis />
        </DurationContext.Provider>
      </Sequence>
      <Subtitles />
      <div style={{ position: "absolute", top: 30, right: 36, fontFamily: SANS, fontWeight: 500, fontSize: 18, color: "rgba(255,255,255,0.55)", letterSpacing: 2 }}>초안</div>
    </AbsoluteFill>
  );
};

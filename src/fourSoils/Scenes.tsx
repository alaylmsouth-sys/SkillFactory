import React from "react";
import { createContext, useContext } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

// Sequence 안에서도 useVideoConfig()는 전체 영상 길이를 돌려주므로, 장면 길이는 따로 전달합니다.
export const DurationContext = createContext<number | null>(null);
export const useDur = () => {
  const ctx = useContext(DurationContext);
  const { durationInFrames, fps } = useVideoConfig();
  return { durationInFrames: ctx ?? durationInFrames, fps };
};
import {
  Bird,
  Boat,
  clamp,
  Ground,
  Hills,
  HORIZON,
  interpolate,
  Person,
  random,
  Seed,
  Sky,
  Sprout,
  Sun,
  Svg,
  ThornBush,
  W,
  Water,
  Wheat,
} from "./Scenery";

// 장면마다 아주 느린 확대(켄 번스)를 걸어 정지 화면처럼 보이지 않게 합니다.
const useKenBurns = (from = 1, to = 1.06) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useDur();
  return interpolate(frame, [0, durationInFrames], [from, to], clamp);
};

const Camera: React.FC<{ children: React.ReactNode; origin?: string }> = ({ children, origin = "640 420" }) => {
  const s = useKenBurns();
  const [ox, oy] = origin.split(" ").map(Number);
  return <g transform={`translate(${ox} ${oy}) scale(${s}) translate(${-ox} ${-oy})`}>{children}</g>;
};

// ── 1. 호숫가 (오프닝) / 8. 마무리 ─────────────────────
export const LakeScene: React.FC<{ closing?: boolean }> = ({ closing }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useDur();
  const bob = Math.sin(frame / 22) * 3;
  const crowdIn = closing ? 0 : interpolate(frame, [0, 120], [0.4, 1], clamp);
  return (
    <Svg>
      <Camera>
        <Sky tone={closing ? "dusk" : "morning"} id={closing ? "close" : "open"} />
        <Sun x={closing ? 300 : 980} y={closing ? 300 : 150} r={closing ? 50 : 38} glow={1} color={closing ? "#ffd59a" : "#fff3c4"} />
        <Hills color={closing ? "#6c7466" : "#7f9268"} far={closing ? "#8d8f86" : "#a2ad86"} />
        <Water frame={frame} top={HORIZON + 30} bottom={560} />
        <Boat x={closing ? 760 : 640} y={470} bob={bob} withTeacher={!closing} />
        <rect x={0} y={556} width={W} height={200} fill={closing ? "#b49a76" : "#d9c39a"} />
        <path d="M0 556 Q 320 540 640 556 T 1280 552 L1280 566 L0 566Z" fill={closing ? "#c7b08d" : "#e8d6b0"} />
        {!closing &&
          Array.from({ length: 34 }).map((_, i) => {
            const x = 40 + i * 36 + (random(`cx${i}`) - 0.5) * 20;
            const row = i % 2;
            const colors = ["#8b6f52", "#a2876a", "#6f5a47", "#b79b78", "#7d6a5a", "#9c4f3c"];
            return (
              <g key={i} opacity={crowdIn}>
                <Person x={x} y={row ? 712 : 690} s={row ? 1.35 : 1.1} color={colors[i % colors.length]} />
              </g>
            );
          })}
        {closing &&
          Array.from({ length: 26 }).map((_, i) => {
            const startF = random(`gs${i}`) * durationInFrames * 0.6;
            const life = 240;
            const t = (frame - startF) / life;
            if (t < 0 || t > 1) return null;
            const x = 140 + random(`gx${i}`) * 1000 + Math.sin(t * 6 + i) * 20;
            const y = 640 - t * 380;
            return <circle key={i} cx={x} cy={y} r={3 + random(`gr${i}`) * 3} fill="#fff1c9" opacity={Math.sin(t * Math.PI) * 0.9} />;
          })}
      </Camera>
    </Svg>
  );
};

// ── 2. 씨 뿌리는 자 ──────────────────────────────────
export const SowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sowerX = interpolate(frame, [0, 180], [180, 760], clamp);
  const step = Math.sin(frame / 6);
  const arm = Math.sin(frame / 7) * 40 - 20;
  const handX = sowerX + 30;
  const handY = 430;
  const seeds = Array.from({ length: 70 }).map((_, i) => {
    const emit = i * 2.4;
    const age = frame - emit;
    if (age < 0) return null;
    const emitX = interpolate(emit, [0, 180], [180, 760], clamp) + 30;
    const vx = 2 + random(`vx${i}`) * 6;
    const vy = -5 - random(`vy${i}`) * 4;
    const groundY = 520 + random(`gy${i}`) * 170;
    let x = emitX + vx * age;
    let y = handY + vy * age + 0.25 * age * age;
    if (y > groundY) {
      const tLand = (-vy + Math.sqrt(vy * vy + 4 * 0.25 * (groundY - handY))) / (2 * 0.25);
      x = emitX + vx * tLand;
      y = groundY;
    }
    return <Seed key={i} x={x} y={y} s={0.9} rot={random(`sr${i}`) * 180} />;
  });
  return (
    <Svg>
      <Camera origin="640 500">
        <Sky tone="morning" id="sow" />
        <Sun x={1080} y={140} r={36} glow={0.8} />
        <Hills />
        <Ground color="#8d6a44" furrow="#6f5234" />
        <g transform={`translate(${sowerX} ${560 + Math.abs(step) * -4}) scale(2.6)`}>
          <path d="M-20 0 Q -18 -46 -12 -58 Q 0 -68 12 -58 Q 18 -46 20 0 Z" fill="#6a4e3a" />
          <path d="M-20 0 L -10 -10 L 0 0 Z" fill="#4e3a2b" transform={`translate(${step * 3} 0)`} />
          <circle cx={0} cy={-72} r={11} fill="#3b2f28" />
          <path d="M-12 -74 Q 0 -90 12 -74 L 13 -62 Q 0 -66 -13 -62 Z" fill="#c9b48e" />
          <path d="M-10 -40 Q -26 -30 -16 -18 Q -4 -22 -2 -34 Z" fill="#c9b48e" />
          <line x1={6} y1={-52} x2={6 + Math.cos(((arm - 30) * Math.PI) / 180) * 22} y2={-52 + Math.sin(((arm - 30) * Math.PI) / 180) * 22} stroke="#6a4e3a" strokeWidth={6} strokeLinecap="round" />
        </g>
        {seeds}
        <circle cx={handX} cy={handY} r={0} />
      </Camera>
    </Svg>
  );
};

// ── 길가 ─────────────────────────────────────────────
const pathTop = (x: number) => 520 - (60 * x) / W;
const pathBottom = (x: number) => 660 - (80 * x) / W;

export const PathScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useDur();
  const seeds = Array.from({ length: 16 }).map((_, i) => {
    const x = 140 + (i / 15) * 1000 + (random(`px${i}`) - 0.5) * 40;
    const y = (pathTop(x) + pathBottom(x)) / 2 + (random(`py${i}`) - 0.5) * 50;
    return { x, y, bird: i % 4 };
  });
  const birds = [0, 1, 2, 3].map((b) => {
    const mine = seeds.filter((s) => s.bird === b);
    const target = mine[Math.floor(mine.length / 2)];
    const arrive = d * (0.22 + b * 0.07);
    const leave = d * 0.86 + b * 8;
    const from = { x: 1400 + b * 60, y: 80 + b * 30 };
    const away = { x: -200, y: 40 + b * 20 };
    const fly = 40;
    let x: number;
    let y: number;
    let flying = true;
    if (frame < arrive) {
      x = from.x;
      y = from.y;
    } else if (frame < arrive + fly) {
      const t = (frame - arrive) / fly;
      x = interpolate(t, [0, 1], [from.x, target.x - 30]);
      y = interpolate(t, [0, 1], [from.y, target.y - 14]) - Math.sin(t * Math.PI) * 40;
    } else if (frame < leave) {
      // 땅 위에서 씨를 차례로 쪼아 먹으며 옆으로 이동
      const walk = interpolate(frame, [arrive + fly, leave], [0, 1], clamp);
      x = target.x - 30 + Math.sin(walk * Math.PI * 2) * 40;
      y = target.y - 14;
      flying = false;
    } else {
      const t = Math.min(1, (frame - leave) / 50);
      x = interpolate(t, [0, 1], [target.x - 30, away.x]);
      y = interpolate(t, [0, 1], [target.y - 14, away.y]);
    }
    return { x, y, flying, arrive: arrive + fly, b };
  });
  return (
    <Svg>
      <Camera origin="640 560">
        <Sky tone="morning" id="path" />
        <Sun x={1060} y={150} r={34} glow={0.7} />
        <Hills />
        <Ground color="#8d6a44" furrow="#6f5234" />
        <polygon points={`0,${pathTop(0)} ${W},${pathTop(W)} ${W},${pathBottom(W)} 0,${pathBottom(0)}`} fill="#c8b28c" />
        {Array.from({ length: 60 }).map((_, i) => {
          const x = random(`pd${i}`) * W;
          const y = pathTop(x) + 8 + random(`pdy${i}`) * (pathBottom(x) - pathTop(x) - 16);
          return <ellipse key={i} cx={x} cy={y} rx={2 + random(`pr${i}`) * 4} ry={1.5} fill="#a99573" />;
        })}
        {/* 발자국 */}
        {Array.from({ length: 10 }).map((_, i) => {
          const x = 80 + i * 125;
          const y = (pathTop(x) + pathBottom(x)) / 2 + (i % 2 ? 14 : -14);
          return <ellipse key={`f${i}`} cx={x} cy={y} rx={14} ry={6} fill="#b29c76" />;
        })}
        {seeds.map((s, i) => {
          const fall = interpolate(frame, [i * 2, i * 2 + 18], [0, 1], clamp);
          const bird = birds[s.bird];
          const order = seeds.filter((q) => q.bird === s.bird).indexOf(s);
          const eaten = interpolate(frame, [bird.arrive + 15 + order * 25, bird.arrive + 30 + order * 25], [1, 0], clamp);
          return <Seed key={i} x={s.x} y={s.y - (1 - fall) * 260} rot={random(`ps${i}`) * 180} opacity={eaten} />;
        })}
        {birds.map((b) => (
          <Bird key={b.b} x={b.x} y={b.y} flap={frame / 2.5 + b.b} flying={b.flying} peck={Math.max(0, Math.sin(frame / 5 + b.b * 2))} flip={b.flying && b.x > 1200 ? false : false} />
        ))}
      </Camera>
    </Svg>
  );
};

// ── 돌밭 ─────────────────────────────────────────────
export const RockyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useDur();
  const p = frame / d;
  const grow = interpolate(p, [0.03, 0.25], [0, 1], clamp);
  const heat = interpolate(p, [0.3, 0.55], [0, 1], clamp);
  const wither = interpolate(p, [0.55, 0.8], [0, 1], clamp);
  const soilTop = 470;
  return (
    <Svg>
      <Camera origin="640 520">
        <Sky tone="noon" id="rock" />
        <Sun x={1040} y={interpolate(heat, [0, 1], [320, 120])} r={interpolate(heat, [0, 1], [34, 54])} glow={0.4 + heat * 0.8} />
        <rect x={0} y={0} width={W} height={720} fill="#ffcf7a" opacity={heat * 0.18} />
        <Hills color="#9a9a72" far="#b4b291" />
        <rect x={0} y={HORIZON + 20} width={W} height={720} fill="#9a7a55" />
        {/* 단면: 얕은 흙 아래 바위 */}
        <path d={`M0 ${soilTop + 24} Q 320 ${soilTop + 14} 640 ${soilTop + 26} T 1280 ${soilTop + 20} L1280 720 L0 720Z`} fill="#8e8a84" />
        {Array.from({ length: 22 }).map((_, i) => {
          const x = random(`rx${i}`) * W;
          const y = soilTop + 40 + random(`ry${i}`) * 220;
          const r = 30 + random(`rr${i}`) * 60;
          return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.55} fill={i % 2 ? "#7c7873" : "#a19c95"} stroke="#6a6661" strokeWidth={2} />;
        })}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 110 + i * 130;
          return <ellipse key={`top${i}`} cx={x + 50} cy={soilTop + 6} rx={38} ry={14} fill="#a39e97" stroke="#77736d" strokeWidth={2} />;
        })}
        {/* 아주 짧은 뿌리 */}
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 180 + i * 130;
          return (
            <path key={`root${i}`} d={`M${x} ${soilTop} q -4 10 -8 ${14 * grow} M${x} ${soilTop} q 4 8 7 ${12 * grow}`} stroke="#d8c9a6" strokeWidth={2} fill="none" opacity={grow} />
          );
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 180 + i * 130;
          return (
            <Sprout key={i} x={x} y={soilTop} h={grow * (64 + random(`sh${i}`) * 18)} droop={wither * (0.8 + random(`sd${i}`) * 0.4)} wither={wither} sway={Math.sin(frame / 25 + i) * 2 * (1 - wither)} />
          );
        })}
        {/* 아지랑이 */}
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 120 + i * 170;
          const y = 400 - ((frame * 0.8 + i * 40) % 120);
          return <path key={`h${i}`} d={`M${x} ${y} q 10 -10 0 -20 q -10 -10 0 -20`} stroke="#fff3d0" strokeWidth={2} fill="none" opacity={heat * 0.6} />;
        })}
      </Camera>
    </Svg>
  );
};

// ── 가시떨기 ──────────────────────────────────────────
export const ThornScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useDur();
  const p = frame / d;
  const grow = interpolate(p, [0.03, 0.2], [0, 1], clamp);
  const thorns = interpolate(p, [0.15, 0.7], [0, 1], clamp);
  const fade = interpolate(p, [0.4, 0.85], [0, 0.9], clamp);
  const ground = 560;
  return (
    <Svg>
      <Camera origin="640 520">
        <Sky tone="morning" id="thorn" />
        <Sun x={1060} y={150} r={34} glow={0.7} />
        <Hills />
        <Ground color="#7f5f3e" furrow="#634830" />
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 130 + i * 128;
          return <Sprout key={i} x={x} y={ground + (i % 2) * 20} h={grow * 70 * (1 - fade * 0.25)} droop={fade * 0.4} wither={fade * 0.8} sway={Math.sin(frame / 28 + i) * 3} />;
        })}
        {Array.from({ length: 6 }).map((_, i) => {
          const x = 80 + i * 225;
          return <ThornBush key={`t${i}`} x={x} y={ground + 30} grow={interpolate(thorns, [i * 0.06, 0.7 + i * 0.05], [0, 1], clamp)} seed={`tb${i}`} height={230} />;
        })}
        {Array.from({ length: 5 }).map((_, i) => {
          const x = 190 + i * 230;
          return <ThornBush key={`u${i}`} x={x} y={ground + 50} grow={interpolate(thorns, [0.2 + i * 0.05, 1], [0, 0.85], clamp)} seed={`tc${i}`} height={180} />;
        })}
        <rect x={0} y={0} width={W} height={720} fill="#2a2a20" opacity={thorns * 0.22} />
      </Camera>
    </Svg>
  );
};

// ── 좋은 땅 ───────────────────────────────────────────
export const GoodScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: d } = useDur();
  const p = frame / d;
  const grow = interpolate(p, [0.03, 0.45], [0, 1], clamp);
  const ripe = interpolate(p, [0.35, 0.75], [0, 1], clamp);
  const rows = [
    { y: 470, n: 24, h: 120, s: 0.7 },
    { y: 560, n: 20, h: 170, s: 0.9 },
    { y: 670, n: 16, h: 240, s: 1.2 },
  ];
  return (
    <Svg>
      <Camera origin="640 520">
        <Sky tone={ripe > 0.5 ? "golden" : "morning"} id={`good${ripe > 0.5 ? "g" : "m"}`} />
        <Sun x={1000} y={interpolate(ripe, [0, 1], [150, 230])} r={44} glow={0.6 + ripe * 0.6} color="#fff0bf" />
        <Hills color="#7f8f4f" far="#a8a774" />
        <Ground color="#5c3f28" furrow="#47301e" />
        {rows.map((r, ri) =>
          Array.from({ length: r.n }).map((_, i) => {
            const x = (i + 0.5) * (W / r.n) + (random(`wx${ri}${i}`) - 0.5) * 30;
            const delay = random(`wd${ri}${i}`) * 0.2;
            const g = interpolate(grow, [delay, Math.min(1, delay + 0.8)], [0, 1], clamp);
            return (
              <Wheat key={`${ri}-${i}`} x={x} y={r.y} h={g * r.h * (0.85 + random(`wh${ri}${i}`) * 0.3)} ripe={ripe} sway={Math.sin(frame / 30 + x / 140) * 8 * r.s} scale={r.s} />
            );
          })
        )}
      </Camera>
    </Svg>
  );
};

// ── 구절 카드 배경 ────────────────────────────────────
export const VerseBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Svg>
      <defs>
        <radialGradient id="vb" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#5a4632" />
          <stop offset="1" stopColor="#1f1812" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={W} height={720} fill="url(#vb)" />
      {Array.from({ length: 7 }).map((_, i) => (
        <polygon
          key={i}
          points={`${560 + i * 30},0 ${600 + i * 30},0 ${300 + i * 140 + Math.sin(frame / 60 + i) * 20},720 ${200 + i * 140 + Math.sin(frame / 60 + i) * 20},720`}
          fill="#ffe7b0"
          opacity={0.035}
        />
      ))}
    </Svg>
  );
};

// ── 3. 제자들의 질문 → 씨는 하나님의 말씀 ────────────
export const SeedWordScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useDur();
  const toCard = interpolate(frame, [9 * fps, 10.5 * fps], [0, 1], clamp);
  const glow = 0.6 + Math.sin(frame / 15) * 0.2;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - toCard }}>
        <Svg>
          <Camera>
            <Sky tone="dusk" id="disc" />
            <Hills color="#5f6a55" far="#7d8070" />
            <Ground color="#9c8462" />
            <g>
              {/* 가르치시는 분 (뒷모습·원거리) */}
              <g transform="translate(640 560) scale(2.1)">
                <path d="M-18 0 Q -16 -46 -12 -58 Q 0 -66 12 -58 Q 16 -46 18 0 Z" fill="#efe6d2" />
                <path d="M-16 -30 Q 0 -36 16 -30 L 14 0 L -14 0Z" fill="#9b3d32" opacity={0.85} />
                <circle cx={0} cy={-70} r={11} fill="#5a4334" />
                <path d="M-12 -72 Q 0 -88 12 -72 L 13 -60 Q 0 -64 -13 -60 Z" fill="#efe6d2" />
              </g>
              {[
                [380, 640, 2.4],
                [470, 600, 2.0],
                [810, 600, 2.0],
                [900, 645, 2.4],
                [300, 590, 1.6],
                [980, 590, 1.6],
              ].map(([x, y, s], i) => (
                <Person key={i} x={x} y={y + Math.sin(frame / 40 + i) * 1.5} s={s} color={["#7d5f45", "#8f7a5c", "#6f5a47", "#a07c5a", "#7a6a55", "#8b6f52"][i]} />
              ))}
            </g>
          </Camera>
        </Svg>
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: toCard }}>
        <VerseBackdrop />
        <Svg>
          <circle cx={640} cy={150} r={90} fill="#ffe7a8" opacity={0.12 * glow} />
          <circle cx={640} cy={150} r={46} fill="#ffe7a8" opacity={0.25 * glow} />
          <Seed x={640} y={150} s={4} rot={-20} color="#f3dc9c" />
        </Svg>
      </div>
    </>
  );
};

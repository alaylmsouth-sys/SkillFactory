import React from "react";
import { interpolate, random } from "remotion";

// 모든 그림은 1280×720 viewBox 기준입니다.
export const W = 1280;
export const H = 720;
export const HORIZON = 330;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Tone = "morning" | "noon" | "dim" | "golden" | "dusk";

const SKY: Record<Tone, [string, string]> = {
  morning: ["#9cc3d9", "#f3e3c3"],
  noon: ["#7fb0d6", "#f6efd8"],
  dim: ["#6f7f8c", "#c9c2ad"],
  golden: ["#e7b46a", "#fbe7b5"],
  dusk: ["#5b6f8f", "#f0c79a"],
};

export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    {children}
  </svg>
);

export const Sky: React.FC<{ tone: Tone; id: string }> = ({ tone, id }) => {
  const [top, bottom] = SKY[tone];
  return (
    <>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#sky-${id})`} />
    </>
  );
};

export const Sun: React.FC<{ x: number; y: number; r: number; glow: number; color?: string }> = ({
  x,
  y,
  r,
  glow,
  color = "#fff3c4",
}) => (
  <g>
    <circle cx={x} cy={y} r={r * 3} fill={color} opacity={0.18 * glow} />
    <circle cx={x} cy={y} r={r * 1.8} fill={color} opacity={0.3 * glow} />
    <circle cx={x} cy={y} r={r} fill={color} />
  </g>
);

export const Hills: React.FC<{ color?: string; far?: string }> = ({ color = "#8a9a6b", far = "#a9b28c" }) => (
  <g>
    <path d={`M0 ${HORIZON - 10} Q 180 250 380 300 T 780 290 T 1280 270 L1280 ${HORIZON + 30} L0 ${HORIZON + 30}Z`} fill={far} />
    <path d={`M0 ${HORIZON + 10} Q 260 280 520 320 T 1000 310 T 1280 315 L1280 ${HORIZON + 40} L0 ${HORIZON + 40}Z`} fill={color} />
  </g>
);

export const Ground: React.FC<{ color: string; furrow?: string }> = ({ color, furrow }) => (
  <g>
    <rect x={0} y={HORIZON + 20} width={W} height={H} fill={color} />
    {furrow &&
      Array.from({ length: 9 }).map((_, i) => {
        const y = HORIZON + 40 + i * i * 6 + i * 14;
        return <path key={i} d={`M0 ${y} Q 640 ${y - 8} 1280 ${y}`} stroke={furrow} strokeWidth={1.5 + i * 0.6} fill="none" opacity={0.5} />;
      })}
  </g>
);

// ── 씨 ──────────────────────────────────────────────
export const Seed: React.FC<{ x: number; y: number; s?: number; rot?: number; opacity?: number; color?: string }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  opacity = 1,
  color = "#e8d49a",
}) => (
  <ellipse
    cx={x}
    cy={y}
    rx={6 * s}
    ry={3.6 * s}
    fill={color}
    stroke="#8a6d3b"
    strokeWidth={1}
    opacity={opacity}
    transform={`rotate(${rot} ${x} ${y})`}
  />
);

// ── 새 ──────────────────────────────────────────────
export const Bird: React.FC<{ x: number; y: number; flap: number; flying: boolean; peck: number; flip?: boolean }> = ({
  x,
  y,
  flap,
  flying,
  peck,
  flip,
}) => {
  const wing = flying ? Math.sin(flap) * 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={0} rx={22} ry={12} fill="#3f3a36" />
      <g transform={`rotate(${flying ? 0 : peck * 35} 18 -4)`}>
        <circle cx={20} cy={-8} r={8} fill="#3f3a36" />
        <path d="M27 -9 L38 -6 L27 -4 Z" fill="#d79b3a" />
        <circle cx={22} cy={-10} r={1.6} fill="#fff" />
      </g>
      <path d="M-20 -2 L-36 -8 L-34 4 Z" fill="#3f3a36" />
      {flying ? (
        <path d={`M-6 -4 Q 0 ${-24 - wing} 14 ${-30 - wing} Q 6 -10 6 -2 Z`} fill="#5a524b" />
      ) : (
        <path d="M-12 -4 Q 0 -10 12 -2 Q 0 4 -12 2 Z" fill="#5a524b" />
      )}
      {!flying && (
        <g stroke="#d79b3a" strokeWidth={2}>
          <line x1={-4} y1={10} x2={-6} y2={22} />
          <line x1={6} y1={10} x2={8} y2={22} />
        </g>
      )}
    </g>
  );
};

// ── 새싹 / 줄기 ────────────────────────────────────
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.max(0, Math.min(1, t))));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

export const Sprout: React.FC<{ x: number; y: number; h: number; droop?: number; wither?: number; sway?: number }> = ({
  x,
  y,
  h,
  droop = 0,
  wither = 0,
  sway = 0,
}) => {
  if (h <= 0.5) return null;
  const color = mix("#5f9e3a", "#9a7b45", wither);
  const leaf = mix("#7cc04f", "#b08f52", wither);
  const topX = x + sway + droop * 0.6 * h;
  const topY = y - h + droop * 0.55 * h;
  return (
    <g>
      <path d={`M${x} ${y} Q ${x + sway * 0.4} ${y - h * 0.6} ${topX} ${topY}`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${topX} ${topY} q ${-16 + droop * 6} ${-8 + droop * 14} ${-24} ${4 + droop * 18} q 14 2 24 -4 Z`} fill={leaf} />
      <path d={`M${topX} ${topY} q ${16 + droop * 6} ${-8 + droop * 14} ${24} ${4 + droop * 18} q -14 2 -24 -4 Z`} fill={leaf} />
    </g>
  );
};

// ── 가시덤불 ──────────────────────────────────────
export const ThornBush: React.FC<{ x: number; y: number; grow: number; seed: string; height: number }> = ({ x, y, grow, seed, height }) => {
  if (grow <= 0) return null;
  const branches = Array.from({ length: 6 }).map((_, b) => {
    const pts: [number, number][] = [[x, y]];
    let cx = x;
    let cy = y;
    const steps = 7;
    const dir = (random(`${seed}-d-${b}`) - 0.5) * 2;
    for (let i = 1; i <= steps; i++) {
      cx += dir * 14 + (random(`${seed}-${b}-${i}`) - 0.5) * 26;
      cy -= (height / steps) * (0.7 + random(`${seed}-h-${b}-${i}`) * 0.5);
      pts.push([cx, cy]);
    }
    return pts;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${0.3 + grow * 0.7} ${grow}) translate(${-x} ${-y})`}>
      {branches.map((pts, b) => (
        <g key={b}>
          <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#3d3a26" strokeWidth={5 - b * 0.4} strokeLinejoin="round" />
          {pts.slice(1).map(([px, py], i) => (
            <g key={i} stroke="#2b2918" strokeWidth={2}>
              <line x1={px} y1={py} x2={px - 10} y2={py - 7} />
              <line x1={px} y1={py} x2={px + 10} y2={py - 5} />
            </g>
          ))}
          {pts.slice(2).map(([px, py], i) =>
            i % 2 === 0 ? <ellipse key={`l${i}`} cx={px + 8} cy={py + 4} rx={9} ry={4} fill="#4d5a2c" transform={`rotate(-25 ${px + 8} ${py + 4})`} /> : null
          )}
        </g>
      ))}
    </g>
  );
};

// ── 밀 이삭 ────────────────────────────────────────
export const Wheat: React.FC<{ x: number; y: number; h: number; ripe: number; sway: number; scale?: number }> = ({ x, y, h, ripe, sway, scale = 1 }) => {
  if (h <= 1) return null;
  const stem = mix("#6ea43e", "#c99a3e", ripe);
  const head = mix("#88b84d", "#e3b04b", ripe);
  const tx = x + sway;
  const ty = y - h;
  const headLen = 34 * scale * Math.min(1, h / 120);
  return (
    <g>
      <path d={`M${x} ${y} Q ${x + sway * 0.3} ${y - h * 0.5} ${tx} ${ty}`} stroke={stem} strokeWidth={3 * scale} fill="none" />
      <path d={`M${x} ${y - h * 0.35} q ${-18 * scale} ${-14 * scale} ${-30 * scale} ${-6 * scale}`} stroke={stem} strokeWidth={2.5 * scale} fill="none" />
      {Array.from({ length: 6 }).map((_, i) => {
        const gy = ty - (i / 6) * headLen;
        const gx = tx + (sway / Math.max(h, 1)) * (i * 6);
        return (
          <g key={i}>
            <ellipse cx={gx - 4 * scale} cy={gy} rx={4.5 * scale} ry={7 * scale} fill={head} transform={`rotate(-20 ${gx - 4 * scale} ${gy})`} />
            <ellipse cx={gx + 4 * scale} cy={gy} rx={4.5 * scale} ry={7 * scale} fill={head} transform={`rotate(20 ${gx + 4 * scale} ${gy})`} />
          </g>
        );
      })}
      <line x1={tx} y1={ty - headLen} x2={tx + sway * 0.1} y2={ty - headLen - 16 * scale} stroke={head} strokeWidth={1.5} />
    </g>
  );
};

// ── 사람 실루엣 ────────────────────────────────────
export const Person: React.FC<{ x: number; y: number; s: number; color: string; head?: string }> = ({ x, y, s, color, head = "#3b2f28" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 Q -14 -40 -10 -52 Q 0 -60 10 -52 Q 14 -40 16 0 Z" fill={color} />
    <circle cx={0} cy={-64} r={10} fill={head} />
    <path d="M-11 -66 Q 0 -80 11 -66 L 12 -56 Q 0 -60 -12 -56 Z" fill={color} opacity={0.9} />
  </g>
);

export const Boat: React.FC<{ x: number; y: number; bob: number; withTeacher: boolean }> = ({ x, y, bob, withTeacher }) => (
  <g transform={`translate(${x} ${y + bob}) rotate(${bob * 0.4})`}>
    {withTeacher && (
      <g>
        <path d="M-14 -6 Q -12 -44 0 -50 Q 12 -44 14 -6 Z" fill="#efe6d2" />
        <path d="M-14 -24 Q 0 -30 14 -24 L 12 -6 L -12 -6Z" fill="#9b3d32" opacity={0.85} />
        <circle cx={0} cy={-60} r={11} fill="#5a4334" />
        <path d="M-12 -62 Q 0 -78 12 -62 L 13 -50 Q 0 -54 -13 -50 Z" fill="#efe6d2" />
      </g>
    )}
    <path d="M-120 -6 L 120 -6 Q 100 26 70 30 L -70 30 Q -100 26 -120 -6 Z" fill="#6b4a2f" />
    <path d="M-120 -6 L 120 -6 L 114 2 L -114 2 Z" fill="#8a6440" />
    <line x1={60} y1={-6} x2={60} y2={-120} stroke="#5a3f28" strokeWidth={5} />
    <path d="M60 -116 L 60 -30 L 10 -36 Z" fill="#e9dfc6" opacity={0.85} />
  </g>
);

export const Water: React.FC<{ frame: number; top: number; bottom: number }> = ({ frame, top, bottom }) => (
  <g>
    <defs>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7fa9bf" />
        <stop offset="1" stopColor="#4f7d97" />
      </linearGradient>
    </defs>
    <rect x={0} y={top} width={W} height={bottom - top} fill="url(#water)" />
    {Array.from({ length: 14 }).map((_, i) => {
      const y = top + 14 + i * ((bottom - top - 20) / 14);
      const off = ((frame * (0.6 + (i % 3) * 0.2) + random(`r${i}`) * 400) % 1600) - 300;
      return <line key={i} x1={off} y1={y} x2={off + 120 + (i % 4) * 30} y2={y} stroke="#d8ecf3" strokeWidth={2} opacity={0.35} strokeLinecap="round" />;
    })}
  </g>
);

export { clamp, interpolate, random, mix };

// 네 가지 밭 비유 — 5분 영상 초안 데이터
// 근거: 마 13:1–23, 막 4:1–20, 눅 8:4–15
// 자막은 four-soils-video/subtitles.srt 와 같은 내용·같은 시간입니다.

export const FPS = 30;
export const DURATION_SEC = 300;

export type SceneKind =
  | "lake"
  | "sow"
  | "path"
  | "rocky"
  | "thorns"
  | "good"
  | "verse"
  | "seedWord"
  | "closing";

export type Scene = {
  id: string;
  kind: SceneKind;
  start: number; // 초
  end: number; // 초
  // 해석 장면일 때 앞부분에 보여줄 제목 카드
  chapter?: { order: string; name: string; meaning: string; ref: string };
};

export const SCENES: Scene[] = [
  { id: "1-opening", kind: "lake", start: 0, end: 30 },
  { id: "2-sow", kind: "sow", start: 30, end: 36 },
  { id: "2-path", kind: "path", start: 36, end: 45 },
  { id: "2-rocky", kind: "rocky", start: 45, end: 58 },
  { id: "2-thorns", kind: "thorns", start: 58, end: 67 },
  { id: "2-good", kind: "good", start: 67, end: 82 },
  { id: "2-verse", kind: "verse", start: 82, end: 90 },
  { id: "3-seed", kind: "seedWord", start: 90, end: 115 },
  {
    id: "4-path",
    kind: "path",
    start: 115,
    end: 155,
    chapter: {
      order: "첫째 밭",
      name: "길가",
      meaning: "듣고 깨닫지 못하는 자",
      ref: "마 13:19 · 눅 8:12",
    },
  },
  {
    id: "5-rocky",
    kind: "rocky",
    start: 155,
    end: 195,
    chapter: {
      order: "둘째 밭",
      name: "돌밭",
      meaning: "기쁨으로 받으나 뿌리가 없는 자",
      ref: "마 13:20–21",
    },
  },
  {
    id: "6-thorns",
    kind: "thorns",
    start: 195,
    end: 235,
    chapter: {
      order: "셋째 밭",
      name: "가시떨기",
      meaning: "염려와 재물의 유혹에 막힌 자",
      ref: "마 13:22 · 눅 8:14",
    },
  },
  {
    id: "7-good",
    kind: "good",
    start: 235,
    end: 275,
    chapter: {
      order: "넷째 밭",
      name: "좋은 땅",
      meaning: "듣고 깨달아 인내로 결실하는 자",
      ref: "마 13:23 · 눅 8:15",
    },
  },
  { id: "8-closing", kind: "closing", start: 275, end: 300 },
];

export type Cue = { start: number; end: number; text: string };

const t = (m: number, s: number) => m * 60 + s;

export const CUES: Cue[] = [
  { start: t(0, 0), end: t(0, 9), text: "예수께서 바닷가에 앉으셨을 때,\n큰 무리가 모여들었습니다." },
  { start: t(0, 9), end: t(0, 19), text: "예수께서는 배에 올라 앉으시고,\n무리는 해변에 서 있었습니다." },
  { start: t(0, 19), end: t(0, 30), text: "그리고 많은 것을 비유로 말씀하셨습니다.\n(마태복음 13:1–3)" },
  { start: t(0, 30), end: t(0, 36), text: "씨를 뿌리는 자가 뿌리러 나갔습니다." },
  { start: t(0, 36), end: t(0, 45), text: "어떤 씨는 길가에 떨어지매,\n새들이 와서 먹어버렸습니다." },
  { start: t(0, 45), end: t(0, 58), text: "어떤 씨는 흙이 얕은 돌밭에 떨어지매, 곧 싹이 났으나\n해가 돋은 후에 타서 뿌리가 없으므로 말랐습니다." },
  { start: t(0, 58), end: t(1, 7), text: "어떤 씨는 가시떨기 위에 떨어지매,\n가시가 자라서 기운을 막았습니다." },
  { start: t(1, 7), end: t(1, 22), text: "그리고 어떤 씨는 좋은 땅에 떨어지매, 결실하여\n어떤 것은 백 배, 어떤 것은 육십 배, 어떤 것은 삼십 배가 되었습니다." },
  { start: t(1, 30), end: t(1, 40), text: "제자들이 이 비유의 뜻을 물었습니다.\n예수께서 말씀하셨습니다." },
  { start: t(1, 55), end: t(2, 5), text: "길가에 뿌려졌다는 것은,\n말씀을 듣고 깨닫지 못하는 자입니다." },
  { start: t(2, 5), end: t(2, 15), text: "악한 자가 와서\n그 마음에 뿌려진 것을 빼앗아 갑니다. (마태복음 13:19)" },
  { start: t(2, 15), end: t(2, 35), text: "마귀가 와서 말씀을 빼앗는 것은\n\"믿어 구원을 얻지 못하게 하려는 것\" (누가복음 8:12)" },
  { start: t(2, 35), end: t(2, 47), text: "돌밭에 뿌려졌다는 것은,\n말씀을 듣고 곧 기쁨으로 받는 자입니다." },
  { start: t(2, 47), end: t(2, 57), text: "그러나 그 속에 뿌리가 없어\n잠시 견딜 뿐이요," },
  { start: t(2, 57), end: t(3, 15), text: "말씀으로 인하여 환난이나 박해가 일어날 때에는\n곧 넘어집니다. (마태복음 13:20–21)" },
  { start: t(3, 15), end: t(3, 25), text: "가시떨기에 뿌려졌다는 것은,\n말씀을 듣되" },
  { start: t(3, 25), end: t(3, 40), text: "세상의 염려와 재물의 유혹에 말씀이 막혀\n결실하지 못하는 자입니다. (마태복음 13:22)" },
  { start: t(3, 40), end: t(3, 55), text: "누가는 이것을\n\"이생의 염려와 재물과 향락\"이라 기록합니다. (누가복음 8:14)" },
  { start: t(3, 55), end: t(4, 5), text: "좋은 땅에 뿌려졌다는 것은,\n말씀을 듣고 깨닫는 자입니다. (마태복음 13:23)" },
  { start: t(4, 5), end: t(4, 20), text: "착하고 좋은 마음으로 말씀을 듣고,\n지키어, 인내로 결실하는 자입니다. (누가복음 8:15)" },
  { start: t(4, 20), end: t(4, 35), text: "어떤 것은 백 배, 어떤 것은 육십 배,\n어떤 것은 삼십 배의 열매를 맺습니다." },
  { start: t(4, 35), end: t(4, 43), text: "이 비유를 마치시며,\n예수께서 말씀하셨습니다." },
];

// 화면 가운데 크게 보여주는 구절 카드 (자막 대신)
export type VerseCard = { start: number; end: number; quote: string; ref: string; sub?: { quote: string; ref: string } };

export const VERSE_CARDS: VerseCard[] = [
  { start: t(1, 22), end: t(1, 30), quote: "귀 있는 자는 들으라", ref: "마태복음 13:9" },
  {
    start: t(1, 40),
    end: t(1, 55),
    quote: "씨는 하나님의 말씀이요",
    ref: "누가복음 8:11",
    sub: { quote: "뿌리는 자는 말씀을 뿌리는 것이라", ref: "마가복음 4:14" },
  },
  { start: t(4, 43), end: t(4, 53), quote: "그러므로 너희가 어떻게 들을까\n스스로 삼가라", ref: "누가복음 8:18" },
  { start: t(4, 53), end: t(5, 0), quote: "귀 있는 자는 들으라", ref: "마태복음 13:9" },
];

// 좋은 땅 해석 중 강조 자막 (눅 8:15)
export const EMPHASIS = { start: t(4, 5), end: t(4, 20), words: ["듣고", "지키어", "인내로"] };

export const TITLE = {
  start: 0,
  end: 8,
  title: "네 가지 밭",
  subtitle: "씨 뿌리는 자의 비유",
  refs: "마태복음 13장 · 마가복음 4장 · 누가복음 8장",
};

export const ALL_TEXT = [
  ...CUES.map((c) => c.text),
  ...VERSE_CARDS.flatMap((v) => [v.quote, v.ref, v.sub?.quote ?? "", v.sub?.ref ?? ""]),
  ...SCENES.flatMap((s) => (s.chapter ? Object.values(s.chapter) : [])),
  ...EMPHASIS.words,
  TITLE.title,
  TITLE.subtitle,
  TITLE.refs,
  "초안",
].join("");

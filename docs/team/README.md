# SkillFactory 팀

`.claude/agents/` 에 4명의 AI 팀원(Claude Code 서브에이전트)이 있습니다.

| 이름 | 역할 | 결과물 위치 |
|---|---|---|
| `planner` | 기획자 — 목표·씬 구성·작업 분배 | `docs/plans/` |
| `designer` | 디자이너 — 색상·폰트·레이아웃·모션 스펙 | `docs/design/` |
| `developer` | 개발자 — Remotion 코드 구현·렌더 | `src/` |
| `marketer` | 마케터 — 제목·카피·해시태그·배포 전략 | `docs/marketing/` |

## 사용법
Claude Code에서 이름을 불러 일을 맡기면 됩니다.

- "planner 에게 30초 제품 소개 영상 기획 맡겨줘"
- "designer 로 기획서에 맞는 스타일 가이드 만들어줘"
- "developer 가 디자인 스펙대로 영상 구현해줘"
- "marketer 로 유튜브 제목이랑 쇼츠 카피 써줘"

## 권장 흐름
기획자 → 디자이너 → 개발자 → 마케터 (마케터의 훅/CTA 제안은 기획 단계에 미리 받아도 좋습니다)

`/agents` 명령으로 팀원 목록을 보고 수정할 수 있습니다.

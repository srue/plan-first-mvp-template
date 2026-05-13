# CLAUDE.md

이 파일은 Claude Code가 이 프로젝트에서 일할 때 따라야 할 컨벤션을 정리합니다.

## Plan workflow

Plan mode에서 사용자가 plan을 승인한 직후(즉, `ExitPlanMode`가 호출된 직후), 작업 plan을 다음 위치에 항상 저장합니다:

```
docs/plans/<feature-slug>/plan.md
```

- 형식은 `docs/plans/_template.md`를 따릅니다.
- 슬러그(`<feature-slug>`)는 plan 주제에서 케밥 케이스 2~4단어로 도출. 명확하지 않으면 사용자에게 짧은 슬러그를 한 번만 확인.
- `~/.claude/plans/*.md`는 working draft이고, `docs/plans/`는 팀 공유 정본입니다.

### 섹션 매핑(작업 plan → 템플릿)

| 작업 plan 섹션 | 템플릿 섹션 |
|---|---|
| Context | Why + TL;DR |
| Approach (전체) | Technical Approach |
| 테스트 케이스 | Test Plan |
| 수동/스모크 검증 | Validations Needed |
| 사용자 결정 | Decision Log (append-only) |
| 비포함·확정 거절 항목 | Scope > Non-Goals |

### Decision Log 규칙

- **Append-only**: 결정이 바뀌면 새 행을 추가, 이전 행은 절대 삭제·수정하지 않음. 과거 결정의 근거를 보존하는 것이 목적.
- 일자, 결정, 근거, 결정자(개발/PM/사용자 등) 4열 유지.

### plan 동기화

- PR을 머지할 때 plan.md도 함께 업데이트해 stale 방지.
- 구현 도중 결정이 바뀌면 Decision Log에 새 행 추가.

## Design system

이 템플릿은 `design-system/` 폴더에 **Wanted Design System** 스냅샷(CC BY 4.0)을 포함합니다. 페이지·UI·컴포넌트를 만드는 모든 작업에서 임의 색·임의 spacing·임의 type 사이즈 만들지 말고 이 시스템의 토큰·규칙에 정렬하세요.

### 작업 시작 전 반드시 읽을 것

1. `design-system/README.md` — 시스템 원칙, voice, 컬러·타이포·스페이싱 규칙 전체 개요
2. `design-system/colors_and_type.css` — 모든 컬러 토큰과 Pretendard JP type scale을 CSS variable로 제공. **그대로 import해서 사용**.
3. 작업할 컴포넌트 종류에 맞는 `design-system/preview/*.html` specimen (buttons / inputs / card-job / alerts / badges / icons / colors-* / type-* / spacing-scale / radii / shadows)
4. `design-system/ui_kits/wanted-web/` — 실제 production-style 페이지 합성 예시 (페이지 레이아웃 참고)

### 핵심 규칙 (위반 금지)

- 본문에 순수 `#000` 사용 금지. 기본 본문은 `coolNeutral-22 + opacity-88` (≈ `rgba(46,47,51,0.88)`).
- 이모지 금지. 상태/의미는 semantic color + 아이콘으로.
- Typeface는 **Pretendard JP** (KR/EN/JP 모두). Wanted Sans는 로고·히어로용 ceremonial.
- 토큰명은 시스템 컨벤션 그대로: `color-atomic-blue-50`, `color-semantic-static-white` 등 풀 하이픈 네임.
- Opacity는 14단계 토큰만 사용 (0.05 / 0.08 / 0.12 / 0.16 / 0.22 / 0.28 / 0.35 / 0.43 / 0.52 / 0.61 / 0.74 / 0.88 / 0.97 / 1). 임의 opacity 만들지 말 것.
- 타입 letter-spacing은 사이즈와 페어로 사용 (Display 1 = -0.0319em, Body 1 = +0.0057em 등). 사이즈만 따로 떼서 쓰지 말 것.
- Brand accent: `#0066FF`. Critical: `#FF4242`. Positive: `#00BF40`.
- Voice: 한국어 polite-formal (`-입니다 / -습니다`), 영어 plain professional, 마케팅 과장 금지.

시스템에서 답을 못 찾는 경우에만 fallback 결정을 하고, 그 사실을 사용자에게 명시하세요.

## MVP 인계 규칙

이 템플릿으로 시작한 MVP는 **plan.md가 요구사항 정본**입니다. 개발팀에 인계할 때:

1. GitHub 리포 URL
2. 배포(MVP) URL
3. `docs/plans/<slug>/plan.md` 경로

세 가지를 함께 전달합니다. 개발팀은 plan.md를 먼저 읽고 코드를 검토합니다.

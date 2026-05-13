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

## MVP 인계 규칙

이 템플릿으로 시작한 MVP는 **plan.md가 요구사항 정본**입니다. 개발팀에 인계할 때:

1. GitHub 리포 URL
2. 배포(MVP) URL
3. `docs/plans/<slug>/plan.md` 경로

세 가지를 함께 전달합니다. 개발팀은 plan.md를 먼저 읽고 코드를 검토합니다.

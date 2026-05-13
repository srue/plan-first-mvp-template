# [기능명] Plan

> **Status**: Draft → In Review → In Progress → Shipped (또는 Cancelled)
> **Owner**: 기획 @PM · 개발 @dev
> **Target**: YYYY-MM (목표 출시, 미정 가능)
> **Last Updated**: YYYY-MM-DD

> **이 템플릿 사용법**
> 1. 새 기능 시작 시 이 파일을 `docs/plans/<feature-slug>/plan.md`로 복사
> 2. PM이 상단(TL;DR ~ Links) 채움. 일부 비워둔 채로 검토 가능
> 3. 개발팀이 하단(Technical Approach 이하) 채움
> 4. 결정 변경 시 Decision Log에 새 행 추가만 (이전 행 삭제 X)
> 5. PR 머지 시 plan.md도 같이 업데이트해서 stale 방지
> 6. 너무 많은 섹션이라 부담스러우면 — 작은 기능엔 TL;DR, Why, Scope, AC, Open Questions만 채워도 됨

## TL;DR
3~5줄로 전체 요약. 회의·Slack에서 30초 안에 읽을 수 있게.

## Why
누구의 / 어떤 문제를 / 왜 지금 / 안 하면 무엇을 잃는가.

## Success Criteria
출시 후 N주 내 측정. 가능하면 숫자.

## Scope

### P0 (이번 MVP에 포함)
- 

### Non-Goals (이번에 명시적으로 제외 — 추가 요청 들어와도 거절)
- 

### Maybe Later (P1 이후 후보 — 확정 X, 검토 가능)
- 

## User Stories & Acceptance Criteria

| 스토리 | 인수 기준 |
|---|---|
| As [역할], [행동], so that [효과] | 체크리스트 또는 Given/When/Then |

## Edge Cases
> 발생할 수 있는 시나리오 — 처리 방법 결정 필요. 비즈니스·UX 예외 위주. 기술 예외는 Technical Approach에서.

- 

## Risks & Assumptions
> 가정·믿음이 깨질 가능성 — 사전 대비 필요. Edge Cases와 차이: Edge는 "처리 방법 결정", Risk는 "사전 대비".

- **가정**: 이게 사실이라고 가정함 (깨지면 계획 무너짐)
- **리스크 (높음/중간/낮음)**: 발생 가능한 문제 + 대응책

## Dependencies
- **선행 (Blocked by)**: 이게 끝나야 우리가 시작 가능
- **후행 (Blocks)**: 우리가 끝나야 다른 게 시작 가능
- **외부**: 외부 팀·시스템·법무·결제사 등

## Open Questions
> PM·운영 답변으로 해결되는 결정. yes/no/선택지 형태. 답이 곧 정해짐.

| Q | 담당자 | 기한 | 답변 |
|---|---|---|---|

## Validations Needed
> 답변이 아니라 실험·조사·POC로 확인하는 것. 프로토타입·외부 API 검증·성능 측정 등. "물어보면 답이 나오는 게 아닌" 항목.

| 검증 항목 | 방법 | 담당자 | 기한 | 결과 |
|---|---|---|---|---|

## Rollout
- **출시 방식**: feature flag / 점진 노출 / 전체 출시
- **첫 노출 대상**: 
- **롤백 조건**: 어떤 지표·이벤트 발생 시 롤백할지
- **운영 인계**: 운영팀에 어떤 가이드·교육 필요한지

## Metrics
- 측정 지표 + 대시보드 위치
- 출시 후 N주차에 어떤 지표가 어디로 가야 성공·실패 판단

## Links
- 본 문서 출처 (PM 산출물):
- Figma:
- 관련 분석 / Feasibility:
- 관련 이슈 / PR:

---

## Technical Approach (개발팀 작성)
- 도메인 모델 변경 (신규 엔티티, 변경 엔티티)
- 핵심 구조 결정
- 변경 영향 모듈
- 기술적 위험 영역 (동시성, 외부 의존, 마이그레이션 등)

## Test Plan (개발팀 작성)
- 단위 / 통합 / 수동 / UAT
- 성능·부하 테스트 필요 여부

## Decision Log
> Append only. 결정 변경 시 새 행 추가, 이전 행 삭제 X. 과거 결정의 근거를 보존하는 게 목적.

| 일자 | 결정 | 근거 | 결정자 |
|---|---|---|---|

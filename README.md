# Plan-First MVP Template

기획자가 Claude Code로 MVP를 만들고, 그 결과를 개발팀에 정확히 인계하기 위한 템플릿입니다. **요구사항(plan.md)이 코드와 같은 리포에 살아 있는 것**이 이 템플릿의 핵심입니다.

## 누구를 위한 템플릿인가

- **기획자/PM**: 자연어로 요구사항을 정리하면서 동시에 MVP 코드를 만들고 싶은 사람.
- **개발팀**: MVP를 인계받을 때, 코드만 받지 말고 요구사항 문서(plan.md)도 함께 받아 두고 싶은 사람.

## 5단계 사용법

### 1. 새 리포 만들기

이 리포 페이지 우측 상단의 녹색 **"Use this template"** 버튼 → "Create a new repository" → 본인 계정/조직에 신규 리포 생성.

### 2. 로컬에 clone

```bash
git clone https://github.com/<your-org>/<your-new-repo>.git
cd <your-new-repo>
```

### 3. Claude Code 시작

```bash
claude
```

### 4. plan 모드로 요구사항 작성

대화창에서 만들고 싶은 MVP를 자연어로 설명하세요. 예:

> 행사장 예약 사이트 MVP를 만들고 싶다. 게스트가 공간을 검색하고 예약 신청을 보낼 수 있어야 한다. 호스트는 신청을 승인/거절한다.

Claude가 plan을 제시하면 검토 후 **승인**합니다. 승인 직후, 요구사항이 자동으로 다음 위치에 저장됩니다:

```
docs/plans/<feature-slug>/plan.md
```

> 💡 슬러그가 불명확하면 Claude가 한 번 짧게 묻습니다 (예: "slug를 `event-booking`으로 할까요?").

### 5. 개발팀에 인계

MVP 빌드·배포가 끝나면 개발팀에 **세 가지**를 함께 전달하세요:

1. GitHub 리포 URL
2. 배포(MVP) URL
3. `docs/plans/<slug>/plan.md` 경로 (또는 GitHub 링크)

개발팀은 plan.md를 먼저 읽고 코드를 검토합니다. 요구사항이 명확하므로 인수 시간이 크게 줄어듭니다.

## 폴더 구조

```
.
├── .claude/
│   └── settings.json         # ExitPlanMode 후 plan 자동 저장 hook
├── design-system/            # Wanted Design System 스냅샷 (CC BY 4.0)
│   ├── README.md             # 시스템 원칙·voice·토큰 네이밍 규칙
│   ├── colors_and_type.css   # 컬러 토큰 + Pretendard JP type scale (CSS variable)
│   ├── preview/              # 컴포넌트 specimen (buttons, inputs, cards, alerts...)
│   ├── ui_kits/wanted-web/   # production-style 페이지 합성 예시
│   ├── assets/               # 로고
│   └── ATTRIBUTION.md        # 출처·라이선스
├── docs/
│   └── plans/
│       ├── _template.md      # plan 작성 템플릿 (PM/개발팀 공동 작성)
│       └── <feature-slug>/
│           └── plan.md       # 실제 요구사항 (자동 생성)
├── CLAUDE.md                 # Claude Code 컨벤션 (디자인 시스템 사용 규칙 포함)
└── README.md
```

## 디자인 시스템

페이지·UI를 만들 때 Claude Code는 항상 `design-system/` 폴더의 토큰과 규칙에 정렬해서 코드를 생성합니다 (자세한 규칙은 [CLAUDE.md](./CLAUDE.md#design-system) 참고). 임의 색·임의 spacing·임의 사이즈가 생기지 않으므로 일관된 UI를 빠르게 만들 수 있습니다.

다른 디자인 시스템을 쓰고 싶다면 `design-system/` 폴더 내용을 교체하고 `CLAUDE.md`의 "Design system" 섹션 규칙만 갱신하세요.

## plan.md 템플릿 구성

`docs/plans/_template.md`는 다음 섹션을 포함합니다:

- **TL;DR / Why / Success Criteria** — 30초 안에 파악되는 요약
- **Scope** — P0(포함) / Non-Goals(제외) / Maybe Later(후순위)
- **User Stories & Acceptance Criteria** — 인수 조건
- **Edge Cases / Risks & Assumptions / Dependencies** — 사전 대비
- **Open Questions / Validations Needed** — 답·실험으로 해결할 사항
- **Rollout / Metrics** — 출시·측정 계획
- **Technical Approach / Test Plan** — 개발팀이 채움
- **Decision Log** — append-only 의사결정 기록

작은 기능에는 TL;DR / Why / Scope / Acceptance Criteria / Open Questions 정도만 채워도 충분합니다.

## FAQ

**Q. plan을 손으로 직접 써도 되나요?**
A. 네. `docs/plans/<slug>/plan.md`를 직접 만들어도 동일하게 동작합니다. Claude Code의 plan 모드를 활용하면 자동 생성될 뿐입니다.

**Q. plan이 도중에 바뀌면?**
A. Decision Log에 새 행을 추가하세요. **이전 결정은 삭제하지 말고**, 변경 사실을 누적 기록해 과거 맥락이 살아 있게 유지합니다.

**Q. Claude가 plan을 자동 저장하지 않으면?**
A. `.claude/settings.json`이 있는지 확인하고, 없으면 이 템플릿에서 다시 복사하세요. 이미 진행 중인 세션이라면 `/hooks` 명령으로 hook을 reload하거나 Claude Code를 재시작하세요.

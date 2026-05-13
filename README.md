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

## 기존 리포에 적용하기

GitHub의 **"Use this template"** 버튼은 **새 리포 생성 전용**입니다. 이미 존재하는 리포에는 직접 적용할 수 없으므로, 아래 세 방법 중 상황에 맞는 것을 선택하세요.

### 방법 1. 필요한 파일만 복사 (가장 간단, 추천)

기존 리포에 이미 코드가 있고 plan workflow + design system만 도입하고 싶을 때.

```bash
cd /path/to/existing-repo

# 템플릿을 임시로 clone
git clone --depth=1 https://github.com/srue/plan-first-mvp-template.git /tmp/pfmt

# 필요한 것만 복사 (기존 README/CLAUDE.md는 덮어쓰기 주의)
cp -R /tmp/pfmt/.claude .
cp -R /tmp/pfmt/design-system .
cp -R /tmp/pfmt/docs .
cp /tmp/pfmt/CLAUDE.md .         # 기존 CLAUDE.md가 있으면 머지하세요

# 정리
rm -rf /tmp/pfmt

git add .claude design-system docs CLAUDE.md
git commit -m "chore: adopt plan-first-mvp-template (design system + plan workflow)"
git push
```

> ⚠️ 같은 이름의 파일이 있으면 덮어쓰기됩니다. 특히 `CLAUDE.md`, `README.md`는 미리 백업하거나 수동 머지하세요.

### 방법 2. Git history까지 합치기 (`--allow-unrelated-histories`)

템플릿 commit history를 보존하고 **앞으로 템플릿 업데이트도 받고 싶을 때**.

```bash
cd /path/to/existing-repo
git remote add template https://github.com/srue/plan-first-mvp-template.git
git fetch template
git merge template/main --allow-unrelated-histories
# 충돌 해결 후
git commit
git push

# 일회성이면 remote 제거, 계속 동기화하려면 유지
git remote remove template
```

이후 템플릿이 업데이트되면 `git fetch template && git merge template/main`으로 동기화 가능.

**장점**: 양방향 동기화 가능. **단점**: 충돌 해결 필요, history가 두 갈래로 보임.

### 방법 3. `degit` (history 없이 파일만)

```bash
npx degit srue/plan-first-mvp-template existing-repo-folder --force
```

git history 없이 파일만 가져옴. 깔끔하지만 기존 파일을 덮어씀 — **빈 폴더에서만 사용 권장**.

### 어떤 방법을 쓸까

| 기존 리포 상태 | 추천 |
|---|---|
| 빈 리포거나 거의 빈 상태 | **방법 1** — 가장 깔끔 |
| 이미 코드가 많음 + plan/design system만 추가 | **방법 1** — 충돌 위험 최소 |
| 템플릿 업데이트를 주기적으로 받고 싶음 | **방법 2** — remote + merge |
| 새 폴더에 깨끗이 부어넣고 싶음 | **방법 3** — degit |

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

**Q. 이미 만들어 놓은 기존 리포에도 적용할 수 있나요?**
A. "Use this template" 버튼은 새 리포 전용이지만, 기존 리포에는 위 [기존 리포에 적용하기](#기존-리포에-적용하기) 섹션의 세 가지 방법으로 도입할 수 있습니다.

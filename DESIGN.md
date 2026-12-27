# 서울 지하철 왕조 (Seoul Metro Dynasties) — 5표면 통합 디자인 시스템

## 1. 정본 적용 범위 및 브랜드 계약

이 문서는 **서울 지하철 왕조 (Seoul Metro Dynasties)**의 5개 활성 표면을 하나로 묶는 단일 디자인 시스템 정본이다.

1. **UE 5.8.4 인게임 HUD 및 메뉴** (`SmdSlice1Theme.{h,cpp}`, `SSmdLBracketPanel`, `SmdBattleHudWidget.cpp`) — **다크 정본 기준선**
2. **`@seoul-dengoku/shared-web-ui`** (`tools/shared-web-ui/src/tokens.css`, `styles.css`) — **웹 토큰 SSOT**
3. **공식 쇼케이스 사이트** (`site/`, VitePress) — 겨울 건축 극성(Dual-Polarity) 쇼케이스
4. **공식 한국어 위키** (`sss.linalab.io`) — 듀얼 테마 백과사전 작업 공간
5. **연계 웹 도구** (`tools/portal`, `gdd/viewer`, `tools/document-renderer`, `tools/portrait`)

### 폐기 및 금지 규칙

- **구 제목 사용 금지**: `서울:전국`, `서울전국`, `Metro Dynasties: Seoul` 등 은퇴한 제목을 화면 헤더·타이틀·푸터·문서 크롬에 노출하지 않는다. 정본 브랜드는 오직 **`서울 지하철 왕조` / `Seoul Metro Dynasties`**다.
- **금화(`#C9A227`) 및 구 강조색 폐기**: CK3 금색(`#C9A227`), 따뜻한 크림(`#f7f7f4`), 구 적갈색·주황 그라데이션(`#b63c32 -> #e0914a`, `#e0675c`)을 사용하지 않는다. 경제는 오직 **5대 실물 물자(식량·물·연료·전력·의료)**다.
- **Animus·글리치·홀로그램 금지**: AC1에서 빌려온 요소는 절제된 건축적 기하(1px 헤어라인, 명확한 타이포그래피, 차분한 명도 대비)뿐이다. 글리치·스캔라인·색수차·네온 발광·과한 그림자·가짜 글래스모피즘을 금지한다.
- **인게임 전투 규칙**: 실시간 흐름만 허용한다(일시정지·배속·명령 큐 UI 금지, 불투명 컷어웨이, 저발광 빛 금기 `<= 0.06` emissive).

## 2. 색 토큰 (듀얼 극성 + v4 3세력)

### 다크 테마 — UE 5.8.4 `SmdSlice1Theme` 정본 기준선 (`data-sui-theme="dark"`, `.dark`)

| 역할 | `--sui-*` 토큰 | VitePress 토큰 | 값 | 용도 |
|---|---|---|---|---|
| 배경 (Canvas) | `--sui-color-canvas` | `--vp-c-bg` | `#0D1116` | 심부 지하철 슬레이트 바탕 |
| 오목 면 (Sunken) | `--sui-color-surface-sunken` | `--vp-c-bg-soft`, `--vp-nav-bg-color` | `#141A21` | 내비·데이터 웰·표 헤더 |
| 기본 면 (Surface) | `--sui-color-surface` | `--vp-c-bg-alt` | `#1A222C` | 주요 패널·HUD 프레임·카드 |
| 융기 면 (Raised) | `--sui-color-surface-raised` | `--vp-c-bg-elv` | `#222D3A` | 팝오버·활성 트레이·호버 면 |
| 주 글자 (Ink) | `--sui-color-ink` | `--vp-c-text-1` | `#EEF3F8` | 고대비 스노우 슬레이트 본문 (`14.37:1` / Surface) |
| 보조 글자 | `--sui-color-ink-secondary` | `--vp-c-text-2` | `#D0DDE8` | 설명·라벨·메타 (`11.60:1` / Surface) |
| 약한 글자 | `--sui-color-ink-muted` | `--vp-c-text-3` | `#BCCAD8` | 주석·시각·비활성 탭 (`9.61:1` / Surface) |
| 구분선 (Line) | `--sui-color-line` | `--vp-c-divider` | `#394B5E` | 1px 건축적 경계선·브래킷 지지선 |
| 포커스 / 강조 | `--sui-color-focus`, `--sui-color-accent` | `--vp-c-brand-1` | `#A9D1E3` | 아이스블루 포커스·선택·링크 (`9.87:1` / Surface, 버튼 텍스트 `#0D1116` `11.65:1`) |

### 라이트 테마 — 윈터 스톤 대응 팔레트 (`data-sui-theme="light"`, `:root`)

| 역할 | `--sui-*` 토큰 | VitePress 토큰 | 값 | 용도 |
|---|---|---|---|---|
| 배경 (Canvas) | `--sui-color-canvas` | `--vp-c-bg` | `#F4F6F8` | 차가운 겨울 콘크리트 문서 바탕 |
| 기본 면 (Surface) | `--sui-color-surface` | `--vp-c-bg-alt`, `--vp-c-bg-elv` | `#FFFFFF` | 읽기 시트·주요 컨테이너 |
| 오목 면 (Sunken) | `--sui-color-surface-sunken` | `--vp-c-bg-soft` | `#E9EEF3` | 콜아웃·코드 블록·목차 면 |
| 주 글자 (Ink) | `--sui-color-ink` | `--vp-c-text-1` | `#141A21` | 심층 슬레이트 카본 본문 (`17.51:1` / `#FFFFFF`) |
| 보조 글자 | `--sui-color-ink-secondary` | `--vp-c-text-2` | `#334150` | 보조 산문·메타 (`10.43:1` / `#FFFFFF`) |
| 약한 글자 | `--sui-color-ink-muted` | `--vp-c-text-3` | `#4A5A6B` | 캡션·보조 주석 (`7.08:1` / `#FFFFFF`) |
| 구분선 (Line) | `--sui-color-line` | `--vp-c-divider` | `#CFD8E2` | 1px 건축적 구분선 |
| 포커스 / 강조 | `--sui-color-focus`, `--sui-color-accent` | `--vp-c-brand-1` | `#2E5B7A` | 딥 스틸블루 (`7.26:1` / `#FFFFFF`, `6.70:1` / `#F4F6F8`) |

### v4 3세력 및 중립 시맨틱 토큰 (다크·라이트 공용)

| 세력 | UI 토큰 | UI 값 | 지도 값 | 기하 구분 보조 |
|---|---|---|---|---|
| 정부 (Government) | `--sui-faction-gov` | `#4F7294` | `#426F99` | 사각형 |
| 자유도시 (Free Cities) | `--sui-faction-free` | `#5F7F55` | `#567B46` | 원형 |
| 아크 / 방주 (Ark) | `--sui-faction-arc` | `#A9504F` | `#B54B4B` | 마름모 |
| 중립 (Neutral) | `--sui-faction-neutral` | `#8C979C` | `#8A969B` | 수평 막대 |

색만으로 소속을 구분하지 않고 항상 세력 이름과 기하 모티프를 병기한다. 오류·경고 상태는 `--sui-color-danger` (`#A9504F` 라이트 / `#D98280` 다크)를 사용한다.

## 3. 구조적 서명 및 깊이 (L-브래킷 & Borders-Only)

- **Borders-Only 깊이**: 무거운 `box-shadow`와 흐린 유리 효과를 전면 배제한다. 계층은 명도 단계(`#0D1116 -> #141A21 -> #1A222C -> #222D3A`)와 `1px` 헤어라인(`#394B5E` / `#CFD8E2`)으로만 나눈다.
- **10px L-브래킷 코너 모티프**: UE `SSmdLBracketPanel`에 대응하는 공용 `.smd-l-bracket` 유틸리티(`tools/shared-web-ui/src/styles.css`)를 사용한다. `1px` 헤어라인 테두리 위 좌상단·우하단에 `10px × 10px`, 두께 `2px`의 `--sui-color-focus` 직각 코너를 배치하며, 히어로·지도 무대·핵심 독(dock) 패널에만 절제해 적용한다. 중첩 카드 전체에 남발하지 않는다.
- **모서리 반경**: `0px` / `2px`만 사용한다(둥근 8px+ 카드·필 버튼 금지).

## 4. 타이포그래피

- **디스플레이 / 제목**: `Baekya` (`백야`, UE `F_SmdUiFont`), 웹 `Pretendard` / `Noto Sans KR`. `>= 32px` 제목은 `-0.025em ~ -0.035em` 광학 자간 조정을 적용한다.
- **본문 / UI**: `Pretendard`, `Noto Sans KR`, `Malgun Gothic`, `Apple SD Gothic Neo`, sans-serif. 웹 산문 `15px–16px`, 행간 `1.6–1.75`, 최대 폭 `65ch–78ch`, `word-break: keep-all`.
- **수치 / 좌표 / 물자 / 식별자**: `JetBrains Mono` + `font-variant-numeric: tabular-nums`.
- **규모**: H1 `2rem / 1.25`, H2 `1.45rem / 1.35`, H3 `1.15rem / 1.45`, 본문 `1rem / 1.75`, 보조 `0.8rem / 1.5`, 키커 `0.75rem / 1.5`.

## 5. 간격, 레이아웃, 포커스 및 모션

- **간격**: `4px` 기준 단위(`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 56 / 80px`).
- **레이아웃**: 데스크톱 220px 고정 사이드바 + 최대 1200px 본문(인덱스 셸 880px). `1024px` 미만 목차 정적 전환, `768px` 미만 접이식 메뉴, `640px` 미만 카드 단일 열. `375px` 모바일 본문 가로 스크롤 금지(표 래퍼 `TableViewport`만 자체 스크롤).
- **포커스 위생**: 상호작용 요소에 `2px solid` `--sui-color-focus`(`#A9D1E3` 다크·내비 / `#2E5B7A` 라이트) `:focus-visible` 링을 적용한다. 포인터 클릭 시 불필요한 SVG/컨테이너 외곽선을 남기지 않는다.
- **모션**: `140ms–180ms` 합성 속성(`transform`, `opacity`, `border-color`, `background-color`, `color`)만 사용하며 `prefers-reduced-motion: reduce`에서는 모든 전환을 제거한다.
- **접근성 기준**: WCAG 2.2 AA 이상(본문 `>= 4.5:1`, 핵심 라이트 강조 `#2E5B7A` `7.26:1`, 다크 강조 `#A9D1E3` `9.87:1`), 페이지당 H1 하나.

## 6. 공유 컴포넌트 매핑

| 역할 | `@seoul-dengoku/shared-web-ui` | VitePress (`site/`) |
|---|---|---|
| 셸·내비 | `SiteShell` (`data-sui-theme`, `data-sui-site`) + `CategoryTree` | `VPNavBar` (`#141A21`) + `VPSidebar` |
| 헤더·구분 | `PageHeader`, `SectionHeading`, `Breadcrumbs` | `VPHomeHero` + `VPDoc` |
| 초점 프레임 | `.smd-l-bracket` | `.VPHomeHero .main`, `.tm-stage`, 호버·초점 `.VPFeature` |
| 탐색·목록 | `DocumentList`, `DocumentListRow`, `QueryControl`, `TableViewport` | `PeopleSearch.vue`, `.vp-doc table` |
| 상태·배지 | `Chip`, `ChipRow`, `StateNotice` | `.ps-status`, `.tm-status` |

## 7. 정본·지도·문서 이력 계약 (요약)

- **저작 정본 (2026-12-05)**: 비공개 PostgreSQL 저작은 은퇴했다. 현재 공개 저작 정본은 `data/sql`이며 공개 사이트는 VitePress(영어 루트 + `/ko/`)다.
- **서울 유일 세계 및 v4 세력**: 서울은 유일한 현재 세계다. 행정동·옛 선거구·자치구(`barony`/`county`/`duchy` 데이터 키)는 지리 단위이며 구 귀속은 정부 14구·자유도시 10구·아크 1구(강남구)다. 작위 명칭(남작령·백작령·공작령·왕국·제국)은 공개 표면에 사용하지 않는다.
- **개인 영지 및 지도 상호작용**: 개인 보유 영지는 `confirmed-person-holdings.v1` 정본 데이터에서 생성하며, 색과 함께 세력명·기하 모티프를 노출한다.
- **독자 인물 profile**: 역량(기본/최종 분리)·숙련(소수 첫째 자리)·특성(행동/스트레스/관계 효과)·신체(미평가≠정상)를 기존 표와 `details` 토큰으로 렌더하며 공개 profile에 비공개 Soul 근거를 노출하지 않는다.

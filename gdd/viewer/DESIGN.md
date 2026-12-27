# 서울 지하철 왕조 GDD 뷰어 디자인 계약

`/gdd/`는 게임 규칙과 설계 문서를 읽는 화면이다. 문서 제목과 출처, 제안 여부를 함께 표시한다. 카탈로그 원문, 분류, 경로는 유지한다.

## 테마와 색

처음 방문하면 밝은 화면으로 연다. 내비게이션의 ‘어두운 화면’ 버튼으로 전환하면 문서 루트와 `SiteShell`의 `data-sui-theme`이 함께 바뀐다. 같은 출처의 위키와 `smd-theme` 설정을 공유한다. 저장소를 사용할 수 없어도 현재 화면에서는 전환할 수 있다.

`src/styles.css`가 고정된 공유 패키지 0.1.2의 기존 색상 선언 뒤에서 같은 이름의 토큰을 재정의한다. 공유 패키지를 갱신할 때는 셸의 밝은 GDD 전용 선택자까지 대조한다.

| 용도 | 공유 토큰 | 밝게 | 어둡게 |
|---|---|---|---|
| 바탕 | `--sui-color-canvas` | `#F4F6F8` | `#0D1116` |
| 본문과 카드 | `--sui-color-surface` | `#FFFFFF` | `#1A222C` |
| 코드와 Archify 도구 모음 | `--sui-color-surface-sunken` | `#E9EEF3` | `#141A21` |
| 강조한 카드 | `--sui-color-surface-raised` | `#F8FAFC` | `#222D3A` |
| 기본 글자 | `--sui-color-ink` | `#141A21` | `#EEF3F8` |
| 설명 | `--sui-color-ink-secondary` | `#334150` | `#D0DDE8` |
| 보조 표기 | `--sui-color-ink-muted` | `#4A5A6B` | `#BCCAD8` |
| 경계 | `--sui-color-line` | `#CFD8E2` | `#394B5E` |
| 강조와 초점 | `--sui-color-accent`, `--sui-color-focus` | `#2E5B7A` | `#A9D1E3` |

두 테마에서 왼쪽 탐색 영역은 `#141A21`, 초점은 `#A9D1E3`으로 유지한다. 정부·자유도시·아크·중립의 색은 각각 `#4F7294`, `#5F7F55`, `#A9504F`, `#8C979C`다. 지도에서는 각각 `#426F99`, `#567B46`, `#B54B4B`, `#8A969B`를 쓴다.

## 읽기와 탐색

- 본문은 Pretendard, Noto Sans KR 순으로 표시한다. 크기는 16px, 행간은 1.6, 읽기 폭은 최대 65ch다. 큰 제목은 Baekya를 먼저 찾는다. 코드·경로·레코드 수는 JetBrains Mono와 고정 폭 숫자를 쓴다. 글꼴은 내려받지 않는다.
- `PageHeader`에만 서로 마주 보는 10px 모서리 표시를 둔다. 패널은 그림자 없이 면의 밝기와 1px 경계선으로 구분한다. 간격은 4px 단위다.
- 내비게이션 폭은 220px, 본문 영역은 최대 1200px다. 1024px 미만에서 목차를 위로 옮기고 768px 미만에서 내비게이션을 접는다. 넓은 표는 `TableViewport` 안에서 가로로 스크롤한다.
- 키보드 초점에는 2px 실선을 표시하고 선택한 항목은 굵기와 `aria-current`로 구분한다. 테두리와 배경 전환은 150ms이며 동작 줄이기 설정을 따른다.
- `StateNotice`로 로딩·빈 결과·오류·미발견을 구분한다. Archify는 기존 격리된 프레임과 전체 화면 링크를 유지한다.

## 경계와 비공개

- 뷰어 라우트는 기존 여섯 그룹(`design`·`rules`·`architecture`·`references`·`decisions`·`art`)을 유지하고 `system-design`·`proposals`를 추가한다. 게시된 제안은 기존 제안 상태를 유지하며 설계 승인으로 간주하지 않는다.
- 콘텐츠 노드 렌더링은 `@seoul-dengoku/document-renderer`가 소유한다. 공유 UI 패키지는 셸·내비·목차·표 뷰포트만 담당한다.
- 내부 영어 ID는 사용자 표면에 노출하지 않는다(GDD 저장소 규칙). 카드·목록의 코드 표기는 `korean-terminology-and-naming.json`의 data-field 표시 규칙을 따른다.

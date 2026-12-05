# 프런트엔드 작업 지침

## OVERVIEW
이 디렉터리는 은퇴한 React 위키 SPA의 진입점·라우팅·공개 데이터 연결 영역이다(2026-12-05, 리나: PostgreSQL 저작과 `/wiki/api/`는 완전히 은퇴). 현재 공개 사이트는 `data/sql` → `site/build.mjs`(VitePress) → GitHub Pages다. 아래 지침은 잔존 React 코드를 다룰 때의 역사 안내이며 현재 저작·배포 수단이 아니다.

## STRUCTURE
```text
src/
├── components/        # 지도·가계도·제보 표면
├── pages/             # 라우트별 화면
├── generated/         # 생성 카탈로그·공개 투영; 기사 본문 로딩은 문서 API
├── generated-private/ # 제보 서비스 전용 selectable-text 카탈로그
├── hooks/             # 제보 문서 조회 hook
└── data/              # 공개 가능한 UI 데이터
```

## WHERE TO LOOK
| 작업 | 위치 | 연결 지점 |
|---|---|---|
| 앱 시작·기본 경로 | `main.tsx`, `App.tsx` | BrowserRouter와 native anchor 가로채기 |
| 링크·옛 주소 | `wikiRouting.ts`, `wikiLinks.ts` | 내부 route와 브라우저 href 분리 |
| 기사 AST·제목 앵커 | `wikiDocument.ts` | 공유 document-renderer의 블록 계약 |
| 분류 연결 | `sharedCategories.ts` | 생성 분류와 링크 연결 |
| 문서 API | `documentApi.ts` | 응답 검증과 요청 취소 controller |
| 제보 선택·전송 | `feedback*.ts` | 바인딩·선택·조회·제출 계약 분리 |
| 초상화·사용 권한 | `portraitTokenApi.ts`, `personRightsPermissions.ts` | 공개 UI가 사용하는 API 및 상태 |

## CONVENTIONS
- Router basename은 `/wiki`다. Router 내부 경로와 native anchor의 `/wiki/...` href를 구분한다.
- 같은 origin의 `/gdd/`, `/play/` 등 hub 경로는 위키 basename을 붙이지 않는다.
- 기사 렌더링은 `@seoul-dengoku/document-renderer`, 공통 UI는 `@seoul-dengoku/shared-web-ui`를 사용한다.
- 기사 본문은 `documentApi.ts`가 문서 API에서 한국어 blocks를 받아 페이지에 제공한다. 생성된 `wikiCatalog` metadata는 문서 선택용이며 본문과 별개다. 영문 카탈로그·`/en` 공개 경로·언어 전환 UI는 제공하지 않는다.
- 생성 변경이나 테스트 스위트 복원은 사용하지 않는다. 현재 공개 사이트 빌드는 루트의 `site/build.mjs`와 `site/check-site.mjs`다.
- 소유자 결정으로 테스트 스위트를 제거했다. 삭제된 `scripts/test-*.mjs` 명령을 복원하지 않고 실제 화면과 기존 데이터 검증 도구를 변경 범위에 맞게 확인한다.

## ANTI-PATTERNS
- 생성 카탈로그와 기사 JSON을 원천처럼 직접 집필하지 않는다. 생성기·저작 원천을 수정한다.
- `generated-private/feedback-selectable-views.*.json`은 서비스 입력이다. 프런트엔드 import나 `public/` 복사로 노출하지 않는다.
- `wiki_private`의 editorial·Soul·역사 모티브·승인 원문과 연결 자격증명은 브라우저에 전달하지 않는다. 외부 SQLite 이관 사본도 프런트엔드 입력이 아니다.
- API의 `loading`, `not-found`, `error`와 데이터가 없는 정상 상태를 하나로 합치지 않는다.
- 취소되거나 이전 route에 속한 응답이 현재 화면을 덮어쓰게 하지 않는다.

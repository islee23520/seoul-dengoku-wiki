# scripts 작업 지침

## OVERVIEW

**정본 바이블 우선(2026-11-10).** `docs/CANON-BIBLE.md`가 다루는 주제(세계 규칙, 세 세력, 연표, 금지 어휘, 인물 예외)에서는 그 문서가 이 파일의 옛 서술보다 우선한다. Pages는 영어(기본)와 한국어 두 언어로 게시한다.

**2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 현재 저작 정본은 `data/sql`이며 공개 사이트 검사는 `site/build.mjs`와 `site/check-site.mjs`다. 은퇴한 `generate-release`·`generate-catalog`·`render-export`·typed PG CLI·시드·마이그레이션 도구는 2026-12-05 정리로 제거됐다.

## WHERE TO LOOK
| 작업 | 위치 | 확인할 경계 |
| --- | --- | --- |
| 인물 상세·승인 입력 | `person-detail-inputs.mjs`, `person-detail-production.mjs` | 승인된 입력과 공개 필드 |
| 공개 편입 계약 | `catalog-admission.mjs`, `public-person-detail-admission.mjs` | draft와 publication 구별 |
| JSON 렌더·검사 | `lore-json-render.mjs`, `lore-json-validate.mjs`, `check-lore-links.mjs` | 원천 schema, anchor, 링크 |
| 지도·역·지형 | `physical_rail.py`, `bake-regional-terrain.py`, `station-catalog-geography.mjs` | 원천 지리와 공개 투영 구별 |
| 초상 선택·공개 경계 | `portrait-public-boundary.mjs`, `portrait-source-documents.mjs` | 승인된 선택과 SQLite 이관 읽기 |
| SQLite 이관·어댑터 공용 모듈 | `cast-sqlite/` | 은퇴한 PG CLI는 제거됨. SQLite 공용 모듈은 하위 지침과 README 우선 |
| 비공개 문서·증거 DB | `document-store/` | 내부 capability와 고정 identity |
| 보조 입력 | `fixtures/`, `data/`, `historical-inputs/` | 검사 fixture·행정 자료·보존 입력 구별 |

## CONVENTIONS
- `.mjs`와 명시적 상대 import를 쓴다. 기존 파일별 세미콜론·들여쓰기 스타일을 따른다.
- 현재 공개 사이트 빌드는 `site/build.mjs`다.
- `public/`, `src/generated/`, `src/generated-private/`는 현재 공개 사이트 입력이 아니다.
- 원천 해시·승인 receipt·현재성·공개 편입은 별도 판단이다. materialize 성공을 승인으로 취급하지 않는다.
- `historical-inputs/`의 보존 자료를 현재 서울 자료의 자동 대체재로 쓰지 않는다.
- 공개 사이트는 영어와 한국어로 게시된다. 서울 유일 세계·무협 제거 기준은 루트 `WORLD_BUILDING_GUIDE.md`를 따른다. 과거 원천 보존과 현재 공개 편입을 구분한다.
- 소유자 결정으로 일반 테스트 스위트와 package-level `npm test`는 제거됐다. 새 테스트 스크립트를 작성하지 않고 기존 데이터 검증 도구와 실제 실행 결과를 사용한다. 별도로 남아 있는 InkOS·어댑터 격리 진입점은 해당 안내를 따르며 일반 빌드·CI로 확대하지 않는다.
- Python GIS 도구는 각 파일의 실행·의존성 선언을 확인한다.

## COMMANDS
저장소 루트에서 변경 영역에 해당하는 명령을 선택한다.
로어 schema 검사는 Python `jsonschema`가 필요하다.
현재 공개 사이트 검사는 `site/build.mjs`와 `site/check-site.mjs`다. 추적 `data/canonical/wiki-cast.sqlite`는 제거됐으며 복원하지 않는다.
```bash
SITE_BASE=/ node site/build.mjs
SITE_BASE=/ node site/check-site.mjs
```

## ANTI-PATTERNS
- pending review를 임의 receipt나 hash 갱신으로 통과시키지 않는다. 승인 인증기의 실패 원인을 확인한다.
- 편집·영혼·증거 원천을 공개 catalog나 브라우저 payload에 섞지 않는다.
- 삭제된 테스트 명령이나 은퇴한 PG/release 스크립트를 CI나 문서에 다시 등록하지 않는다.

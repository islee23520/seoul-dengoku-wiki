# scripts 작업 지침

## OVERVIEW

**정본 바이블 우선(2026-11-10).** `docs/CANON-BIBLE.md`가 다루는 주제(세계 규칙, 세 세력, 연표, 금지 어휘, 인물 예외)에서는 그 문서가 이 파일의 옛 서술보다 우선한다. Pages는 영어(기본)와 한국어 두 언어로 게시한다.

**2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 현재 저작 정본은 `data/sql`이며 공개 사이트 검사는 `site/build.mjs`와 `site/check-site.mjs`다. 이 디렉터리의 `generate-release`·typed CLI·시드 도구는 은퇴한 경로의 잔존 코드이며 현재 저작·배포 수단이 아니다.

## WHERE TO LOOK
| 작업 | 위치 | 확인할 경계 |
| --- | --- | --- |
| 생성·빌드 진입점 | `generate-release.mjs` | 공개 승인, lock, stage, journal, 승격·복구 |
| 공개 카탈로그·인물 상세 | `generate-catalog.mjs`, `person-detail-inputs.mjs`, `person-detail-production.mjs` | 승인된 입력과 공개 필드 |
| 공개 편입 계약 | `catalog-admission.mjs`, `public-person-detail-admission.mjs` | draft와 publication 구별 |
| JSON 렌더·검사 | `lore-json-render.mjs`, `lore-json-validate.mjs`, `check-lore-links.mjs` | 원천 schema, anchor, 링크 |
| 지도·역·지형 | `physical_rail.py`, `bake-regional-terrain.py`, `station-catalog-geography.mjs` | 원천 지리와 공개 투영 구별 |
| 초상 | `generate-portrait-tokens.mjs`, `portrait-public-boundary.mjs` | 파생 token과 승인된 선택 구별 |
| 은퇴한 PG 저작·정규화 인물 DB와 SQLite 이관 archive | `cast-sqlite/` | 은퇴한 경로(2026-12-05). SQLite는 명시적 대사 전용, 하위 지침과 README 우선 |
| 비공개 문서·증거 DB | `document-store/` | 내부 capability와 고정 identity |
| 보조 입력 | `fixtures/`, `data/`, `historical-inputs/` | 검사 fixture·행정 자료·보존 입력 구별 |

## CONVENTIONS
- `.mjs`와 명시적 상대 import를 쓴다. 기존 파일별 세미콜론·들여쓰기 스타일을 따른다.
- 은퇴한 경로의 release는 `npm run generate`, 빌드는 `npm run build`로 시작했다. 현재 공개 사이트는 `site/build.mjs`다.
- 생성 worker는 `generatorStage()`가 제공하는 stage에 기록한다. `WIKI_GENERATION_STAGE`와 token은 release가 공급한다.
- release lock은 협조하는 generate/build 명령만 보호한다. 실행 중 dev server와 직접 실행한 tsc/vite reader는 중지한다.
- `public/`, `src/generated/`, `src/generated-private/`의 변경은 stage·journal 계약을 함께 확인한다.
- 원천 해시·승인 receipt·현재성·공개 편입은 별도 판단이다. materialize 성공을 승인으로 취급하지 않는다.
- `historical-inputs/`의 보존 자료를 현재 서울 자료의 자동 대체재로 쓰지 않는다.
- 공개 사이트는 영어와 한국어로 게시된다. 서울 유일 세계·무협 제거 기준은 루트 `WORLD_BUILDING_GUIDE.md`를 따른다. 과거 원천 보존과 현재 공개 편입을 구분한다.
- 소유자 결정으로 일반 테스트 스위트와 package-level `npm test`는 제거됐다. 새 테스트 스크립트를 작성하지 않고 기존 데이터 검증 도구와 실제 실행 결과를 사용한다. 별도로 남아 있는 InkOS·어댑터 격리 진입점은 해당 안내를 따르며 일반 빌드·CI로 확대하지 않는다.
- Python GIS 도구는 각 파일의 실행·의존성 선언을 확인한다. release lock broker는 `python3`와 `fcntl.flock`을 사용한다.

## COMMANDS
저장소 루트에서 변경 영역에 해당하는 명령을 선택한다.
로어 schema 검사는 Python `jsonschema`가 필요하다. 생성물·dist·비공개 승인 원천을 읽는 검사는 해당 입력이 준비된 checkout에서 실행하며, 누락 오류를 검사 통과로 보고하지 않는다.
아래 명령은 은퇴한 PostgreSQL 저작·생성 경로다(2026-12-05). 현재 공개 사이트 검사는 `site/build.mjs`와 `site/check-site.mjs`다. `cast:verify --db`는 checkout 밖에서 별도로 제공한 SQLite 이관·비교 사본의 명시적 검사이며 현재 정본 검증이나 런타임 입력이 아니다. 추적 `data/canonical/wiki-cast.sqlite`는 제거됐으며 복원하지 않는다.
```bash
npm run generate
npm run build
npm run cast:verify -- --db /absolute/external/wiki-cast.sqlite
```

## ANTI-PATTERNS
- `generate-catalog.mjs` 같은 worker를 직접 실행해 live output을 갱신하거나 stage 인증을 우회하지 않는다.
- pending review를 임의 receipt나 hash 갱신으로 통과시키지 않는다. 승인 인증기의 실패 원인을 확인한다.
- `.generate-release-transaction`의 journal을 충돌 해결 대신 삭제하거나 제3자의 수정본을 덮어쓰지 않는다.
- 편집·영혼·증거 원천을 공개 catalog나 브라우저 payload에 섞지 않는다.
- 삭제된 테스트 명령을 CI나 문서에 다시 등록하지 않는다.

# SQLite 이관 archive 공용 모듈 지침 (은퇴한 경로)

## OVERVIEW
**2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 현재 저작 정본은 `data/sql`이다. 은퇴한 PostgreSQL typed CLI(`document-cli.mjs`, `*-pg.mjs`), `build.mjs`, `query.mjs`, `verify.mjs`는 2026-12-05 정리로 제거됐다. 이 디렉터리에는 InkOS 어댑터·외부 SQLite 읽기용 공용 모듈만 남아 있으며 현재 저작 수단이 아니다. 삭제된 JSON에서 정본을 재구축하지 않는다.

## WHERE TO LOOK
| 작업 | 위치 | 계약 |
| --- | --- | --- |
| 사용법·제한 | `README.md`, `TEXT-CORPUS-GAPS.md` | current·historical·unresolved와 지원 범위 |
| 연결·schema | `db.mjs`, `schema.sql`, `current-*.sql` | 버전, application_id, 외래 키 |
| 과거 입력 봉인 | `sources.mjs`, `source-archive.mjs` | 과거 provenance이며 현재 저작 권위가 아님 |
| 도메인 매핑 | `current-*.mjs`, `*-document.mjs` | typed 열과 원천 포인터 |
| 텍스트 원천 | `text-corpus-manifest.mjs`, `text-corpus.mjs`, `text-data.mjs` | 열거된 corpus, 복원 일치성 |
| 편입·누락 검사 | `coverage-contract.mjs`, `source-closure.mjs` | coverage와 승인 분리 |

## CONVENTIONS
- `node:sqlite`와 `db.mjs`는 이관·회귀·명시적 archive 판독 전용이다.
- 이관 참조 SQLite의 `SCHEMA_VERSION`은 5, `APPLICATION_ID`는 `0x57435351`이다.
- 도메인 mapper의 열 목록, SQL schema, 저장·복원·검증 코드를 함께 대조한다.
- 현재 정본 계약은 `data/sql`과 루트 `AGENTS.md`를 따른다. 과거 source manifest를 현재 파일 입력 목록으로 쓰지 않는다.
- 2026-10-31 소유자 지시로 이관 완료된 추적 `data/canonical/wiki-cast.sqlite`는 제거됐다. 외부 SQLite는 외부 경로를 명시적으로 제공한 이관·대사에만 사용하며 런타임 입력이나 운영 출력 대상이 아니다.
- `withTransaction()` callback은 동기식이고 중첩·Promise 반환을 금지한다.
- 과거 schema DB를 현행 정본으로 승격하거나 새 DB로 재구축하지 않는다.
- `local-corpus`와 renderer anchor의 `published`는 공개 승인 판정이 아니다.
- 공개 한국어 전용·서울 유일 세계·무협 제거는 루트 `WORLD_BUILDING_GUIDE.md`를 따른다. 보존된 영문·옛 외부 지리·무협 자료를 현재 공개 정본으로 재사용하지 않는다.

## COMMANDS
현재 공개 사이트 검사는 저장소 루트에서 `site/build.mjs`와 `site/check-site.mjs`를 실행한다. 이 디렉터리의 은퇴한 PG CLI·`cast:*` 스크립트는 제거됐다.

## ANTI-PATTERNS
- DB 생성·복사·검증 성공을 owner approval, 공개, 배포, 게임 구현 승인으로 표시하지 않는다.
- `source_present`, `issued`, 원천 품질과 publication readiness를 하나의 상태로 합치지 않는다.
- 공식 검사가 `not_checked`이면 issue 0건을 통과로 해석하지 않는다. `--require-clean` 실패를 우회하지 않는다.
- 원천 품질 이슈의 과거 관측 개수를 고정 기대값으로 삼거나 근거 없는 메모를 인용 근거로 승격하지 않는다.
- K ID 숫자로 공개 순번·route를 계산하지 않는다. registry와 실제 원천 필드를 대조한다.
- private editorial·soul 원문을 raw/normalized 공개 text table로 추가하지 않는다.

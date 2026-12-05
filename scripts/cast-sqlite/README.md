# PostgreSQL 저작과 SQLite 이관 도구 안내 (은퇴한 경로)

> **2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 현재 저작 정본은 `data/sql`이며 공개 사이트는 `site/build.mjs`(VitePress) → GitHub Pages다. 은퇴한 PostgreSQL typed CLI(`document-cli`, `*-pg`), `build`/`query`/`verify` CLI, 문서 API, `scripts/postgres-migration/` 코드는 2026-12-05 정리로 저장소에서 제거됐다. 아래 본문은 당시 도구의 배경 기록이며 현재 저작·배포 절차가 아니다.

## 저작 권위 전환과 작업 상태

이 문서가 기록한 당시에는 PostgreSQL `wiki`가 운영 저작 정본이었고, typed CLI와 공개 문서 API는 PG 전용이며 SQLite 폴백이 없었다. 과거 운영 승격 SHA·run과 `deployed` 관측은 [운영 기록](../../deploy/README.md#운영-전환-관측-2026-10-30)을 참조하며 현재 배포 상태로 자동 재사용하지 않는다. 2026-10-31 소유자 지시로 이관 완료된 추적 `data/canonical/wiki-cast.sqlite`는 제거됐다. 외부 SQLite는 외부 경로를 명시적으로 제공한 이관·대사에만 사용하며 런타임 입력이나 저작 정본이 아니다. 다른 archive·이전 배포 롤백과 은퇴한 PG의 원천 바이트·해시·provenance·봉인 revision은 역사 증거로 보존한다. 앞선 격리 환경의 SQLite·PG reader 및 전체 worker 출력 1,433개 동등성, 일반 PG 빌드·계약·산출물·게이트 통과는 과거의 이관 검증 기록이다.

- 물리적인 lore JSON 원천 파일은 모두 제거됐다. 문서·출처 기록에 남아 있는 `lore/.../*.json` 이름은 DB 안의 논리적 문서 식별자 또는 provenance이며, 디스크에서 다시 읽어야 할 입력 파일이 아니다.
- 현재 envelope head는 예시를 포함해 99개다. 예시는 실제 게시 문서와 구별한다.
- 원래 인물 ID 1,022개는 보존돼 있다. 현재 인물 511명은 disposition을 통해 구분한다. 보존 ID 수, 현재 인물 수, 프로필 수, 문서 수는 서로 다른 분모다.
- 비공개 editorial·Soul 데이터는 공개 데이터와 별도 권한 경계를 유지한다. 이관용 비공개 SQLite 파일은 Git이나 공개 배포물에 넣지 않는다.
- 생성된 공개 JSON은 출력물이다. 직접 고쳐 저작 원천으로 사용하지 않는다.
- 이관 검증, 생성 완료, 원격 배포와 소유자 승인은 각각 별도 상태다.
- 공개 문서·카탈로그는 한국어 전용이며 영어 동시 저작을 요구하지 않는다. 보존된 영문·옛 지리·무협 원천은 현재 공개 설정이 아니다. 서울 유일 세계·무협 제거의 편집 기준은 [세계관 지침](../../WORLD_BUILDING_GUIDE.md)을 따른다.

DB의 존재, export 성공, 검증 통과, 렌더링 완료, 공개 배포, 게임 구현, 소유자 승인은 서로 다른 상태다. 현재 저장 상태를 확인하는 검증을 새로운 게시 승인으로 해석하지 않는다.

## 준비

SQLite 이관·대사 도구에는 Node.js 24.15.0 이상을 사용한다. SQLite 접근은 Node 내장 기능을 이용한다. 일반 SQLite 도구로 닫힌 DB를 읽을 때에는 Node가 필요하지 않다. 이 하위 도구 요구를 전체 프런트엔드·InkOS의 최소 Node 버전과 혼동하지 않는다.

SQLite 이관·대사 작업에는 해당 캡처의 실제 SQLite 파일과 정확한 식별·해시가 필요하다. 파일이 없거나 열리지 않으면 중단한다. 삭제된 JSON이나 다른 파일로 대체 정본을 만들지 않는다. PG 저작·문서 API는 이 SQLite 파일을 요구하지 않는다.

작업은 전용 브랜치와 PR로 제안하며 main 병합은 소유자만 한다. 공개 DB 변경과 비공개 저장소 변경은 보관·검토·배포 경계를 분리한다.

## 은퇴·제거된 CLI 역할 (과거 기록)

은퇴한 PG/SQLite CLI 도구(`document-cli`, `cast:*` 스크립트)는 2026-12-05 제거됐다. 당시 역할 구분은 다음과 같았다.

| 기능 | 당시 역할 | 하지 않던 일 |
| --- | --- | --- |
| document-cli (제거됨) | 문서 list/read/edit, stdin을 통한 typed 편집 명령, 불변 revision 이력과 draft invalidation | 모든 도메인에 대한 범용 쓰기 API를 제공한다고 보장하지 않음 |
| cast query (제거됨) | 이관 SQLite를 읽어 인물·관계·출처·품질 정보를 조회 | PG 운영 조회나 새 승인 사실을 대체하지 않음 |
| cast build (제거됨) | 이관 SQLite에서 새 외부 경로로 export | PG 정본 생성·덮어쓰기 |
| cast verify (제거됨) | 이관 SQLite의 storage·head·privacy 계약을 읽기 전용 검증 | PG 대사, 새 게시 승인, 의미 검토 |
| 정식 생성 (제거됨) | 메타데이터와 스냅샷·비공개 출처 검증을 거치는 일반 PG release | 출력 JSON을 저작 원천으로 승격하거나 배포를 증명하지 않음 |

은퇴한 document-cli의 지원 범위는 문서 편집이었다. 인물 수치·권리·직책·가계·Soul 등 임의의 도메인을 같은 명령으로 수정할 수 있다고 약속하지 않는다. 필요한 변경을 기존 typed 명령으로 표현할 수 없다면 지원 범위를 확인하고 별도 구현·검토 대상으로 기록한다. 임의 SQL 쓰기로 지원되지 않는 편집 계약을 우회하지 않는다.

비공개 Soul 배정용 `scripts/document-store/soul-assignment-cli.mjs`는 별도 SQLite 저장소 도구이며, 은퇴한 PG 경로의 범용 편집 수단도 아니다. 이관·진단 입력을 명시적으로 제공한 경우에만 저장 방식과 권한을 확인한다. `init-edits --db <path> --actor <actor> --reason <reason>`는 mode `600`인 기존 DB에 개정 저장소를 명시적으로 추가한다. `read`와 `revision`은 해당 저장소의 head를 읽으며, `replace`는 `--person-id`, `--expected-revision`, `--actor`, `--reason`과 stdin의 완전한 typed assignment를 받는다. 편집은 `draft`이고 `approvalRef`를 허용하지 않는다. 원본 승인 revision `0`, 안정 ID와 과거 개정은 보존한다. 별도 검토 전까지 이 도구의 게시 인증은 명시적인 `view: 'approved'`로 원래 승인 스냅샷만 읽는다. 이 CLI가 있다는 이유로 PG Soul 편집·발급 경로가 구현됐다고 간주하지 않는다.

## 문서 편집과 revision 이력 (과거 기록)

은퇴한 경로의 document CLI는 PostgreSQL 전용이었고 2026-12-05 제거됐다. 기존 `document-edit.mjs`와 `character-document-editor.mjs`는 SQLite 이관 도구 공용 모듈만 남겼다.

전용 저작 계정과 역할 SQL도 같은 정리에서 제거됐다. 당시 기록으로 `wiki_author` 역할·revision CAS·semantic hash 검증을 통해 불변 revision snapshot을 기록했다.

논리적 `.json` 이름은 문서 식별 및 과거 출처 연결에 계속 사용할 수 있다. 그 이름이 남아 있다는 이유로 해당 물리 파일을 다시 만들 필요는 없다. revision 이력과 출처 provenance는 서로 다른 정보다. 과거 JSON의 경로·pointer·해시는 당시 입력의 계보이며, 현재 문서 head를 대신하지 않는다.

## 이관 SQLite 외부 export (제거됨)

외부 SQLite export·조회·검증 CLI(`cast:*`)는 2026-12-05 제거됐다. 아래 서술은 당시 해석 경계 기록이다.

임시 DB·검증 영수·로그는 Git, `public/`, `dist/`, 생성 카탈로그에 넣지 않는다. 비공개 저장소를 export 입력의 공개 문서 집합에 섞지 않는다.

## 검증 결과를 읽는 법

과거 이관 SQLite와 PG 대사 결과를 읽을 때에도 아래 해석 경계를 유지했다.

| 판단 | 의미 | 별도로 남는 판단 |
| --- | --- | --- |
| 저장 무결성 | 현재 구현이 검사하는 SQLite 구조·참조·저장 계약의 일관성 | 설정의 사실성·서사 적합성 |
| head 일관성 | 현재 문서 head와 revision 저장 관계의 일관성 | 해당 본문에 대한 소유자 승인 |
| privacy | 공개 저장 범위와 비공개 제외 계약 검사 | 모든 외부 배포물에 대한 별도 검토 |
| 현재 disposition | 보존 ID와 현재 분류의 구별 | 개별 위치·권리·사건·수치의 승인 |
| 생성 결과 | 실제 완료된 생성 실행의 결과 | 원격 게시·게임 구현·최종 검토 |

검사하지 않은 의미·번역·역사 근거·게시 준비도는 미검사 또는 미검토로 남긴다. schema 통과나 issue 0건을 의미 검토 완료로 바꾸지 않는다. 현재 99개 head와 원래 ID 1,022개·현재 511명은 저장 상태 설명이지 게시 승인 수가 아니다.

이전 JSON 원천 방식의 `source_git_commit`, Git blob 대조, JSON freshness, offline/full 구분에 관한 과거 receipt는 당시 검증의 기록이다. 삭제된 JSON과 다시 대조하거나 JSON에서 정본을 재빌드하는 운영 지침으로 사용하지 않는다.

과거 공식 historical GURPS 검사에서 기록한 `not_checked`·`unsupported-current-schema`·`unverified`도 당시 검사 범위를 나타낸다. 현재 검사기가 실제 실행됐다는 증거 없이 `checked`나 성공으로 바꾸지 않는다. importer 검사와 공식 검사 결과를 합산해 독립 결함 수로 제시하지 않는다.

## ID·현재 분모·공개 주소

K ID는 안정 결합 키다. 공개 순번과 route는 별도 값이며 K ID 숫자에서 계산하지 않는다. 원래 ID 1,022개를 보존하면서 disposition으로 현재 511명을 구분한다. 현재 집합 밖에 있다는 사실은 ID 삭제나 과거 기록 삭제를 뜻하지 않는다.

전체 보존 인물의 조회와 현재 집합의 조회를 혼동하지 않는다. 현재 인원 수를 셀 때에는 현재 disposition 계약을 적용한다. 프로필·관계·직책·작위·수여 행 수를 사람 수에 더하지 않는다. 서울 재배치 검토에서 외부 위치를 가진 인물을 임의로 제외하거나 역사-only로 바꾸어 검토 분모를 줄여서는 안 된다. 현재 disposition과 그 변경 근거는 별도로 읽어야 한다.

다음 조회는 닫힌 SQLite 이관 사본에서 직접 행을 읽는 예시다(PG 백업 방법이 아님).

```powershell
sqlite3 -readonly -json "$castCopy" "SELECT person_id,name,public_route FROM person WHERE person_id='K1022';"
sqlite3 -readonly -json "$castCopy" "SELECT state_id,population,observed_population,female_count,observed_female_count,alignment_status FROM identity_gender_policy ORDER BY state_id;"
sqlite3 -readonly -json "$castCopy" "SELECT research_source_id,source_url,accessed_on,live_check FROM identity_clan_research_source ORDER BY ordinal;"
```

첫 SQL은 보존된 ID 행을 조회하는 예이며 현재 511명에 포함되는지 판정하는 쿼리가 아니다. 현재 인원 집계에는 disposition을 적용한다. 정책의 `population`은 선언값, `observed_population`은 해당 저장 계약의 관측값이다. `differs-current`는 차이이지 인물 누락·승인 판정이 아니다. SQL 조회 결과도 최신 의미 검토를 대신하지 않는다.

## 비공개 editorial·Soul 경계

관계 검증기 `node lore/relations/validate.mjs`는 로컬 JSON·관계 일관성만 확인하며 비공개 event-ID ledger가 필요한 경계와 실제 입력 조건을 구분해야 한다. 누락·권한 실패를 통과로 보고하지 않는다.
공개 엔진에는 허용된 역량·숙련·특성·신체·질병·근거 서사만 투영한다. Soul, 역사 모티브, 비공개 basis/evidence, private profile 상태와 승인 원문을 함께 싣지 않는다. 공개에 허용된 hash·projection metadata와 비공개 원문은 구별한다.

과거 excluded 경로 17개나 engine batch 9개 같은 수치는 당시 제외 계약의 기록이다. 현재 비공개 저장소 전체의 개수·완전성·권한 검사를 대신하지 않는다. 과거 검토 baseline이나 `batches=[]`, `approvals=[]`였던 장부도 새 서울 수여 승인으로 사용할 수 없다.


## 품질 문제와 역사 기록

과거에 관측된 GURPS의 `uncited-note`, 성별 정책의 선언 인구 1,016명과 보존 registry 1,022명의 차이, 미연결 색인, 미해결 pointer는 숨기거나 임의 보정하지 않는다. 다만 옛 건수를 현재 검사 결과로 재사용하지 않는다. 현재 511명이라는 disposition 분모를 과거 정책 선언이나 registry 분모에 대입해서도 안 된다.

비한국계 혈통의 한국식 clan FK가 NULL인 것은 원본 참조를 버렸다는 뜻이 아니다. `person_lineage_source_clan`과 naming convention provenance를 함께 읽는다. 과거 62명·59개 원본 참조·303개 한국식 clan이라는 스냅숏 수는 현재 고정 검증값이 아니다.

새 오류를 조사할 때에는 현재 `data/sql` 정본·보존 provenance·승인 기록을 구분해 대조한다. 미확인을 0·성공·금지로 대체하지 않고, 수정 가능한 문제는 조사해 고치며 사용자 판단이 필요한 사항은 근거 있는 대안을 제시한다.

## 닫힌 사본의 읽기 전용 SQL

이관 export가 완료돼 닫힌 파일을 받은 뒤 사본을 읽는다. 실행 중인 DB 파일을 무조건 복사해 일관된 백업이라고 가정하지 않는다.

```powershell
$castCopy = Join-Path $castOut 'wiki-cast-copy.sqlite'
Copy-Item -LiteralPath $castDb -Destination $castCopy

sqlite3 -readonly -json "$castCopy" "SELECT person_id,name,public_route FROM person WHERE person_id='K1022';"
sqlite3 -readonly -json "$castCopy" "SELECT state_id,population,observed_population,female_count,observed_female_count,alignment_status FROM identity_gender_policy ORDER BY state_id;"
sqlite3 -readonly -json "$castCopy" "SELECT research_source_id,source_url,accessed_on,live_check FROM identity_clan_research_source ORDER BY ordinal;"
```

첫 SQL은 보존된 ID 행을 조회하는 예이며 현재 511명에 포함되는지 판정하는 쿼리가 아니다. 현재 인원 집계에는 disposition을 적용한다. 정책의 `population`은 선언값, `observed_population`은 해당 저장 계약의 관측값이다. `differs-current`는 차이이지 인물 누락·승인 판정이 아니다. SQL 조회 결과도 최신 의미 검토를 대신하지 않는다.

## 검증·생성 보고

자동 검증 명령은 현재 구현과 입력을 확인해 실행한다. 이관 SQLite 검사와 PG 대사, 실제 PG stage 검증을 구분하고 실행한 명령·종료 코드·식별 정보·검사 범위를 기록한다. 과거 결과를 현재 성공 증거로 재사용하지 않는다.

문서에는 새 테스트 수, 전체 통과, source freshness, 원격 반영 또는 소유자 승인을 만들어 적지 않는다. 최종 보고는 저장 검증, 의미 검토, 생성 완료, 게시 확인, 게임 구현, 승인 상태를 각각 분리한다.

일반 테스트 스위트와 package-level `npm test`는 제거됐다. 별도로 남아 있는 격리 InkOS·어댑터 진입점은 해당 안내를 확인하며 일반 CI·빌드에 편입하거나 삭제된 suite를 복원하지 않는다. 문서 정비 자체는 검사 실행 증거가 아니다.

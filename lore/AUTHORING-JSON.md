# 문서 작성 계약

**2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 현재 공개 편집 정본은 `data/sql`이다. 공개 사이트는 `site/build.mjs`(VitePress) → GitHub Pages다. 아래 본문의 typed CLI·문서 API·PG head 절차는 은퇴한 경로의 기록이며 현재 저작 수단이 아니다. 이관 완료된 추적 `data/canonical/wiki-cast.sqlite`는 제거됐다. 외부 SQLite는 외부 경로를 명시적으로 제공한 이관·대사에만 사용하며 런타임 입력이나 편집 정본이 아니다. 다른 archive·이전 배포 롤백과 은퇴한 PG의 원천 바이트·해시·provenance·봉인 revision은 역사 증거로 보존한다. PG 의존 코드 삭제는 별도 정리 범위다.

- 물리적인 lore JSON 원천 파일은 모두 제거됐다. 문서·출처 기록에 남아 있는 `lore/.../*.json` 이름은 DB 안의 논리적 문서 식별자 또는 provenance이며, 디스크에서 다시 읽어야 할 입력 파일이 아니다.
- 2026-10-31 문서 정비 이전 안내의 envelope head 99개(예시 포함), 보존 인물 ID 1,022개·현재 인물 511명은 당시 관측 분모다. 현재 값은 `data/sql`과 공개 사이트에서 확인하며 예시·보존 ID·현재 인물·프로필·문서 수를 서로 대체하지 않는다.
- 비공개 editorial·Soul 데이터는 은퇴한 경로에서 `wiki_private`의 별도 권한 경계로 관리했다. 이전 `.omo/private/seoul-migration/sqlite-authority-20261021`의 SQLite는 이관 archive이며 운영 정본이 아니다. 비공개 archive·비밀 파일은 mode `600`으로 관리하며 Git이나 공개 배포물에 넣지 않는다.
- 생성된 공개 JSON은 은퇴한 PG 경로의 출력물이며 저작 원천이 아니다. 직접 고치지 않는다.
- 생성·승인·원격 게시는 별도 상태다. 배포 기록의 관측을 새 revision의 소유자 승인이나 게임 구현 완료로 확대하지 않는다.

DB의 존재, export 성공, 검증 통과, 렌더링 완료, 공개 배포, 게임 구현, 소유자 승인은 서로 다른 상태다. 현재 저장 상태를 확인하는 검증을 새로운 게시 승인으로 해석하지 않는다.

## 문서 envelope와 본문

- `version`은 작성 형식 버전 1, `domain`은 폴더명(루트만 `root`), `id`는 영구 식별자, `slug`는 문서 주소 줄기다. 기존 ID나 슬러그를 전환 과정에서 다시 할당하지 않는다. `DOC:<slug>`는 기존 고정 ID가 없는 *새 문서*를 위한 형식이다. 기존 문서의 주소·앵커는 원본과 대조한 뒤 따로 보존한다.
- 루트 논리 문서 `WNA-001`은 일반 `data.registry` 대신 `data.atlas`와 `schema: "world-narrative-atlas.v2"`를 사용한다. 논리 원본 ID는 `lore/World-Narrative-Atlas.json`이다. `authoring.atlas.schema.json`과 `scripts/world-atlas-schema.mjs`는 기존 구조·투영 계약의 구현 근거다. 2026-10-18 manifest의 33개 쓰기(루트·세력·도감 색인 7개와 G01–G26 도감 26개), 당시 standalone materializer 검사 통과는 역사 관측이며 현재 PG 쓰기·검증 완료가 아니다. standalone `scripts/materialize-world-atlas.mjs`는 SQLite/파일 기반으로 PG writer가 아니며 PG 정식 생성 경로의 읽기 전용 투영 검사와 구분한다.
- `status`는 `draft`·`approved`·`excluded` 중 하나다. 예시는 항상 `draft`이며 게시 승인 증거가 아니다. `provenance.original_anchor`는 원본 위치를 가리키며 `original_hash`는 실제 원본을 확인하기 전에는 `null`로 둔다. `history`는 확인된 전환 기록만 적는다. 예시의 원본 앵커는 예약값으로서 실제 원본을 뜻하지 않는다.
- 공개 저작·게시는 한국어만 사용한다. 영어 동시저작·영어 공개본은 폐기됐다. 공개 사이트는 영어와 한국어로 게시되며, 현재 본문 편집은 `data/sql`을 고친다. 아래 `locales.ko`·typed CLI·렌더러 계약은 은퇴한 경로의 기록이다. 기존 `locales.en`, `tense.en`, `text.en` 등 다국어 필드와 EN/KO 블록 짝은 이전 형식·이관 호환 구조이지 영어 번역을 새로 작성하라는 지시가 아니다. 기존 바이트·앵커·해시는 보존한다. 아래 다국어 필드 설명과 `E_LOCALE` 등은 레거시 스키마 진단 범위이며 현재 공개 언어 요구와 구분한다.
- 본문 글줄(`text.en/ko`, 목록 항목, 표 칸)은 문자열이거나 조각(run) 배열이다. 조각은 `text`와 선택적인 `link{domain, slug, anchor?}`(로어 문서 참조) 또는 `href`(`https://` 외부 주소)를 가진다. 둘을 함께 쓰지 않는다. 레거시 문서 참조 진단은 `domain`과 `slug`를 논리 경로로 조합하며 `slug: "groups/Hostile-Group-G10"`, `"rules/Warfare-and-Sieges"`처럼 하위 폴더 한 단계까지 해석한다. 이 형식은 공개 URL 경로의 보장이 아니다. 은퇴한 위키 문서 API는 단일 토큰 slug만 허용했다. 실제 공개 주소는 현재 VitePress 사이트에서 확인한다. 점(`.`)은 참조 slug에 쓸 수 없다. 원문의 굵은 글씨는 조각의 `strong: true`로 옮긴다. 마크다운 링크 `[..](..)`를 글줄 안에 두지 않으며, 원문의 링크는 조각으로 옮긴다. 비공개 인물 문서와 존재하지 않는 문서를 가리키는 링크는 검증기가 거부한다.
- `heading`은 원문 제목 수준을 `depth`(1–6)로 적는다. `#`이 1, `##`가 2다. 다른 노드에는 `depth`를 두지 않는다.
- 모든 본문 노드는 구조 식별자인 `anchor` 외에 선택적인 `publicAnchors`를 둘 수 있다. 공개 주소에서 보존해야 할 과거 절 ID를 중복 없이 적는 별칭이며, 구조 식별자를 대신하지 않는다. 링크 앵커 검증은 `anchor`와 `publicAnchors`를 모두 확인한다.
- 번호 목록은 `list`에 `ordered: true`를 두고, 1이 아닌 번호로 시작하면 `start`에 시작 번호를 적는다.
- 원문의 인용 블록(`>`)은 `quote` 노드로 옮긴다. 모양은 `paragraph`와 같아 `text.en/ko` 하나를 갖는다. 인용 블록 하나에는 문단 하나만 담으며, 여러 문단이면 인용 블록을 나눈다.
- 본문 중간의 가로줄(`---`)은 `rule` 노드로 옮긴다. `anchor`만 갖는다. 문서 맨 앞 `---` 블록은 머리말(frontmatter)이며 가로줄이 아니다.
- 표 본문 칸이 원문에서 비어 있으면 그 언어 값을 빈 문자열 `""`로 둔다. 공백만 있는 값과 빈 열 제목은 허용하지 않는다.
- 원문의 코드 울타리(수식, `mermaid` 도표 등)는 `code` 노드로 옮긴다. `language`에 울타리 언어(없으면 `text`)를, 언어 뒤의 나머지 정보 문자열(예: `economy-formula-cases`)은 `info`에 적고 `text.en/ko`에 각 언어 원문을 줄바꿈까지 그대로 담는다. 문단으로 풀어 쓰지 않는다.
- `source.kind`는 `source-fact`·`observed`·`computed`·`inference`·`original-fiction`을 구별한다. 창작이 아닌 항목은 `source.refs`에 출처를 한 건 이상 기록하고, 실제 원문 바이트가 확인된 경우에만 `source.hash`에 SHA-256을 기록한다. 예시의 빈 출처는 **출처가 확인된 사실이라는 뜻이 아니다**. 지역 지형 실측, 역 수치, 인물 원장 값 등을 예시에서 만들지 않는다.
- 영역별 `data`의 필수 키는 고정 엔터티 문서(`K001`, `S01`, `G01` 등)에만 요구한다. `DOC:` 산문 문서는 원문에 해당 값이 없으면 `data`를 `{}`로 둔다. 파일 경로나 요약 문장으로 채워 넣지 않는다. 표본의 `__EXAMPLE__:` 식별자는 본문 게시용 ID가 아니며 실제 정본 ID와 겹치지 않도록 예약했다. 예시의 임의 텍스트를 그대로 정본에 넣지 않는다. 다른 문서·관계·엔터티를 참조할 때에는 현행 원장과 배제 목록(M007, B017, B020)을 별도로 확인한다.
- 아틀라스의 `monster_batches`는 예약을 기록하므로 `M007`과 그 열 개 ID를 보존할 수 있다. 반면 `monster_contents.M007`, 그 열 개 ID의 작성 본문, B017/B020 작성 본문·경로, 퇴역 배치/스토리 투영 경로는 `E_EXCLUDED_ID`다. 관계의 `from`/`to`는 이름이 아니라 안정 ID를 사용하며, 과거 표시명이 필요하면 `from_label`/`to_label`에 다국어로 보존한다. `groups/Hostile-Group-G10` 같은 하위 폴더 slug는 레거시 문서 참조 진단에서 논리 대상 문서로 해석하며 현재 공개 URL로 직접 사용하지 않는다.
- 한 문서의 안정 블록 ID와 공개 앵커를 보존한다. 과거 EN/KO 짝이나 마크다운 `source_hash` 양방향 짝을 신규 동시저작 지시로 복원하지 않는다. 새 revision은 게시 승인을 자동으로 받지 않는다.

레거시 `node scripts/lore-json-validate.mjs`의 Python `jsonschema` Draft 2020-12 대조와 로케일·블록 ID·시제·링크·명명 검사는 외부 SQLite 이관 진단이며 현재 `data/sql` 정본 검증이 아니다.

## 편집과 검토

현재 공개 정본 편집은 `data/sql`을 전용 브랜치에서 고치고 `site/build.mjs`·`site/check-site.mjs`로 검사한 뒤 PR로 제안한다. 아래 1–6항과 시드 동기화 절차는 은퇴한 PostgreSQL typed CLI·호스트 마이그레이션 경로의 기록이다(2026-12-05).

1. document-cli의 list/read로 대상의 논리 ID, 당시 head, 문서 상태와 내용을 확인한다.
2. 공개 문서인지 비공개 운영 자료인지 구분하고, 적용 지시와 승인 범위를 확인한다.
3. 기존 CLI가 지원하는 typed 편집 명령을 stdin으로 전달한다. 정확한 명령 형식은 당시 CLI의 도움말과 구현 계약을 따른다. JSON 파일을 새로 만들거나 생성 JSON을 수정하는 방식으로 대체하지 않는다.
   지원 typed 명령은 범위가 제한돼 있다. 새 영구 ID 발급·범용 Atlas 편집·의존 관계 테이블 갱신을 범용 CLI가 모두 지원한다고 가정하지 않는다. 전용 도메인 편집 구현·소유자 절차가 없는 변경은 물리 JSON·SQLite 쓰기로 우회하지 않는다.
4. edit 후 새 head와 revision 이력, 변경 본문을 다시 읽는다. 이전 revision은 덮어쓰거나 삭제하지 않는다.
5. 편집으로 인한 draft invalidation을 확인한다. 이전 본문에 대한 검토·승인을 변경된 본문에 자동 승계하지 않는다.
6. 정본을 읽기 전용으로 검증하고, 별도로 정식 생성 결과와 필요한 본문·게시 검토를 확인한다.

### 비revision 표의 repo migration 편집 (2026-11-07, 소유자 G1)

문서·개정은 위 typed 절차가 유일한 경로다. 단 `docs/repo-pg-orm.md` 범위의 12종
비revision 상수·상태 표는 repo에서 편집한다: `db/seeds/<도메인>/<표>.jsonl` 수정 →
`npm run seed:sync`(diff → drizzle 데이터 migration 생성) → PR(변경 JSONL·재계산
manifest·SQL 묶음) → main merge → 호스트 wiki-migrate 적용 → refresh 투영 PR.
INSERT·non-PK UPDATE만 허용되고(두 불변 가드 표는 INSERT-only) DELETE·PK 변경은
거부된다. 개정 이력·승인 승계 개념이 없는 상수 표에 한정하며, 범위 밖 표를 이 경로로
편집하지 않는다.

논리적 `.json` 이름은 이 과정에서 문서 식별 및 과거 출처 연결에 계속 사용할 수 있다. 그 이름이 남아 있다는 이유로 해당 물리 파일을 다시 만들 필요는 없다. revision 이력과 출처 provenance는 서로 다른 정보다. 과거 JSON의 경로·pointer·해시는 당시 입력의 계보이며, 현재 문서 head를 대신하지 않는다.


`WIKI_DOCUMENT_DB=/절대/외부/이관.sqlite node scripts/lore-json-validate.mjs --strict`는 명시한 외부 SQLite의 current/example 문서를 읽어 영역 스키마와 로케일·블록·링크를 대조하는 이관 진단이다. `--db` 옵션이 아니라 환경변수를 사용한다. `.json` 이름을 인자로 주어도 이 경로는 SQLite 문서를 읽으며 현재 `data/sql` 정본을 검증하지 않는다. 이관 진단 통과를 현재 정본 검증이나 번역 의미·게시 승인으로 해석하지 않는다.

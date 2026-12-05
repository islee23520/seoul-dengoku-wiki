# Contributing

Read [docs/WORK-POLICY.md](docs/WORK-POLICY.md), [docs/CANON-BIBLE.md](docs/CANON-BIBLE.md), and [WORLD_BUILDING_GUIDE.md](WORLD_BUILDING_GUIDE.md) before editing, then the applicable area instructions.

**2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 저작 정본은 `data/sql`이다. 공개 사이트는 `site/build.mjs`(VitePress)로 빌드되어 GitHub Pages로 배포된다. 은퇴한 `document-cli.mjs`·`generate-release`·React SPA·문서 API는 현재 저작·배포 수단이 아니다. 외부 SQLite는 경로를 명시한 이관·대사에만 쓰며 런타임 입력이나 편집 정본이 아니다.

Use a dedicated branch and a pull request. Merge only when the approved scope includes merge, and only as a rebase merge; do not force-push or squash-merge to `main`. Source approval, publication, and deployment remain distinct gates.

## Testing rules

The current publication check is `site/build.mjs` followed by `site/check-site.mjs`. The former `test:*` npm scripts/workflows were removed by owner decision (2026-10-26). `cast:verify`, `lore-json-validate.mjs`, and PostgreSQL generation commands are retained migration/legacy tools, not the current site gate. Do not add new test scripts. Keep one-off verification out of the committed tree. Do not bypass missing secrets or provenance checks.

Retained adapter regression files are not self-contained in a default checkout: their fixture/schema reader opens the removed, hardcoded `data/canonical/wiki-cast.sqlite` through `authoring-schema-documents.mjs`. That reader does not honor `WIKI_DOCUMENT_DB`. Do not restore the deleted database or treat those failures as validation of current production behavior.

## Historical person sheets

The following describes the retired PostgreSQL generation path (retired 2026-12-05). It is kept as a record of how sealed history was handled; it is not a current authoring procedure.

`npm run generate` and `npm run build` used to read PostgreSQL typed preservation-sheet tables and verify stored revision, provenance, record and numeric seals. They do not load `vendor/issued-history/` files as runtime authoring inputs. That directory retains immutable historical ledger/citation bytes, not an alternative current canon.

The archived revisions are `ce173686bcba220cd2a7dedfb5c78b941bf3c151` and `5f34d92d54ca56b1f6c8f117cc6cbe8eda0067e4`. `WIKI_DOCUMENT_DB=/absolute/external/diagnostic.sqlite node scripts/import-issued-history.mjs` is an explicit, approval-scoped maintenance import from Git objects. It is not a normal build. Do not edit the sealed corpus or historical affiliation/numeric bytes to match current heads.

`node scripts/check-preserved-generation.mjs` is a retained, state-changing integration helper from that path. Do not run it as a read-only documentation check or use its count as current canon.

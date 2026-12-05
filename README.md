# Seoul Metro Dynasties — Official Wiki

This repository holds the world canon of **Seoul Metro Dynasties** (SMD, 서울 메트로 다이노시티), a character-centered grand-strategy game set in the subway network of post-collapse Seoul.

The public site is a static VitePress site built from [`data/sql`](data/sql/) by [`site/build.mjs`](site/build.mjs) and deployed to GitHub Pages. The current public address is <https://sss.linalab.io/> (`/wiki/`, `/gdd/`). Pages are English and Korean. Do not edit generated output by hand.

**2026-12-05, 리나:** 비공개 호스트의 PostgreSQL 저작은 완전히 은퇴했다. 저작 정본은 `data/sql`이다. 옛 React 앱, `/wiki/api/`, PostgreSQL typed CLI와 `generate-release` 경로는 은퇴했으며 현재 저작·배포 수단이 아니다.

Historical notes: on 2026-10-31 the migrated `data/canonical/wiki-cast.sqlite` was removed. The 2026-10-30 PostgreSQL promotion (`24f3c676f7df0b9903e02f4278ac65bf8fac688f`, run `20261030T150126Z-11560`) is a past operational record, not the current authoring path ([운영 관측](deploy/README.md#운영-전환-관측-2026-10-30)). Do not rewrite sealed historical evidence to match current heads.

Current writing follows [docs/WORK-POLICY.md](docs/WORK-POLICY.md), [docs/CANON-BIBLE.md](docs/CANON-BIBLE.md), and [WORLD_BUILDING_GUIDE.md](WORLD_BUILDING_GUIDE.md).

## Repository layout

| Path | Contents |
|---|---|
| `lore/` | Domain guidance and logical document namespaces; historical `.json` paths identify database documents/provenance, not source files to recreate. |
| `lore/authoring*.schema.json` (logical DB schema identifiers), `lore/AUTHORING-JSON.md` (guide) | Typed document/envelope contracts and editorial procedures. Schema identifiers do not imply physical JSON source files to restore. |
| `lore/editorial/` | Editorial guidance; private source data is not published. |
| `data/sql/` | Public-site canon (wiki documents, factions, people, map, GDD). Edit in a pull request. |
| `site/` | VitePress build and checks (`site/build.mjs`, `site/check-site.mjs`). |
| `scripts/` | Retired PostgreSQL/SQLite authoring and migration tooling, plus the one-time Pages exporter. Not the current public-site pipeline. |
| `src/` | Retired React wiki application. Not the public site. |
| `docs/editorial/` | Dated editorial records (audits, studies). They are historical records, not rules. |

## Local build

The public site needs Node.js 24 (for `node:sqlite`) and no database.

```sh
cd site && npm ci --no-audit --no-fund
SITE_BASE=/ node site/build.mjs          # data/sql → dist-pages (or SITE_OUT)
SITE_BASE=/ node site/check-site.mjs
```

Do not rebuild `public/` without an explicit order. Do not run `scripts/pages/export-sql.mjs` (it can overwrite SQL-side edits from a retired database).

### Retired PostgreSQL path (2026-12-05)

The following commands belong to the retired authoring/API stack. They are not the current public-site pipeline and need a live PostgreSQL that no longer exists.

```sh
npm ci --ignore-scripts
npm run dev
node scripts/cast-sqlite/document-cli.mjs list --corpus current
node server/wiki-document-api.mjs
node scripts/generate-release.mjs --verify-pg
```

## Checks

The current publication check is `site/build.mjs` followed by `site/check-site.mjs`, as above. `lore-json-validate.mjs`, `check-contract.mjs`, and `scripts/postgres-migration/reconcile.mjs` are retained migration/legacy tools, not the current site gate. The `--pg` argument of the reconciler can expose credentials in process arguments; do not use it as a routine check.

The former `test:*` npm scripts/workflows were removed by owner decision (2026-10-26). Retained InkOS adapter tests are not the publication gate and currently fail on a deleted hardcoded SQLite dependency.

## Character creation tools

### Owner's InkOS fork

`vendor/seoul-dengoku-inkos` is a Git submodule of [the owner's fork](https://github.com/islee23520/seoul-dengoku-inkos), pinned to `3d64cb3b796f0d49c023069840c0b4be54ff97dd` on `master` (the merged Korean support). This keeps third-party code beside the existing vendored packages, outside wiki source and publication inputs. Installation always uses the committed pin, not the latest remote branch.

Requires Node.js >=22.16.0, Git and npm. No global InkOS or pnpm installation is needed:

```sh
npm run inkos:install                     # initialize pin, pnpm 10 frozen install and build
npm run inkos -- --help
npm run inkos -- --version
```

Create InkOS projects outside the wiki checkout. The wrapper preserves the caller's working directory, including when npm selects this repository using `--prefix`:

```sh
cd /path/to/separate-writing-directory
npm --prefix /path/to/seoul-dengoku-wiki run inkos -- init --lang ko
```

InkOS runs as a separate process. Do not give it database credentials or SQLite migration databases to read or write. It does not participate in wiki generation, approval, publication or deployment. The existing [candidate-only, read-only database adapter](scripts/inkos-adapter/README.md) remains the boundary; this integration does not connect InkOS directly to it or change its approval rules. LLM configuration remains global at `~/.inkos/.env`; never commit credentials. Help, version and project initialization do not require model calls.

Woodpecker explicitly disables recursive submodule cloning for CI and deployment; the runtime Dockerfile copies only the required `vendor/*.tgz` packages, never the InkOS source or build. The former GitHub Actions test workflows are not a current integration gate.

Character creation sheets and portrait generation tools are maintained in [seoul-dengoku-tools](https://github.com/islee23520/seoul-dengoku-tools), not in a sibling checkout required by this wiki. Reference the [character sheet tool](https://github.com/islee23520/seoul-dengoku-tools/tree/main/TOOL/tools/sheet-local) and [portrait generation tools](https://github.com/islee23520/seoul-dengoku-tools/tree/main/TOOL/avatar-gen/portrait) through their remote GitHub URLs. The wiki owns the character canon and published sheets; the tools repository owns their authoring tools.

## Contributing

1. Read [docs/WORK-POLICY.md](docs/WORK-POLICY.md), [docs/CANON-BIBLE.md](docs/CANON-BIBLE.md), and [WORLD_BUILDING_GUIDE.md](WORLD_BUILDING_GUIDE.md), then the `AGENTS.md` of the area you are editing.
2. The public site is English and Korean. Preserve historical evidence rather than rewriting it. New settings need the owner's confirmation; already-decided content is applied inside the approved scope.
3. Edit public canon in `data/sql` on a dedicated branch. Do not hand-edit generated pages, `public/`, or restored JSON source files. The retired `document-cli.mjs` is not the current authoring path.
4. Run `site/build.mjs` and `site/check-site.mjs`, then open a pull request. Merge only when the approved scope includes merge, and only as a rebase merge.
5. A card or story that uses a real person needs that person's recorded permission and a legal note before it is merged. Real companies, products, logos and current executives never appear in the fiction.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution and verification boundaries and [deploy/README.md](deploy/README.md) for CI/deployment procedures and dated operational observations.

## 한국어 안내

서울 메트로 다이노시티(SMD) 공식 위키의 세계관 원천을 관리하는 저장소입니다. 공개 사이트는 `data/sql`을 정본으로 하는 VitePress(GitHub Pages)이며, 영어와 한국어로 제공됩니다. 생성물은 손으로 고치지 않습니다. 편집 전에 [작업 정책](docs/WORK-POLICY.md)과 [세계관 편집 지침](WORLD_BUILDING_GUIDE.md)을 읽어 주세요.

## License

[소프트웨어 MIT 허락과 위키 소유 콘텐츠의 별도 이용 조건](LICENSE). 외부 자료와 기여자 권리는 해당 문서의 적용 범위를 확인하세요.

# Published people database

> **2026-12-05 주:** 공개 위키는 VitePress 사이트 <https://sss.linalab.io/wiki/> 다. 아래 `https://seoul-dengoku.linalab.io/wiki/people` 수집 경로는 은퇴한 React 공개면의 기록이다.

This SQLite snapshot captured every registered person at the retired public catalog https://seoul-dengoku.linalab.io/wiki/people. Public catalog and detail bytes remain source-bound with their URL, retrieval time, and SHA-256. Permanent `person_id` and `character_id` are distinct unique keys; never infer character IDs from route numbers or match people by name alone.

```bash
node TOOL/tools/people/people-store.mjs collect
node TOOL/tools/people/people-store.mjs verify
node TOOL/tools/people/people-store.mjs list
node TOOL/tools/people/people-store.mjs get K001
node TOOL/tools/people/people-store.mjs get person-0001
```

Default database: `snapshots/people.sqlite`. `--db` selects another path. Collection discovers the deployed application catalog, parses its literal AST without executing remote code, fetches every person detail, and validates portrait identities and actual image hashes. All input validation finishes before a transaction replaces the current people/portrait rows. Failed collection leaves an existing database untouched.

`people` retains complete detail JSON including family trees and game statistics, alongside indexed identity, state, birthday, and age. `portraits` binds only registered images to exact token/image hashes and preserves `art-proposal` status. `sources` retains the original public responses. This is a read-only source snapshot for portrait authoring, not canonical editing or owner approval.

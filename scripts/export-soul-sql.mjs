#!/usr/bin/env node
// Exports canonical Soul candidates and assignments from a Git commit into
// deterministic portable SQL (data/sql/095-soul-canon.sql).
// Usage: node scripts/export-soul-sql.mjs [--from-git <sha>]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SQL_DIR = path.join(REPO, 'data', 'sql');
const OUT_FILE = path.join(SQL_DIR, '095-soul-canon.sql');
const DEFAULT_COMMIT = '57ddfc9c';
const ASSIGN_PATH = 'lore/editorial/Soul-Assignments.json';
const CAND_PATH = 'lore/editorial/Soul-Candidates.json';
const BASE_SQL_FILES = [
  '000-schema.sql',
  '035-factions.sql',
  '050-wiki-people.sql',
  '090-person-details.sql',
];

const compareAscii = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function parseArgs(argv) {
  let fromGit = DEFAULT_COMMIT;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--from-git') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('E_USAGE: --from-git requires a commit ref');
      }
      fromGit = value;
      i += 1;
    } else {
      throw new Error(`E_USAGE: unsupported argument ${arg}`);
    }
  }
  return { fromGit };
}

function readGitJson(ref, repoPath) {
  const buf = execFileSync('git', ['-C', REPO, 'show', `${ref}:${repoPath}`], {
    maxBuffer: 64 * 1024 * 1024,
  });
  return JSON.parse(buf.toString('utf8').replace(/^\uFEFF/, ''));
}

function sqlLiteral(value) {
  if (value === null || value === undefined) return 'NULL';
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error(`E_SQL_NUMBER: non-finite number ${value}`);
    return String(value);
  }
  const text = String(value);
  if (text.includes('\0')) throw new Error('E_SQL_NUL: text value contains NUL byte');
  if (text.includes('\r')) throw new Error('E_SQL_CR: text value contains carriage return');
  return `'${text.replaceAll("'", "''")}'`;
}

function insertRow(table, cols, row) {
  const values = cols.map((col) => sqlLiteral(row[col])).join(', ');
  return `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${values});`;
}

function loadIdentityMaps() {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON;');
  try {
    for (const file of BASE_SQL_FILES) {
      db.exec(fs.readFileSync(path.join(SQL_DIR, file), 'utf8'));
    }
    const peopleById = new Map();
    const peopleByName = new Map();
    for (const row of db.prepare('SELECT id, name_ko FROM wiki_person ORDER BY sort').all()) {
      peopleById.set(row.id, row.name_ko);
      const list = peopleByName.get(row.name_ko) ?? [];
      list.push(row.id);
      peopleByName.set(row.name_ko, list);
    }
    const charToPersonId = new Map();
    for (const row of db.prepare('SELECT person_id, json FROM person_detail').all()) {
      const parsed = JSON.parse(row.json);
      if (parsed.characterId) {
        if (charToPersonId.has(parsed.characterId)) {
          throw new Error(`E_DUP_CHAR_ID: duplicate person_detail.characterId ${parsed.characterId}`);
        }
        charToPersonId.set(parsed.characterId, row.person_id);
      }
    }
    return { peopleById, peopleByName, charToPersonId };
  } finally {
    db.close();
  }
}

function resolveAssignments(assignments, identity) {
  const { peopleById, peopleByName, charToPersonId } = identity;
  const seenKIds = new Set();
  const seenPersonIds = new Set();
  const mismatches = [];
  const resolved = [];
  let matchedByCharId = 0;
  let matchedByName = 0;
  let shiftedLegacyIds = 0;

  for (const item of assignments) {
    const kId = item.personId;
    if (typeof kId !== 'string' || !/^K\d{3,4}$/.test(kId)) {
      mismatches.push(`bad legacy K id: ${String(kId)}`);
      continue;
    }
    if (seenKIds.has(kId)) {
      mismatches.push(`duplicate legacy K id: ${kId}`);
      continue;
    }
    seenKIds.add(kId);

    let personId = charToPersonId.get(kId);
    if (personId) {
      matchedByCharId += 1;
      const sqlName = peopleById.get(personId);
      if (sqlName !== item.name) {
        mismatches.push(`${kId} -> ${personId} (via person_detail): assignment name=${item.name}, wiki_person.name_ko=${sqlName}`);
        continue;
      }
    } else {
      const nameMatches = peopleByName.get(item.name) ?? [];
      if (nameMatches.length !== 1) {
        mismatches.push(`${kId} (${item.name}): expected 1 wiki_person.name_ko match, got ${nameMatches.length}`);
        continue;
      }
      personId = nameMatches[0];
      matchedByName += 1;
    }

    if (seenPersonIds.has(personId)) {
      mismatches.push(`duplicate resolved person_id: ${personId} (for ${kId})`);
      continue;
    }
    seenPersonIds.add(personId);

    const naivePersonId = `person-${kId.slice(1).padStart(4, '0')}`;
    if (personId !== naivePersonId) shiftedLegacyIds += 1;
    resolved.push({ personId, legacyKId: kId, item });
  }

  for (const pid of peopleById.keys()) {
    if (!seenPersonIds.has(pid)) mismatches.push(`unassigned wiki_person: ${pid}`);
  }
  if (mismatches.length > 0) {
    throw new Error(`E_IDENTITY_MISMATCH (${mismatches.length}):\n${mismatches.slice(0, 30).join('\n')}`);
  }

  resolved.sort((a, b) => compareAscii(a.personId, b.personId));
  return { resolved, matchedByCharId, matchedByName, shiftedLegacyIds };
}

function normalizeComparisons(item) {
  if (item.historicalComparisons !== undefined) {
    return JSON.stringify(item.historicalComparisons);
  }
  if (item.historicalComparison !== undefined) {
    return JSON.stringify([item.historicalComparison]);
  }
  return null;
}

function buildSql(fromGit, candDoc, assignDoc, resolved) {
  const metaRows = [
    { key: 'schema', value: assignDoc.schema },
    { key: 'source_commit', value: fromGit },
    { key: 'maximum_souls_per_person', value: String(assignDoc.maximumSoulsPerPerson) },
    { key: 'candidate_periods', value: JSON.stringify(assignDoc.candidatePeriods) },
    { key: 'assignment_policy', value: assignDoc.assignmentPolicy },
    { key: 'interpretation_policy', value: assignDoc.interpretationPolicy },
    { key: 'status', value: assignDoc.status },
    { key: 'visibility', value: 'canon-sql-internal' },
  ];

  const candidates = [...candDoc.candidates].sort((a, b) => compareAscii(a.id, b.id));
  const candidateRows = candidates.map((cand, sort) => ({
    id: cand.id,
    sort,
    name: cand.name,
    period: cand.period,
    source_kind: cand.sourceKind,
    json: JSON.stringify(cand),
  }));

  const assignmentRows = [];
  const soulRows = [];
  for (const { personId, legacyKId, item } of resolved) {
    assignmentRows.push({
      person_id: personId,
      legacy_k_id: legacyKId,
      name_ko: item.name,
      status: item.status,
      approval_ref: item.approvalRef ?? null,
      evidence_strength: item.evidenceStrength ?? null,
      narrative_rationale: item.narrativeRationale ?? null,
      counter_evidence_json: item.counterEvidence !== undefined ? JSON.stringify(item.counterEvidence) : null,
      duplicate_rationale: item.duplicateRationale ?? null,
      evidence_json: JSON.stringify(item.evidence),
      historical_comparisons_json: normalizeComparisons(item),
      historical_sources_json: item.historicalSources !== undefined ? JSON.stringify(item.historicalSources) : null,
    });
    item.souls.forEach((soul, ordinal) => {
      soulRows.push({
        person_id: personId,
        ordinal,
        soul_id: soul.id,
        name: soul.name,
        period: soul.period,
        source_kind: soul.sourceKind,
        interpretation: soul.interpretation ?? null,
      });
    });
  }

  const lines = [
    `-- Canonical Soul assignments and candidates (internal canon SQL, not rendered onto public HTML pages).`,
    `-- Generated deterministically by scripts/export-soul-sql.mjs --from-git ${fromGit}.`,
    '',
    ...metaRows.map((row) => insertRow('soul_meta', ['key', 'value'], row)),
    '',
    ...candidateRows.map((row) => insertRow('soul_candidate', ['id', 'sort', 'name', 'period', 'source_kind', 'json'], row)),
    '',
    ...assignmentRows.map((row) => insertRow('person_soul_assignment', [
      'person_id',
      'legacy_k_id',
      'name_ko',
      'status',
      'approval_ref',
      'evidence_strength',
      'narrative_rationale',
      'counter_evidence_json',
      'duplicate_rationale',
      'evidence_json',
      'historical_comparisons_json',
      'historical_sources_json',
    ], row)),
    '',
    ...soulRows.map((row) => insertRow('person_soul', [
      'person_id',
      'ordinal',
      'soul_id',
      'name',
      'period',
      'source_kind',
      'interpretation',
    ], row)),
    '',
  ];
  return { sql: lines.join('\n'), candidateCount: candidateRows.length, soulCount: soulRows.length };
}

function main() {
  const { fromGit } = parseArgs(process.argv.slice(2));
  const candDoc = readGitJson(fromGit, CAND_PATH);
  const assignDoc = readGitJson(fromGit, ASSIGN_PATH);
  const identity = loadIdentityMaps();
  const { resolved, matchedByCharId, matchedByName, shiftedLegacyIds } = resolveAssignments(assignDoc.assignments, identity);
  const { sql, candidateCount, soulCount } = buildSql(fromGit, candDoc, assignDoc, resolved);
  fs.writeFileSync(OUT_FILE, sql, 'utf8');
  console.log(`EXPORTED: ${OUT_FILE} (people=${resolved.length}, by_char_id=${matchedByCharId}, by_name=${matchedByName}, shifted_k_ids=${shiftedLegacyIds}, souls=${soulCount}, candidates=${candidateCount})`);
}

main();

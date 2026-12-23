#!/usr/bin/env node
// Standalone validator for canonical Soul SQL tables loaded alongside all data/sql/*.sql files.
// Usage: node scripts/validate-soul-canon.mjs [--complete]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SQL_DIR = path.join(REPO, 'data', 'sql');

const CANDIDATE_PERIODS = new Set([
  'japanese-sengoku',
  'meiji-restoration',
  'chinese-warlord-era',
  'chinese-three-kingdoms',
  'korean-three-kingdoms',
  'korean-later-three-kingdoms',
  'korean-war',
  'world-war-ii',
]);
const SOURCE_KINDS = new Set(['historical-person', 'romance-character']);
const STATUSES = new Set(['owner-confirmed', 'narrative-assigned']);

const compareAscii = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const nonempty = (value) => typeof value === 'string' && value.trim().length > 0;

function parseJsonColumn(value, label, failures) {
  try {
    return { ok: true, value: JSON.parse(value) };
  } catch (error) {
    failures.push(`E_JSON: ${label} invalid JSON (${error.message})`);
    return { ok: false, value: null };
  }
}

function loadDatabase() {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys = ON;');
  const files = fs.readdirSync(SQL_DIR).filter((name) => name.endsWith('.sql')).sort(compareAscii);
  if (files.length === 0) throw new Error(`E_NO_SQL: no .sql files found in ${SQL_DIR}`);
  for (const file of files) {
    db.exec(fs.readFileSync(path.join(SQL_DIR, file), 'utf8'));
  }
  return db;
}

function validateMetaAndCandidates(db, failures) {
  const meta = new Map(db.prepare('SELECT key, value FROM soul_meta').all().map((row) => [row.key, row.value]));
  if (meta.get('schema') !== 'seoul-soul-assignments.v1') {
    failures.push(`E_META_SCHEMA: expected seoul-soul-assignments.v1, got ${meta.get('schema')}`);
  }
  if (!nonempty(meta.get('source_commit'))) failures.push('E_META_SOURCE_COMMIT: missing source_commit');
  if (meta.get('maximum_souls_per_person') !== '2') {
    failures.push(`E_SOUL_LIMIT: maximum_souls_per_person must be '2', got ${meta.get('maximum_souls_per_person')}`);
  }
  if (meta.get('visibility') !== 'canon-sql-internal') {
    failures.push(`E_META_VISIBILITY: expected canon-sql-internal, got ${meta.get('visibility')}`);
  }

  const declaredPeriods = new Set();
  const parsedPeriods = parseJsonColumn(meta.get('candidate_periods') ?? '', 'soul_meta.candidate_periods', failures);
  if (parsedPeriods.ok) {
    if (!Array.isArray(parsedPeriods.value) || parsedPeriods.value.length === 0) {
      failures.push('E_CANDIDATE_PERIODS: candidate_periods must be a nonempty array');
    } else {
      for (const period of parsedPeriods.value) {
        if (declaredPeriods.has(period)) failures.push(`E_CANDIDATE_PERIODS: duplicate period ${period}`);
        if (!CANDIDATE_PERIODS.has(period)) failures.push(`E_CANDIDATE_PERIODS: unsupported period ${period}`);
        declaredPeriods.add(period);
      }
    }
  }

  const candidates = db.prepare('SELECT id, name, period, source_kind, json FROM soul_candidate ORDER BY sort, id').all();
  const candidateIds = new Set();
  for (const cand of candidates) {
    if (!nonempty(cand.id) || !nonempty(cand.name)) failures.push(`E_CANDIDATE_IDENTITY: ${cand.id}`);
    if (!CANDIDATE_PERIODS.has(cand.period) || !declaredPeriods.has(cand.period)) {
      failures.push(`E_CANDIDATE_PERIOD: ${cand.id} ${cand.period}`);
    }
    if (!SOURCE_KINDS.has(cand.source_kind)) failures.push(`E_CANDIDATE_SOURCE_KIND: ${cand.id} ${cand.source_kind}`);
    parseJsonColumn(cand.json, `soul_candidate[${cand.id}].json`, failures);
    candidateIds.add(cand.id);
  }
  return { declaredPeriods, candidateIds, candidateCount: candidates.length };
}

function validateAssignments(db, ctx, complete, failures) {
  const { declaredPeriods, candidateIds } = ctx;
  const people = new Map(db.prepare('SELECT id, name_ko FROM wiki_person ORDER BY sort').all().map((row) => [row.id, row.name_ko]));
  const detailCharIds = new Map();
  for (const row of db.prepare('SELECT person_id, json FROM person_detail').all()) {
    const parsed = parseJsonColumn(row.json, `person_detail[${row.person_id}].json`, failures);
    if (parsed.ok && parsed.value?.characterId) detailCharIds.set(row.person_id, parsed.value.characterId);
  }

  const soulsByPerson = new Map();
  const allSouls = db.prepare('SELECT person_id, ordinal, soul_id, name, period, source_kind, interpretation FROM person_soul ORDER BY person_id, ordinal').all();
  for (const soul of allSouls) {
    const list = soulsByPerson.get(soul.person_id) ?? [];
    list.push(soul);
    soulsByPerson.set(soul.person_id, list);
  }

  const assignments = db.prepare(`
    SELECT person_id, legacy_k_id, name_ko, status, approval_ref,
           counter_evidence_json, evidence_json, historical_comparisons_json, historical_sources_json
    FROM person_soul_assignment
    ORDER BY person_id
  `).all();

  const assignedIds = new Set();
  let ownerConfirmed = 0;
  let narrativeAssigned = 0;

  for (const row of assignments) {
    assignedIds.add(row.person_id);
    if (!people.has(row.person_id)) failures.push(`E_PERSON_ID: unregistered person ${row.person_id}`);
    else if (row.name_ko !== people.get(row.person_id)) {
      failures.push(`E_PERSON_NAME: ${row.person_id} (${row.legacy_k_id}) name_ko=${row.name_ko} != wiki_person.name_ko=${people.get(row.person_id)}`);
    }
    const detailCharId = detailCharIds.get(row.person_id);
    if (detailCharId && detailCharId !== row.legacy_k_id) {
      failures.push(`E_LEGACY_K_ID: ${row.person_id} legacy_k_id=${row.legacy_k_id} != person_detail.characterId=${detailCharId}`);
    }
    if (!STATUSES.has(row.status)) failures.push(`E_STATUS: ${row.person_id} unsupported status ${row.status}`);
    if (row.status === 'owner-confirmed') {
      ownerConfirmed += 1;
      if (!nonempty(row.approval_ref)) failures.push(`E_APPROVAL: ${row.person_id} requires approval_ref`);
    } else if (row.status === 'narrative-assigned') {
      narrativeAssigned += 1;
    }

    const ev = parseJsonColumn(row.evidence_json, `person_soul_assignment[${row.person_id}].evidence_json`, failures);
    if (ev.ok && !Array.isArray(ev.value)) failures.push(`E_EVIDENCE: ${row.person_id} evidence_json must be an array`);
    if (row.counter_evidence_json !== null) {
      parseJsonColumn(row.counter_evidence_json, `person_soul_assignment[${row.person_id}].counter_evidence_json`, failures);
    }
    if (row.historical_comparisons_json !== null) {
      parseJsonColumn(row.historical_comparisons_json, `person_soul_assignment[${row.person_id}].historical_comparisons_json`, failures);
    }
    if (row.historical_sources_json !== null) {
      parseJsonColumn(row.historical_sources_json, `person_soul_assignment[${row.person_id}].historical_sources_json`, failures);
    }

    const souls = soulsByPerson.get(row.person_id) ?? [];
    if (souls.length < 1 || souls.length > 2) {
      failures.push(`E_SOUL_COUNT: ${row.person_id} must have 1-2 souls, got ${souls.length}`);
      continue;
    }
    const seenSoulIds = new Set();
    souls.forEach((soul, idx) => {
      if (soul.ordinal !== idx) failures.push(`E_SOUL_ORDINAL: ${row.person_id} expected ordinal ${idx}, got ${soul.ordinal}`);
      if (!nonempty(soul.soul_id)) failures.push(`E_SOUL_ID: ${row.person_id} requires nonempty soul_id`);
      if (seenSoulIds.has(soul.soul_id)) failures.push(`E_SOUL_DUPLICATE: ${row.person_id} ${soul.soul_id}`);
      seenSoulIds.add(soul.soul_id);
      if (!candidateIds.has(soul.soul_id)) failures.push(`E_SOUL_CANDIDATE_MISSING: ${row.person_id} ${soul.soul_id}`);
      if (!CANDIDATE_PERIODS.has(soul.period) || !declaredPeriods.has(soul.period)) {
        failures.push(`E_SOUL_PERIOD: ${row.person_id} ${soul.period}`);
      }
      if (!SOURCE_KINDS.has(soul.source_kind)) failures.push(`E_SOURCE_KIND: ${row.person_id} ${soul.source_kind}`);
    });
  }

  const missing = [...people.keys()].filter((id) => !assignedIds.has(id));
  if (complete && missing.length > 0) {
    failures.push(`E_INCOMPLETE: ${missing.length} registered people missing assignments: ${missing.slice(0, 20).join(', ')}`);
  }
  return {
    assigned: assignedIds.size,
    registered: people.size,
    ownerConfirmed,
    narrativeAssigned,
    totalSouls: allSouls.length,
  };
}

function main() {
  const args = process.argv.slice(2);
  if (args.some((arg) => arg !== '--complete')) {
    throw new Error('Usage: node scripts/validate-soul-canon.mjs [--complete]');
  }
  const complete = args.includes('--complete');
  const db = loadDatabase();
  const failures = [];
  try {
    const fkIssues = db.prepare('PRAGMA foreign_key_check;').all();
    for (const issue of fkIssues) {
      failures.push(`E_FK: ${issue.table} rowid=${issue.rowid} -> ${issue.parent} fkid=${issue.fkid}`);
    }
    const ctx = validateMetaAndCandidates(db, failures);
    const stats = validateAssignments(db, ctx, complete, failures);
    if (failures.length > 0) {
      console.error(`SOUL_CANON_FAIL (${failures.length}):\n${failures.slice(0, 40).join('\n')}`);
      process.exitCode = 1;
      return;
    }
    console.log(
      `SOUL_CANON_PASS: ${stats.assigned}/${stats.registered} people (owner-confirmed=${stats.ownerConfirmed}, narrative-assigned=${stats.narrativeAssigned}, total_souls=${stats.totalSouls}, candidates=${ctx.candidateCount})`,
    );
  } finally {
    db.close();
  }
}

try {
  main();
} catch (error) { // no-excuse-ok: catch
  console.error(`SOUL_CANON_FAIL: ${error.message}`);
  process.exitCode = 1;
}

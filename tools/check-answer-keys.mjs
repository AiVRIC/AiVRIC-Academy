// AiVRIC Learning: compare the answer keys the database scores certificates against with the lessons' knowledge checks.
// Input on stdin: the JSON rows of
//   select course_slug, lesson_slug, answer_key::text as k from learn_lessons
// (the Supabase Management API returns exactly this). Exit code 1, with a list, if any lesson differs or is missing.
// Used by .github/workflows/sync-answer-keys.yml after it loads supabase/learn-catalog.sql.
//   node tools/check-answer-keys.mjs < rows.json
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const repo = join(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const json = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
const rows = JSON.parse(readFileSync(0, 'utf8'));
if (!Array.isArray(rows)) { console.error('Expected an array of rows, got:', JSON.stringify(rows).slice(0, 300)); process.exit(1); }

// what the lessons say: every lesson of every certifiable course (live, all lessons written)
const catalog = json('content/catalog.json'), want = new Map();
for (const [slug, meta] of Object.entries(catalog.courses)) {
  if (meta.status !== 'live') continue;
  const cp = `content/${meta.school}/${slug}/course.json`;
  if (!existsSync(join(repo, cp))) continue;
  const lessons = json(cp).lessons || [];
  if (!lessons.length || !lessons.every((l) => existsSync(join(repo, `content/${meta.school}/${slug}/${l.slug}.html`)))) continue;
  for (const l of lessons) want.set(`${slug}/${l.slug}`, '{' + (json(`content/${meta.school}/${slug}/${l.slug}.json`).checks || []).map((q) => q.answer).join(',') + '}');
}

const have = new Map(rows.map((r) => [`${r.course_slug}/${r.lesson_slug}`, String(r.k)]));
const problems = [];
for (const [k, v] of want) {
  if (!have.has(k)) problems.push(`missing in database: ${k} (content ${v})`);
  else if (have.get(k) !== v) problems.push(`different: ${k}: database ${have.get(k)}, content ${v}`);
}
for (const k of have.keys()) if (!want.has(k)) problems.push(`in database but not a certifiable lesson: ${k}`);

if (problems.length) {
  console.error(`Answer keys out of sync (${problems.length}):\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`Answer keys in sync: ${want.size} lessons match the database.`);

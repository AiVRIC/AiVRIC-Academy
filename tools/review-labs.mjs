// Checks every lab (content/labs/<slug>/lab.json) before it is built: the shape the player expects, scoring that
// can be won, consequences that connect (flags and meters), references to lessons that exist, and the site's naming rules.
//   node tools/review-labs.mjs [slug]
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const repo = join(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const json = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
const catalog = json('content/catalog.json');
const RETIRED = /CloudSignals\+|Vision AI|Vision Enterprise|AiVRIC Eval|AIRE Security Mesh|AI-Powered Remediation|GovOps|RogueAgent/;
const PRODUCT = /AiVRIC|CloudSignals|AISignals|RiskOps|Enterprise Vision|Client Vision|Black Kite/;
const only = process.argv[2];
const slugs = (only ? [only] : existsSync(join(repo, 'content/labs')) ? readdirSync(join(repo, 'content/labs')) : []).filter((s) => existsSync(join(repo, `content/labs/${s}/lab.json`)));
let fail = 0;

for (const slug of slugs) {
  const issues = [];
  let lab;
  try { lab = json(`content/labs/${slug}/lab.json`); } catch (e) { console.log(`FIX  ${slug}\n       - json: ${e.message}`); fail++; continue; }
  const need = (o, keys, where) => keys.forEach((k) => { if (o[k] == null || o[k] === '' || (Array.isArray(o[k]) && !o[k].length)) issues.push(`${where}: missing ${k}`); });
  need(lab, ['slug', 'kind', 'title', 'eyebrow', 'summary', 'level', 'minutes', 'draws_on', 'role', 'briefing', 'ground_rules', 'competencies', 'meters', 'stages', 'bands', 'takeaways', 'sources'], 'lab');
  if (lab.slug !== slug) issues.push(`slug "${lab.slug}" does not match its folder`);
  const comps = new Set((lab.competencies || []).map((c) => c.id)), usedComps = new Set();
  const meters = Object.fromEntries((lab.meters || []).map((m) => [m.id, m]));
  for (const c of lab.draws_on || []) if (catalog.courses[c]?.status !== 'live') issues.push(`draws_on: ${c} is not a live course`);
  const lessonOk = (r) => { const m = catalog.courses[r.course]; return m && existsSync(join(repo, `content/${m.school}/${r.course}/${r.lesson}.html`)); };

  const set = new Set(), wanted = [];
  const cond = (v, where) => { const f = v.when || v.unless; if (!f) issues.push(`${where}: a variant needs "when" or "unless"`); else wanted.push([f, where]); };
  const best = {}, worst = {};
  for (const m of lab.meters || []) { best[m.id] = m.start; worst[m.id] = m.start; }
  let decisions = 0, bestAt = [], variants = 0;

  (lab.stages || []).forEach((s, si) => {
    const w = `stage ${si + 1}`;
    need(s, ['id', 'clock', 'phase', 'title', 'inject', 'decisions', 'discuss'], w);
    if (s.variants?.length) variants++;
    (s.variants || []).forEach((v) => cond(v, w));
    (s.artifacts || []).forEach((a) => { if (!['log', 'email', 'chat', 'ticket', 'note'].includes(a.kind)) issues.push(`${w}: artifact kind "${a.kind}"`); if (!a.title || !a.body) issues.push(`${w}: artifact needs a title and a body`); });
    (s.decisions || []).forEach((d) => {
      decisions++;
      const dw = `${w} ${d.id || '?'}`;
      need(d, ['id', 'comp', 'prompt', 'pick', 'options', 'coach', 'refs'], dw);
      if (!comps.has(d.comp)) issues.push(`${dw}: competency "${d.comp}" is not defined`); else usedComps.add(d.comp);
      const opts = d.options || [], pick = d.pick || 1;
      if (pick === 1 && opts.length !== 4) issues.push(`${dw}: ${opts.length} options (4 when pick is 1)`);
      if (pick > 1 && opts.length < pick + 2) issues.push(`${dw}: pick ${pick} needs at least ${pick + 2} options`);
      opts.forEach((o, oi) => {
        if (!o.text || !o.result || !(o.points >= 0 && o.points <= 3) || !Number.isInteger(o.points)) issues.push(`${dw}: option ${oi + 1} malformed`);
        (o.flags || []).forEach((f) => set.add(f));
        for (const [k, n] of Object.entries(o.effects || {})) { if (!meters[k]) issues.push(`${dw}: option ${oi + 1} moves an unknown meter "${k}"`); if (!Number.isInteger(n)) issues.push(`${dw}: effect on ${k} is not a whole number`); }
      });
      const top = opts.filter((o) => o.points === 3).length;
      if (!top) issues.push(`${dw}: no option is worth 3 points`);
      if (pick === 1 && top !== 1) issues.push(`${dw}: ${top} options are worth 3 points (exactly one when pick is 1)`);
      if (pick === 1) bestAt.push(opts.findIndex((o) => o.points === 3));
      const len = opts.map((o) => (o.text || '').length), longest = Math.max(...len), shortest = Math.min(...len);
      if (shortest && longest / shortest > 2.2) issues.push(`${dw}: option lengths vary a lot (${shortest} to ${longest} characters)`);
      // the meters after the strongest and the weakest way through this decision
      const ranked = opts.slice().sort((a, b) => b.points - a.points);
      for (const o of ranked.slice(0, pick)) for (const [k, n] of Object.entries(o.effects || {})) if (k in best) best[k] += n;
      for (const o of ranked.slice(-pick)) for (const [k, n] of Object.entries(o.effects || {})) if (k in worst) worst[k] += n;
      (d.refs || []).forEach((r) => { if (!lessonOk(r)) issues.push(`${dw}: ref ${r.course}/${r.lesson} is not a lesson`); });
    });
  });
  (lab.outcomes || []).forEach((o) => cond(o, 'outcomes'));
  for (const [f, where] of wanted) if (!set.has(f)) issues.push(`${where}: flag "${f}" is never set by an option`);
  for (const c of comps) if (!usedComps.has(c)) issues.push(`competency "${c}" has no decisions`);
  if (new Set(bestAt).size < 3) issues.push('the strongest option is nearly always in the same position');
  if (variants < 3) issues.push(`only ${variants} stages react to earlier choices`);
  for (const m of lab.meters || []) { if (worst[m.id] > m.max) issues.push(`meter ${m.id}: the weakest run reaches ${worst[m.id]}, past its max of ${m.max}`); if (best[m.id] < 0) issues.push(`meter ${m.id}: the strongest run goes below zero`); }
  (lab.terms || []).forEach((t, i) => { if (!t.term || !t.text) issues.push(`terms: entry ${i + 1} needs a term and a text`); });
  const bands = (lab.bands || []).map((b) => b.min);
  if (!bands.includes(0)) issues.push('bands: nothing covers a score of 0');
  const text = JSON.stringify(lab);
  if (RETIRED.test(text)) issues.push('retired name: ' + text.match(RETIRED)[0]);
  if (PRODUCT.test(text)) issues.push('product name: ' + text.match(PRODUCT)[0]);
  if (/\b(compliant|certified)\b/i.test(text)) issues.push('claim word: ' + text.match(/\b(compliant|certified)\b/i)[0]);
  if (/\d\s?%/.test(text)) issues.push('a percentage');

  const meterLine = (lab.meters || []).map((m) => `${m.id} ${best[m.id]}..${worst[m.id]}/${m.max}`).join(', ');
  console.log(`${issues.length ? 'FIX ' : 'OK  '} ${slug.padEnd(16)} ${(lab.stages || []).length} stages, ${decisions} decisions, ${set.size} flags; meters best..worst: ${meterLine}` + (issues.length ? '\n       - ' + issues.join('\n       - ') : ''));
  if (issues.length) fail++;
}
if (!slugs.length) console.log('no labs found');
process.exit(fail ? 1 : 0);

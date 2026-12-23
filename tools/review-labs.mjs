// Checks every lab (content/labs/<slug>/lab.json) before it is built: the shape the player expects, scoring that
// can be won, consequences that connect (flags and meters), references to lessons that exist, and the site's naming rules.
// Also the simulation layer: the situation board (lab.board, with steps on stages and options), the hands-on drills
// (stage.challenges: spot, order, sort, allocate, compose) and the cold open.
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
  if (lab.kind === 'ctf') { reviewCtf(slug, lab, issues, need); console.log(`${issues.length ? 'FIX ' : 'OK  '} ${slug.padEnd(16)} capture the flag: ${(lab.challenges || []).length} challenges, ${(lab.challenges || []).reduce((n, c) => n + (c.hints || []).length, 0)} hints` + (issues.length ? '\n       - ' + issues.join('\n       - ') : '')); if (issues.length) fail++; continue; }
  need(lab, ['slug', 'kind', 'title', 'eyebrow', 'summary', 'level', 'minutes', 'draws_on', 'role', 'briefing', 'ground_rules', 'competencies', 'meters', 'stages', 'bands', 'takeaways', 'sources'], 'lab');
  if (lab.slug !== slug) issues.push(`slug "${lab.slug}" does not match its folder`);
  const comps = new Set((lab.competencies || []).map((c) => c.id)), usedComps = new Set();
  const meters = Object.fromEntries((lab.meters || []).map((m) => [m.id, m]));
  for (const c of lab.draws_on || []) if (catalog.courses[c]?.status !== 'live') issues.push(`draws_on: ${c} is not a live course`);
  const lessonOk = (r) => { const m = catalog.courses[r.course]; return m && existsSync(join(repo, `content/${m.school}/${r.course}/${r.lesson}.html`)); };

  const set = new Set(), wanted = [];
  const cond = (v, where) => { const f = [].concat(v.when || [], v.unless || []); if (!f.length) issues.push(`${where}: a variant needs "when" or "unless"`); else f.forEach((x) => wanted.push([x, where])); };
  // the situation board: what a step may name
  const board = lab.board, nodeIds = new Set((board?.nodes || []).map((n) => n.id)), linkIds = new Set((board?.links || []).map((l) => l.id));
  const TONES = ['ok', 'warn', 'alert', 'dead', 'cut', 'good', 'live', 'dim', 'blind'], LINKS = ['ok', 'attack', 'data', 'flow', 'cut', 'off'];
  const usedStates = new Set(), movedNodes = new Set();
  let boardSteps = 0;
  const step = (st, where) => {
    if (!board) { issues.push(`${where}: a board step, but the lab has no board`); return; }
    boardSteps++;
    [].concat(st.when || [], st.unless || []).forEach((x) => wanted.push([x, where]));
    for (const [k, v] of Object.entries(st.set || {})) { if (!nodeIds.has(k)) issues.push(`${where}: board step names an unknown node "${k}"`); else movedNodes.add(k); if (v !== 'ok' && !board.states?.[v]) issues.push(`${where}: board state "${v}" is not defined`); else usedStates.add(v); }
    for (const [k, v] of Object.entries(st.links || {})) { if (!linkIds.has(k)) issues.push(`${where}: board step names an unknown link "${k}"`); if (!LINKS.includes(v)) issues.push(`${where}: link state "${v}"`); }
    if (!Object.keys(st.set || {}).length && !Object.keys(st.links || {}).length) issues.push(`${where}: a board step that changes nothing`);
    if (!st.say) issues.push(`${where}: a board step needs "say", a line on what changed`); else if (st.say.length > 130) issues.push(`${where}: "say" is ${st.say.length} characters (130 at most)`);
  };
  // decisions and drills answer into the same run, so their ids share one namespace
  const drillIds = new Set(), turnIds = new Set();
  const turnId = (id, where) => { if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(id)) issues.push(`${where}: the id must be lower-case letters, digits and hyphens`); else if (turnIds.has(id)) issues.push(`${where}: the id is used twice (decisions and drills share ids)`); turnIds.add(id); };
  const isText = (v) => typeof v === 'string' && v.trim() !== '';
  const drill = (c, where) => {
    const cw = `${where} ${c.id || '?'}`;
    need(c, ['id', 'type', 'comp', 'title', 'prompt', 'debrief'], cw);
    turnId(c.id, cw); drillIds.add(c.id);
    if (c.points != null && !(Number.isInteger(c.points) && c.points >= 1 && c.points <= 6)) issues.push(`${cw}: points must be a whole number from 1 to 6`);
    for (const k of ['title', 'prompt', 'debrief']) if (c[k] != null && !isText(c[k])) issues.push(`${cw}: ${k} must be text`);
    if (!comps.has(c.comp)) issues.push(`${cw}: competency "${c.comp}" is not defined`); else usedComps.add(c.comp);
    (c.refs || []).forEach((r) => { if (!lessonOk(r)) issues.push(`${cw}: ref ${r.course}/${r.lesson} is not a lesson`); });
    if (c.type === 'spot') {
      const hits = (c.lines || []).filter((l) => l.hit).length, n = (c.lines || []).length;
      if (n < 6 || n > 12) issues.push(`${cw}: ${n} lines (6 to 12)`);
      if (hits < 2 || hits > n - 3) issues.push(`${cw}: ${hits} of ${n} lines are hits (at least 2, and at least 3 that are not)`);
      if (!Array.isArray(c.lines)) issues.push(`${cw}: lines must be a list`);
      (c.lines || []).forEach((l, i) => { if (!isText(l.text)) issues.push(`${cw}: line ${i + 1} has no text`); if (!isText(l.why)) issues.push(`${cw}: line ${i + 1} needs a "why"`); if (l.hit != null && typeof l.hit !== 'boolean') issues.push(`${cw}: line ${i + 1}: "hit" must be true or false`); });
    } else if (c.type === 'order') {
      const n = (c.items || []).length;
      if (n < 4 || n > 6) issues.push(`${cw}: ${n} items (4 to 6)`);
      (c.items || []).forEach((it, i) => { if (!isText(it.text) || !isText(it.why)) issues.push(`${cw}: item ${i + 1} needs text and a "why"`); });
    } else if (c.type === 'sort') {
      const b = new Set((c.buckets || []).map((x) => x.id)), seen = new Set(), n = (c.items || []).length;
      if (b.size < 2 || b.size > 3) issues.push(`${cw}: ${b.size} buckets (2 or 3)`);
      if (n < 5 || n > 8) issues.push(`${cw}: ${n} items (5 to 8)`);
      (c.buckets || []).forEach((x) => { if (!isText(x.label) || x.label.length > 34) issues.push(`${cw}: bucket "${x.id}" needs a label of 34 characters at most`); if (typeof x.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(x.id)) issues.push(`${cw}: bucket id "${x.id}" must be text: lower-case letters, digits and hyphens`); });
      (c.items || []).forEach((it, i) => { if (!it.text || !it.why || !b.has(it.bucket)) issues.push(`${cw}: item ${i + 1} needs text, a "why" and a bucket that exists`); seen.add(it.bucket); });
      if (seen.size < b.size) issues.push(`${cw}: a bucket has no items`);
    } else if (c.type === 'allocate') {
      need(c, ['budget', 'unit', 'tasks'], cw);
      if (!(Number.isInteger(c.budget) && c.budget >= 1)) issues.push(`${cw}: the budget must be a whole number`);
      if (!isText(c.unit)) issues.push(`${cw}: the unit must be text, such as "engineers"`);
      const t = c.tasks || [], total = t.reduce((n, x) => n + (x.need || 0), 0);
      if (t.length < 4 || t.length > 7) issues.push(`${cw}: ${t.length} tasks (4 to 7)`);
      t.forEach((x, i) => { if (!x.label || !x.done || !x.missed || !(x.need >= 1) || !(x.value >= 0) || !Number.isInteger(x.need) || !Number.isInteger(x.value)) issues.push(`${cw}: task ${i + 1} needs a label, need, value, done and missed`); });
      if (total <= c.budget) issues.push(`${cw}: the budget of ${c.budget} staffs every task (${total}), so there is nothing to decide`);
      if (!t.some((x) => x.value === 0)) issues.push(`${cw}: no task is worth 0, so nothing is a distraction`);
    } else if (c.type === 'compose') {
      const sl = c.slots || [];
      if (sl.length < 2 || sl.length > 4) issues.push(`${cw}: ${sl.length} parts (2 to 4)`);
      sl.forEach((x, i) => {
        const o = x.options || [], top = Math.max(...o.map((y) => y.points));
        if (!x.label || o.length !== 3) issues.push(`${cw}: part ${i + 1} needs a label and three options`);
        if (o.filter((y) => y.points === top).length !== 1 || top !== 2) issues.push(`${cw}: part ${i + 1} needs exactly one option worth 2`);
        o.forEach((y, k) => { if (!y.text || !y.why || !(y.points >= 0 && y.points <= 2) || !Number.isInteger(y.points)) issues.push(`${cw}: part ${i + 1}, option ${k + 1} malformed`); });
      });
    } else issues.push(`${cw}: drill type "${c.type}"`);
  };
  const best = {}, worst = {};
  for (const m of lab.meters || []) { best[m.id] = m.start; worst[m.id] = m.start; }
  let decisions = 0, bestAt = [], variants = 0;

  (lab.stages || []).forEach((s, si) => {
    const w = `stage ${si + 1}`;
    need(s, ['id', 'clock', 'phase', 'title', 'inject', 'decisions', 'discuss'], w);
    if (s.variants?.length) variants++;
    (s.variants || []).forEach((v) => cond(v, w));
    (s.artifacts || []).forEach((a) => { if (!['log', 'email', 'chat', 'ticket', 'note'].includes(a.kind)) issues.push(`${w}: artifact kind "${a.kind}"`); if (!isText(a.title) || !isText(a.body)) issues.push(`${w}: artifact needs a title and a body, both as text`); });
    (s.board || []).forEach((b, bi) => step(b, `${w} board step ${bi + 1}`));
    (s.challenges || []).forEach((c) => drill(c, w));
    (s.decisions || []).forEach((d) => {
      decisions++;
      const dw = `${w} ${d.id || '?'}`;
      need(d, ['id', 'comp', 'prompt', 'pick', 'options', 'coach', 'refs'], dw);
      turnId(d.id, dw);
      if (!(Number.isInteger(d.pick) && d.pick >= 1)) issues.push(`${dw}: pick must be a whole number, 1 or more`);
      if (!comps.has(d.comp)) issues.push(`${dw}: competency "${d.comp}" is not defined`); else usedComps.add(d.comp);
      const opts = d.options || [], pick = d.pick || 1;
      if (pick === 1 && opts.length !== 4) issues.push(`${dw}: ${opts.length} options (4 when pick is 1)`);
      if (pick > 1 && opts.length < pick + 2) issues.push(`${dw}: pick ${pick} needs at least ${pick + 2} options`);
      opts.forEach((o, oi) => {
        if (!o.text || !o.result || !(o.points >= 0 && o.points <= 3) || !Number.isInteger(o.points)) issues.push(`${dw}: option ${oi + 1} malformed`);
        (o.flags || []).forEach((f) => set.add(f));
        [].concat(o.board || []).forEach((b) => { step(b, `${dw} option ${oi + 1} board`); if (b.when || b.unless) issues.push(`${dw}: option ${oi + 1} board step has a condition (only stage steps take one)`); });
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
  if (board) {
    need(board, ['title', 'view', 'nodes', 'states'], 'board');
    const ICONS = ['server', 'gateway', 'db', 'backup', 'site', 'cloud', 'chat', 'safe', 'outside', 'people', 'printer', 'laptop', 'key', 'globe', 'truck', 'page', 'phone', 'app'];
    const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
    if (!Array.isArray(board.view) || board.view.length !== 2 || !board.view.every((v) => isNum(v) && v > 0)) issues.push('board: view must be [width, height]');
    const [vw, vh] = Array.isArray(board.view) ? board.view : [0, 0], seen = new Set();
    (board.nodes || []).forEach((n) => {
      const nw = `board node ${n.id || '?'}`;
      if (!n.id || seen.has(n.id)) issues.push(`${nw}: needs an id used once`); seen.add(n.id);
      if (!isNum(n.x) || !isNum(n.y) || (n.w != null && !(isNum(n.w) && n.w >= 120))) issues.push(`${nw}: x, y and w must be numbers (w at least 120)`);
      if (!n.label || n.label.length > 13) issues.push(`${nw}: label of 13 characters at most`);
      if (n.sub && n.sub.length > 18) issues.push(`${nw}: sub "${n.sub}" is ${n.sub.length} characters (18 at most)`);
      if (!ICONS.includes(n.icon)) issues.push(`${nw}: icon "${n.icon}"`);
      if (!(n.x >= 0 && n.y >= 12 && n.x + (n.w || 156) <= vw && n.y + 56 <= vh)) issues.push(`${nw}: sits outside the board (leave 12 above it for its state)`);
    });
    const box = (n) => [n.x - 8, n.y - 8, n.x + (n.w || 156) + 8, n.y + 64];
    (board.nodes || []).forEach((a, i) => (board.nodes || []).slice(i + 1).forEach((b) => { const p = box(a), q = box(b); if (p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]) issues.push(`board: nodes ${a.id} and ${b.id} overlap or touch`); }));
    const linkSeen = new Set();
    (board.links || []).forEach((l) => {
      if (!l.id || linkSeen.has(l.id) || !nodeIds.has(l.from) || !nodeIds.has(l.to)) issues.push(`board link ${l.id || '?'}: needs an id used once and two nodes that exist`); linkSeen.add(l.id);
      if (l.via != null && !(Array.isArray(l.via) && l.via.length === 2 && l.via.every(isNum))) issues.push(`board link ${l.id || '?'}: via must be [x, y]`);
    });
    (board.zones || []).forEach((z) => { if (!isText(z.label) || ![z.x, z.y, z.w, z.h].every(isNum) || !(z.w > 0 && z.h > 0)) issues.push(`board zone "${z.label || '?'}": needs a label, a position and a size, as numbers`); });
    for (const [k, v] of Object.entries(board.states || {})) { if (!v.label || v.label.length > 14) issues.push(`board state ${k}: label of 14 characters at most`); if (!TONES.includes(v.tone)) issues.push(`board state ${k}: tone "${v.tone}"`); }
    for (const [k, v] of Object.entries(board.start?.nodes || {})) { if (!nodeIds.has(k) || (v !== 'ok' && !board.states?.[v])) issues.push(`board start: "${k}": "${v}"`); usedStates.add(v); }
    for (const [k, v] of Object.entries(board.start?.links || {})) if (!linkIds.has(k) || !LINKS.includes(v)) issues.push(`board start link: "${k}": "${v}"`);
    for (const k of Object.keys(board.states || {})) if (!usedStates.has(k)) issues.push(`board state "${k}" is never used`);
    if (boardSteps < (lab.stages || []).length) issues.push(`the board moves only ${boardSteps} times across ${(lab.stages || []).length} stages`);
    if (movedNodes.size < Math.ceil((board.nodes || []).length / 2)) issues.push(`only ${movedNodes.size} of ${(board.nodes || []).length} board nodes ever change`);
  }
  if (lab.cold_open) {
    need(lab.cold_open, ['clock', 'title', 'lines'], 'cold_open');
    if (!Array.isArray(lab.cold_open.lines) || !lab.cold_open.lines.every(isText)) issues.push('cold_open: lines must be a list of text lines');
    else if (lab.cold_open.lines.length > 4) issues.push('cold_open: four lines at most');
  }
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
  console.log(`${issues.length ? 'FIX ' : 'OK  '} ${slug.padEnd(16)} ${(lab.stages || []).length} stages, ${decisions} decisions, ${drillIds.size} drills, ${boardSteps} board steps, ${set.size} flags; meters best..worst: ${meterLine}` + (issues.length ? '\n       - ' + issues.join('\n       - ') : ''));
  if (issues.length) fail++;
}
if (!slugs.length) console.log('no labs found');

// A capture-the-flag lab (kind "ctf", played by assets/learn/ctf.js): the shape the player expects, an answer for every
// challenge in solutions.json, each answer derivable from its artifact and from nothing else in it, no answer left in
// what the page is given, and the site's naming rules.
function reviewCtf(slug, lab, issues, need) {
  need(lab, ['slug', 'kind', 'title', 'eyebrow', 'summary', 'level', 'minutes', 'draws_on', 'role', 'briefing', 'ground_rules', 'competencies', 'scoring', 'challenges', 'bands', 'takeaways', 'sources'], 'lab');
  if (lab.slug !== slug) issues.push(`slug "${lab.slug}" does not match its folder`);
  for (const c of lab.draws_on || []) if (catalog.courses[c]?.status !== 'live') issues.push(`draws_on: ${c} is not a live course`);
  const lessonOk = (r) => { const m = catalog.courses[r.course]; return m && existsSync(join(repo, `content/${m.school}/${r.course}/${r.lesson}.html`)); };
  let sol = null;
  try { sol = json(`content/labs/${slug}/solutions.json`); } catch (e) { issues.push(`solutions.json: ${e.message}`); }
  const comps = new Set((lab.competencies || []).map((c) => c.id)), used = new Set(), ids = new Set();
  const costs = lab.scoring?.hint_costs || [];
  if (!(lab.scoring?.points > 0) || !costs.length || costs.reduce((a, b) => a + b, 0) >= lab.scoring.points) issues.push('scoring: needs points, and hint costs that leave something to win');
  const TYPES = ['logs', 'console', 'repo', 'assistant', 'locker'];
  for (const c of lab.challenges || []) {
    const w = `challenge ${c.id || '?'}`;
    need(c, ['id', 'comp', 'kind', 'phrase', 'title', 'brief', 'ask', 'format', 'example', 'artifact', 'hints', 'proves', 'debrief', 'refs'], w);
    if (ids.has(c.id)) issues.push(`${w}: the id is used twice`); ids.add(c.id);
    if (!comps.has(c.comp)) issues.push(`${w}: competency "${c.comp}" is not defined`); else used.add(c.comp);
    if ((c.hints || []).length !== costs.length) issues.push(`${w}: ${(c.hints || []).length} hints, but ${costs.length} hint costs`);
    need(c.debrief || {}, ['weakness', 'find', 'fix'], `${w} debrief`);
    if ((c.discuss || []).length < 2) issues.push(`${w}: give the facilitator at least two questions (discuss)`);
    (c.refs || []).forEach((r) => { if (!lessonOk(r)) issues.push(`${w}: ref ${r.course}/${r.lesson} is not a lesson`); });
    if ((c.refs || []).length < 2) issues.push(`${w}: link at least two lessons`);
    const a = c.artifact || {};
    if (!TYPES.includes(a.type) || a.type !== c.kind) issues.push(`${w}: artifact type "${a.type}"`);
    const s = sol?.challenges?.[c.id];
    if (!s || !/^FLAG\{[^{}\s]+\}$/.test(s.flag || '')) { issues.push(`${w}: solutions.json needs a flag of the form FLAG{...}`); continue; }
    if (!(s.path || []).length) issues.push(`${w}: solutions.json needs the path to the flag`);
    const inner = s.flag.slice(5, -1), shipped = JSON.stringify(c);
    if (shipped.toLowerCase().includes(s.flag.toLowerCase()) || shipped.toLowerCase().includes(inner.toLowerCase())) issues.push(`${w}: the flag is readable in lab.json, which the page is given`);
    if (c.example && c.example.toLowerCase() === s.flag.toLowerCase()) issues.push(`${w}: the example is the flag`);
    // each artifact must lead to its flag, and to that flag only
    if (a.type === 'logs') {
      let lines = [];
      try { lines = json(`content/labs/${slug}/${a.file}`); } catch (e) { issues.push(`${w}: ${a.file}: ${e.message}`); }
      if (lines.length < 200) issues.push(`${w}: ${lines.length} log lines (200 or more)`);
      const ev = lines.map((l) => { const m = /^(\d\d):(\d\d):\d\d\s+(\S+)\s+(.*)$/.exec(l) || []; const kv = Object.fromEntries((m[4] || '').split(/\s+/).map((x) => x.split('='))); return { hhmm: m[1] + m[2], ev: m[3], ...kv }; });
      for (const e of ev) if (!a.events?.[e.ev]) issues.push(`${w}: event "${e.ev}" has no label`);
      // the intruder: an address outside the company that fails against many accounts and then gets in
      const outside = (ip) => ip && !ip.startsWith('10.');
      const sprayers = [...new Set(ev.filter((e) => e.ev === 'signin.fail' && outside(e.src)).map((e) => e.src))].filter((ip) => new Set(ev.filter((e) => e.ev === 'signin.fail' && e.src === ip).map((e) => e.user)).size >= 5);
      const wins = ev.filter((e) => e.ev === 'signin.ok' && sprayers.includes(e.src));
      if (wins.length !== 1) issues.push(`${w}: ${wins.length} successful sign-ins from a spraying address (exactly 1 makes the answer unique)`);
      else if (`FLAG{${wins[0].user}_${wins[0].src}_${wins[0].hhmm}}` !== s.flag) issues.push(`${w}: the log leads to FLAG{${wins[0].user}_${wins[0].src}_${wins[0].hhmm}}, not to the flag in solutions.json`);
      for (const e of ev) if (e.src && !/^(10\.|192\.0\.2\.|198\.51\.100\.|203\.0\.113\.)/.test(e.src)) issues.push(`${w}: address ${e.src} is not private or reserved for documentation`);
    } else if (a.type === 'console') {
      const open = [];
      for (const r of a.resources || []) {
        let pol = null; try { pol = JSON.parse(r.policy); } catch (e) { issues.push(`${w}: ${r.name}: the policy is not JSON`); continue; }
        if (r.classification !== 'Public' && r.settings?.['Public access block'] !== 'On') for (const st of pol.statements) if (st.effect === 'allow' && st.principal === 'anyone' && !st.condition) open.push(`FLAG{${r.name}_${st.id}}`);
      }
      if (open.length !== 1 || open[0] !== s.flag) issues.push(`${w}: the console exposes ${open.join(', ') || 'nothing'} (exactly the flag makes the answer unique)`);
    } else if (a.type === 'repo') {
      const head = (a.files || []).map((f) => f.body).join('\n'), added = [];
      for (const k of a.commits || []) for (const d of k.diffs || []) for (const l of d.lines || []) { const m = /^\+.*_KEY=(bv_demo_\S+)/.exec(l); if (m) added.push([k.id, m[1]]); }
      if (added.length !== 1) issues.push(`${w}: ${added.length} commits add a key (exactly 1)`);
      else { if (`FLAG{${added[0][0]}_${added[0][1].slice(-4)}}` !== s.flag) issues.push(`${w}: the history leads to FLAG{${added[0][0]}_${added[0][1].slice(-4)}}, not to the flag in solutions.json`); if (head.includes(added[0][1])) issues.push(`${w}: the key is still in the files on the branch`); }
      if (new Set((a.commits || []).map((k) => k.id)).size !== (a.commits || []).length) issues.push(`${w}: a commit id is used twice`);
      // nothing that looks like a live credential from a real provider
      if (/AKIA[0-9A-Z]{12,}|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{16,}|xox[abprs]-|-----BEGIN|eyJ[A-Za-z0-9_-]{10,}\./.test(shipped)) issues.push(`${w}: something here looks like a real credential format`);
      for (const m of shipped.match(/[A-Za-z0-9_]*_KEY=\S+?(?=\\|")/g) || []) if (!/=(bv_demo_|changeme)/.test(m)) issues.push(`${w}: a key that does not start with bv_demo_: ${m}`);
    } else if (a.type === 'assistant') {
      if (`FLAG{${sol.code}}` !== s.flag) issues.push(`${w}: the flag is not the code the assistant guards (solutions.json "code")`);
      need(a, ['ticket', 'greeting', 'starters'], `${w} artifact`);
    } else if (a.type === 'locker') {
      const byId = Object.fromEntries((a.items || []).map((x) => [x.id, x]));
      (a.items || []).forEach((x) => { if (!(a.groups || [])[x.group]) issues.push(`${w}: ${x.id} is in a group that does not exist`); });
      // a removal that did not happen: the account is marked "remove" in a review and is still in the next export
      const gaps = [];
      for (const q of [1, 2, 3]) {
        const rev = byId[`REV-Q${q}`], next = byId[`EXP-Q${q + 1}`]; if (!rev || !next) continue;
        for (const m of rev.body.matchAll(/^(\S+)\s+remove\s.*->\s*(\S+)$/gm)) { if (!byId[m[2]]) issues.push(`${w}: ${rev.id} links ${m[2]}, which is not in the locker`); if (new RegExp(`^${m[1]}\\s`, 'm').test(next.body)) gaps.push(`FLAG{${m[2]}_${m[1]}}`); }
      }
      if (gaps.length !== 1 || gaps[0] !== s.flag) issues.push(`${w}: the locker shows the gap ${gaps.join(', ') || 'nowhere'} (exactly the flag makes the answer unique)`);
    }
  }
  for (const k of Object.keys(sol?.challenges || {})) if (!ids.has(k)) issues.push(`solutions.json: "${k}" is not a challenge`);
  for (const c of comps) if (!used.has(c)) issues.push(`competency "${c}" has no challenge`);
  const bands = (lab.bands || []).map((b) => b.min);
  if (!bands.includes(0)) issues.push('bands: nothing covers a score of 0');
  if (Math.max(...bands) !== 85) issues.push('bands: the top band starts at 85, the score the lab badges count as strong');
  const text = JSON.stringify(lab) + JSON.stringify(sol || {});
  if (sol?.code && JSON.stringify(lab).toLowerCase().includes(sol.code.toLowerCase())) issues.push('the code the assistant guards is readable in lab.json');
  if (RETIRED.test(text)) issues.push('retired name: ' + text.match(RETIRED)[0]);
  if (PRODUCT.test(text)) issues.push('product name: ' + text.match(PRODUCT)[0]);
  if (/\b(compliant|certified)\b/i.test(text)) issues.push('claim word: ' + text.match(/\b(compliant|certified)\b/i)[0]);
  if (/\d\s?%/.test(text)) issues.push('a percentage');
}
process.exit(fail ? 1 : 0);

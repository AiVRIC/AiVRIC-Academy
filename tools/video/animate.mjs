#!/usr/bin/env node
// AiVRIC Learning: animates AiVA for a video whose scenes file asks for it ("aiva": { ... }).
//   node tools/video/animate.mjs content/video/<course>/<nn>-<name>.md [options]
// For every paragraph AiVA speaks this makes one clip of AiVA saying it: her picture is the first and the last frame,
// and the paragraph's narration (already made by render.mjs, in .video-cache/) is the driving audio. render.mjs then
// plays the clips back to back, so AiVA moves through the whole video, on camera or in her corner.
//
// Clips are made by Higgsfield (model wan/v2.7/image-to-video) and cost money: about $0.11 a second at 1080p and
// $0.075 at 720p. Paragraphs AiVA speaks on camera are made at 1080p, the rest at 720p (only her head shows there).
// A clip is whole seconds long, 2 to 15, so a paragraph gets a slot of its length rounded up; a paragraph longer than
// 14.7 seconds has to be split in the script. Finished clips are kept in .video-cache/aiva/ by picture, narration,
// length, size and prompt, so a re-run pays only for paragraphs that changed.
//
// Options
//   --dry              list the clips and what they would cost, and make nothing
//   --only s1p0,s2p3   only these paragraphs (segment number, paragraph number)
//   --workers <n>      how many to have in the making at once (default 4)
//   --retake s3p1      make these again even though a clip is in the cache (adds a take number to its key)
// The Higgsfield key is never read here: requests go through curl, and the environment's proxy adds the key.
import { readFileSync, writeFileSync, mkdirSync, existsSync, renameSync, rmSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { loadScript, slotOf, aivaKey, AIVA_DEFAULTS } from './aiva.mjs';

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), repo = join(here, '..', '..');
const argv = process.argv.slice(2), flag = (n) => argv.includes(`--${n}`), opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const scriptPath = resolve(argv.find((a) => a.endsWith('.md')) || '');
if (!existsSync(scriptPath)) { console.error('usage: node tools/video/animate.mjs content/video/<course>/<nn>-<name>.md [--dry] [--only s1p0,...]'); process.exit(2); }
const { scenes, paragraphs } = loadScript(scriptPath, repo);
if (!scenes.aiva) { console.error('This video does not ask for an animated AiVA: add "aiva": { "image": "aiva-cover-1" } to its scenes file.'); process.exit(2); }
const cfg = { ...AIVA_DEFAULTS, ...scenes.aiva }, only = (opt('only', '') || '').split(',').filter(Boolean), retake = (opt('retake', '') || '').split(',').filter(Boolean);
const cache = join(repo, '.video-cache'), out = join(cache, 'aiva'), tmp = join(out, '.work'); mkdirSync(tmp, { recursive: true });
const imagePath = join(here, 'assets', `${cfg.image}.jpg`);
if (!existsSync(imagePath)) { console.error(`No picture at tools/video/assets/${cfg.image}.jpg`); process.exit(2); }
const imageHash = createHash('sha1').update(readFileSync(imagePath)).digest('hex').slice(0, 12);
const run = (cmd, args, o = {}) => spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...o });
const RATE = { '1080p': 0.1125, '720p': 0.075 };

/* ---------------- what to make ---------------- */
const jobs = [];
for (const p of paragraphs) {
  const audio = join(cache, `${p.key}.json`);
  if (!existsSync(audio)) { console.error(`${p.id}: no narration in the cache yet. Run render.mjs on this script first.`); process.exit(2); }
  // measured exactly as render.mjs measures it (the narration as 48 kHz mono), so both give the paragraph the same slot
  const j = JSON.parse(readFileSync(audio, 'utf8')), mp3 = join(tmp, `${p.key}.mp3`), src = join(tmp, `${p.key}.src.wav`);
  writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
  run('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', '48000', src]);
  const dur = +run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', src]).stdout.trim();
  const slot = slotOf(dur);
  if (slot > 15) { console.error(`${p.id}: ${dur.toFixed(1)} seconds is too long for one clip (14.7 at most). Split the paragraph in the script.`); process.exit(2); }
  const size = p.camera ? cfg.camera_size : cfg.corner_size, take = retake.includes(p.id) ? (cfg.takes?.[p.id] || 0) + 1 : cfg.takes?.[p.id] || 0;
  const key = aivaKey({ imageHash, audioKey: p.key, slot, size, prompt: cfg.prompt, negative: cfg.negative, take });
  jobs.push({ ...p, dur, slot, size, src, key, take, file: join(out, `${key}.mp4`) });
}
const todo = jobs.filter((j) => !existsSync(j.file) && (!only.length || only.includes(j.id)));
const cost = (list) => list.reduce((n, j) => n + j.slot * RATE[j.size], 0);
console.log(`${basename(scriptPath, '.md')}: ${jobs.length} paragraphs, ${jobs.reduce((n, j) => n + j.slot, 0)} seconds of AiVA; ${jobs.filter((j) => existsSync(j.file)).length} clips already made; ${todo.length} to make now for about $${cost(todo).toFixed(2)}`);
if (flag('dry') || !todo.length) { for (const j of jobs) console.log(`  ${j.id.padEnd(6)} ${j.dur.toFixed(2).padStart(5)}s -> ${String(j.slot).padStart(2)}s ${j.size.padEnd(5)} ${existsSync(j.file) ? 'made   ' : todo.includes(j) ? 'to make' : 'skipped'} ${j.text.slice(0, 56)}`); if (retake.length) console.log(`To keep a retake, record it in the scenes file: "aiva": { "takes": { ${retake.map((id) => `"${id}": ${(cfg.takes?.[id] || 0) + 1}`).join(', ')} } }`); process.exit(0); }

/* ---------------- Higgsfield ---------------- */
const API = 'https://api.higgsfield.ai';
// curl with a JSON answer: { code, json }. The proxy adds the Authorization header on the way out.
function call(method, url, body, extra = []) {
  const args = ['-sS', '-m', '90', '-X', method, url, '-H', 'Content-Type: application/json', ...extra, '-w', '\n%{http_code}'];
  if (body) args.push('--data', JSON.stringify(body));
  const r = run('curl', args), lines = (r.stdout || '').split('\n'), code = +lines.pop();
  let json = null; try { json = JSON.parse(lines.join('\n')); } catch (e) {}
  return { code, json, raw: lines.join('\n').slice(0, 300), err: (r.stderr || '').slice(0, 200) };
}
// put a local file where Higgsfield can read it, and return its address
function upload(file, type) {
  const u = call('POST', `${API}/files/generate-upload-url`, { content_type: type });
  if (u.code !== 200 || !u.json?.upload_url) throw new Error(`upload address refused (${u.code}): ${u.raw || u.err}`);
  const headers = Object.entries(u.json.upload_headers || { 'Content-Type': type }).flatMap(([k, v]) => ['-H', `${k}: ${v}`]);
  const put = run('curl', ['-sS', '-m', '300', '-o', '/dev/null', '-w', '%{http_code}', '-X', 'PUT', ...headers, '--upload-file', file, u.json.upload_url]);
  if (put.stdout.trim() !== '200') throw new Error(`upload failed (${put.stdout.trim()}): ${(put.stderr || '').slice(0, 200)}`);
  return u.json.public_url;
}
const imageUrl = upload(imagePath, 'image/jpeg');

async function make(j) {
  // the driving audio: the paragraph's narration, then silence to the end of its slot, so the clip is as long as the slot
  const wav = join(tmp, `${j.key}.wav`);
  const ff = run('ffmpeg', ['-v', 'error', '-y', '-i', j.src, '-af', `apad=whole_dur=${j.slot}`, '-t', String(j.slot), '-ac', '1', '-ar', '48000', wav]);
  if (ff.status !== 0) throw new Error(`ffmpeg: ${(ff.stderr || '').slice(-200)}`);
  // A request that was accepted is remembered, so a run that was interrupted picks it up again instead of paying twice.
  const note = join(tmp, `${j.key}.request.json`), tries = join(tmp, `${j.key}.tries`);
  let sub = existsSync(note) ? { json: JSON.parse(readFileSync(note, 'utf8')) } : null;
  if (!sub) {
    const body = { image_url: imageUrl, end_image_url: imageUrl, audio_url: upload(wav, 'audio/wav'), duration: j.slot, resolution: j.size, prompt: cfg.prompt, negative_prompt: cfg.negative };
    const n = existsSync(tries) ? +readFileSync(tries, 'utf8') || 0 : 0;
    for (let attempt = 0; ; attempt++) {   // a full queue or a busy service is retried; anything else stops this clip
      sub = call('POST', `${API}/${cfg.model}`, body, ['-H', `Idempotency-Key: aiva-${j.key}-${n}`]);
      if (sub.code === 200 && sub.json?.status_url) break;
      if ((sub.code === 429 || sub.code === 503) && attempt < 20) { await sleep(1000 * (sub.json?.detail?.retry_after_seconds || 30)); continue; }
      throw new Error(`not accepted (${sub.code}): ${sub.raw || sub.err}`);
    }
    writeFileSync(note, JSON.stringify({ request_id: sub.json.request_id, status_url: sub.json.status_url }));
    writeFileSync(tries, String(n + 1));
  }
  let delay = 4000, st;
  for (const began = Date.now(); ; ) {
    await sleep(delay + Math.random() * 1500); delay = Math.min(10000, delay + 1500);
    st = call('GET', sub.json.status_url);
    if (['completed', 'failed', 'nsfw', 'canceled'].includes(st.json?.status)) break;
    if (Date.now() - began > 30 * 60 * 1000) throw new Error(`still ${st.json?.status || st.code} after 30 minutes (request ${sub.json.request_id})`);
  }
  if (st.json.status !== 'completed' || !st.json.video?.url) { rmSync(note, { force: true }); throw new Error(`${st.json.status}${st.json.error ? ': ' + JSON.stringify(st.json.error).slice(0, 200) : ''} (request ${sub.json.request_id})`); }
  const part = j.file + '.part', dl = run('curl', ['-sS', '-m', '300', '-o', part, '-w', '%{http_code}', st.json.video.url]);
  if (dl.stdout.trim() !== '200') { rmSync(part, { force: true }); throw new Error(`download failed (${dl.stdout.trim()}): ${(dl.stderr || '').slice(0, 200)}`); }
  const got = +run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', part]).stdout.trim();
  if (!(Math.abs(got - j.slot) < 0.6)) { rmSync(part, { force: true }); rmSync(note, { force: true }); throw new Error(`came back ${got}s long, wanted ${j.slot}s`); }
  renameSync(part, j.file); rmSync(note, { force: true });
  return got;
}

const queue = todo.slice(), failed = []; let spent = 0;
await Promise.all(Array.from({ length: Math.max(1, +opt('workers', 4)) }, async () => {
  for (let j; (j = queue.shift()); ) {
    try { await make(j); spent += j.slot * RATE[j.size]; console.log(`  made   ${j.id.padEnd(6)} ${j.slot}s ${j.size}  ${j.text.slice(0, 50)}`); }
    catch (e) { failed.push(j.id); console.log(`  FAILED ${j.id.padEnd(6)} ${e.message}`); }
  }
}));
console.log(`${todo.length - failed.length} clips made, about $${spent.toFixed(2)}` + (failed.length ? `; ${failed.length} failed: ${failed.join(', ')} (run again to retry them)` : ''));
process.exit(failed.length ? 1 : 0);

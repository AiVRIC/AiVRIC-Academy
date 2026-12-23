// AiVRIC Learning: renders a lesson video from its script.
//   node tools/video/render.mjs content/video/<course>/<nn>-<lesson>.md [options]
// Reads the script (what AiVA says) and its scenes file (what is on screen, and when), has ElevenLabs speak each
// paragraph with character timings, builds one timeline, draws every frame on tools/video/stage.html in Chromium and
// assembles an MP4 with ffmpeg. Also writes captions (WebVTT), chapters and a transcript.
//
// Options
//   --out <dir>       where to write (default video-out/<course>/)
//   --voice <id>      ElevenLabs voice id (or set "voice" in the scenes file)
//   --model <id>      ElevenLabs model (default eleven_v4)
//   --audio <format>  ElevenLabs output format (default mp3_44100_128)
//   --silent          no narration: timings are estimated from word counts (for checking the visuals)
//   --clean           do not burn captions into the picture (the .vtt is always written)
//   --stills          draw one frame per segment instead of the video (fast visual check)
//   --aiva-still      with --silent, in a video with an animated AiVA: use her timing and her on-camera framing, with
//                     her still picture standing in for the clips (a free storyboard of an animated video)
//   --from <s> --to <s>   render only part of the timeline
//   --fps <n>  --workers <n>
// The ElevenLabs key is never read here: requests go through curl, and the environment's proxy adds the key.
// Speech is cached in .video-cache/ by voice, model and text, so a re-render only pays for paragraphs that changed.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { AIVA_DEFAULTS, slotOf, aivaKey, onCamera } from './aiva.mjs';

const here = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const repo = join(here, '..', '..');
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const scriptPath = resolve(argv.find((a) => a.endsWith('.md')) || '');
if (!existsSync(scriptPath)) { console.error('usage: node tools/video/render.mjs content/video/<course>/<nn>-<lesson>.md [--silent] [--stills]'); process.exit(2); }
const name = basename(scriptPath, '.md'), courseDir = basename(dirname(scriptPath));
// a course's defaults (voice, model, pronunciation) live in _course.json beside its scripts; a lesson's scenes file can override them
const lessonScenes = JSON.parse(readFileSync(scriptPath.replace(/\.md$/, '.scenes.json'), 'utf8'));
const courseFile = join(dirname(scriptPath), '_course.json'), courseDefaults = existsSync(courseFile) ? JSON.parse(readFileSync(courseFile, 'utf8')) : {};
const scenes = { ...courseDefaults, ...lessonScenes, say: [...(lessonScenes.say || []), ...(courseDefaults.say || [])] };
const FPS = +opt('fps', 30), WORKERS = +opt('workers', 4), SILENT = flag('silent');
const VOICE = opt('voice', scenes.voice), MODEL = opt('model', scenes.model || 'eleven_v4');
const AUDIO = opt('audio', 'mp3_44100_128');   // mp3_44100_192 needs ElevenLabs' Creator plan or above
const outDir = resolve(opt('out', join(repo, 'video-out', courseDir)));
const work = join(outDir, `.${name}`), cache = join(repo, '.video-cache');
for (const d of [outDir, work, cache]) mkdirSync(d, { recursive: true });
const run = (cmd, args, o = {}) => { const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...o }); if (r.status !== 0) throw new Error(`${cmd} failed: ${(r.stderr || '').slice(-600)}`); return r; };
const probe = (f) => +run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', f]).stdout.trim();

/* ---------------- the script: one section per segment, with what AiVA says ---------------- */
const md = readFileSync(scriptPath, 'utf8');
const lessonPath = (md.match(/\| Lesson \| `([^`]+)` \|/) || [])[1];
const sections = md.split(/\n## /).slice(1).map((raw) => {
  const m = raw.match(/^(\d+)\.\s+(.*?)(?:\s+\((\d+:\d+)\))?\s*\n/);
  if (!m) return null;
  const body = raw.slice(m[0].length).split(/\n---/)[0];
  const said = (body.split(/\*\*AiVA\.\*\*\s*\n/)[1] || '').trim();
  return { n: +m[1], title: m[2].trim(), paras: said.split(/\n\s*\n/).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean) };
}).filter((s) => s && s.paras.length && scenes.segments[s.n] && !scenes.segments[s.n].skip);
// what is sent to the voice: the script's words with the pronunciation fixes applied
const spoken = (t) => (scenes.say || []).reduce((s, [a, b]) => s.split(a).join(b), t);

/* ---------------- narration ---------------- */
function speak(text) {
  const key = createHash('sha1').update(`${VOICE}|${MODEL}|${AUDIO}|${text}`).digest('hex'), f = join(cache, `${key}.json`);
  if (!existsSync(f)) {
    const body = join(work, 'tts-body.json'); writeFileSync(body, JSON.stringify({ text, model_id: MODEL }));
    const r = spawnSync('curl', ['-sS', '-m', '180', '-o', f + '.part', '-w', '%{http_code}', '-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=${AUDIO}`, '-H', 'Content-Type: application/json', '--data', `@${body}`], { encoding: 'utf8' });
    const got = existsSync(f + '.part') ? readFileSync(f + '.part', 'utf8') : '';
    if (r.stdout.trim() !== '200') { rmSync(f + '.part', { force: true }); throw new Error(`ElevenLabs returned ${r.stdout.trim()}: ${got.slice(0, 300)}`); }
    writeFileSync(f, got); rmSync(f + '.part', { force: true });
    process.stdout.write('+');
  } else process.stdout.write('.');
  const j = JSON.parse(readFileSync(f, 'utf8')), mp3 = join(work, `${key}.mp3`), wav = join(work, `${key}.wav`);
  speak.key = key;
  writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
  run('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', '48000', wav]);
  const a = j.alignment || j.normalized_alignment || {};
  return { wav, dur: probe(wav), chars: (a.characters || []).join(''), starts: a.character_start_times_seconds || [], ends: a.character_end_times_seconds || [] };
}
const silence = (sec, f) => { run('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', sec.toFixed(3), f]); return f; };

if (!SILENT && !VOICE) { console.error('No voice: pass --voice <id>, set "voice" in the scenes file, or use --silent.'); process.exit(2); }
process.stdout.write(SILENT ? 'timing (silent) ' : `narration (${MODEL}) `);
const LEAD = scenes.lead == null ? 0.8 : +scenes.lead, GAP = 0.34, HOLD = 0.3, BETWEEN = 0.25, TAIL = 1.4;
// An animated AiVA ("aiva" in the scenes file, clips made by animate.mjs): each paragraph gets a slot of whole seconds,
// because a clip is whole seconds long, and the clips then play back to back. Not in a silent render, which has no narration,
// unless --aiva-still asks for her timing and framing with her still picture. "lead" in the scenes file is the silence
// before her first word (0.8 seconds unless a video's opening needs longer).
const AIVA = scenes.aiva && (!SILENT || flag('aiva-still')) && !flag('no-aiva') ? { ...AIVA_DEFAULTS, ...scenes.aiva } : null;
let t = LEAD; const audio = [[null, LEAD]], segments = [];
for (const s of sections) {
  const seg = { n: s.n, title: s.title, chapter: scenes.segments[s.n].chapter || '', start: t, paras: [] };
  s.paras.forEach((text, i) => {
    const tts = spoken(text);
    const v = SILENT ? { dur: Math.max(1.1, tts.split(/\s+/).length / 2.5), chars: '', starts: [], ends: [] } : speak(tts);
    seg.paras.push({ text, tts, start: t, end: t + v.dur, chars: v.chars, starts: v.starts, ends: v.ends, id: `s${s.n}p${i}`, key: SILENT ? '' : speak.key, slot: slotOf(v.dur), camera: onCamera(scenes.segments[s.n], i) });
    audio.push([v.wav || null, v.dur]); t += v.dur;
    const gap = AIVA ? slotOf(v.dur) - v.dur : i < s.paras.length - 1 ? GAP : HOLD + BETWEEN; audio.push([null, gap]); t += gap;
  });
  seg.end = t - BETWEEN; segments.push(seg);
}
segments[segments.length - 1].last = true;
const DURATION = t + TAIL; audio.push([null, TAIL]);
console.log(` ${segments.length} segments, ${segments.reduce((n, s) => n + s.paras.length, 0)} paragraphs, ${(DURATION / 60).toFixed(2)} min`);

/* ---------------- when things happen ---------------- */
// the moment a paragraph reaches a character offset (0..1 of its text): from the voice's timings when there are any
function at(p, frac) {
  frac = Math.max(0, Math.min(1, frac));
  if (p.starts.length) { const i = Math.min(p.starts.length - 1, Math.round(frac * (p.starts.length - 1))); return p.start + p.starts[i]; }
  return p.start + frac * (p.end - p.start);
}
function phrase(p, words) {
  let i = p.tts.toLowerCase().indexOf(words.toLowerCase()), len = p.tts.length;
  if (i < 0) { i = p.text.toLowerCase().indexOf(words.toLowerCase()); len = p.text.length; }
  if (i < 0) { console.warn(`  cue phrase not found: "${words}"`); return p.start; }
  return at(p, i / Math.max(1, len - 1));
}
// a cue: 2 (paragraph 2 starts), "2$" (it ends), "2+0.5" (halfway), "2:the words" (when those words are said), "start", "end"
function when(seg, cue) {
  if (typeof cue === 'number') return (seg.paras[cue] || seg.paras[seg.paras.length - 1]).start;
  if (cue === 'start') return seg.start; if (cue === 'end') return seg.end;
  const m = String(cue).match(/^(\d+)(?:(\$)|\+([\d.]+)|:(.+))?$/);
  if (!m) { console.warn(`  bad cue "${cue}"`); return seg.start; }
  const p = seg.paras[+m[1]] || seg.paras[seg.paras.length - 1];
  return m[2] ? p.end : m[3] ? p.start + +m[3] * (p.end - p.start) : m[4] ? phrase(p, m[4]) : p.start;
}
const CUES = new Set(['at', 'until', 'title_at', 'count_to', 'dim_at', 'all_at', 'route_at', 'url_at', 'pics_at']);   // the last five are the flagship kit's
const resolveCues = (o, seg) => { if (Array.isArray(o)) o.forEach((x) => resolveCues(x, seg)); else if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (CUES.has(k)) o[k] = +when(seg, o[k]).toFixed(3); else resolveCues(o[k], seg); } };
for (const seg of segments) { seg.scene = structuredClone(scenes.segments[seg.n]); if (seg.scene.at == null) seg.scene.at = 'start'; resolveCues(seg.scene, seg); }

/* ---------------- captions, chapters, transcript ---------------- */
const captions = [];
for (const seg of segments) for (const p of seg.paras) {
  const chunks = [];
  for (const sentence of p.text.split(/(?<=[.?!])\s+/)) {
    let rest = sentence;
    while (rest.length > 88) {                                   // break long sentences at a comma or a space near the middle
      const mid = rest.length / 2; let cut = -1;
      for (const m of rest.matchAll(/[,;:]\s/g)) if (cut < 0 || Math.abs(m.index - mid) < Math.abs(cut - mid)) cut = m.index + 1;
      if (cut < 20 || cut > rest.length - 20) cut = rest.lastIndexOf(' ', Math.min(rest.length - 1, Math.round(mid) + 10));
      chunks.push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim();
    }
    if (rest) chunks.push(rest);
  }
  // each caption starts when its first words are spoken: find them in the text that was sent to the voice
  let off = 0, cursor = 0; const total = chunks.reduce((n, c) => n + c.length, 0) || 1;
  const begins = chunks.map((c) => {
    const said = spoken(c), i = p.tts.indexOf(said.slice(0, 14), cursor), frac = off / total; off += c.length;
    if (i < 0) return at(p, frac);
    cursor = i + said.length; return at(p, i / Math.max(1, p.tts.length - 1));
  });
  chunks.forEach((c, i) => { const a = begins[i], b = i === chunks.length - 1 ? p.end + 0.12 : begins[i + 1]; captions.push({ start: +a.toFixed(3), end: +Math.max(a + 0.6, b).toFixed(3), text: c }); });
}
for (let i = 0; i < captions.length - 1; i++) if (captions[i].end > captions[i + 1].start) captions[i].end = captions[i + 1].start;
const stamp = (s) => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, x = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`; };
writeFileSync(join(outDir, `${name}.vtt`), 'WEBVTT\n\n' + captions.map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n'));
const chapters = segments.filter((s) => s.chapter).map((s) => ({ start: +s.start.toFixed(2), title: s.chapter }));
writeFileSync(join(outDir, `${name}.chapters.json`), JSON.stringify({ duration: +DURATION.toFixed(2), chapters }, null, 2) + '\n');
writeFileSync(join(outDir, `${name}.txt`), segments.map((s) => `${s.chapter || s.title}\n\n${s.paras.map((p) => p.text).join('\n\n')}`).join('\n\n\n') + '\n');

/* ---------------- the audio track and the voice level per frame ---------------- */
const narration = join(work, 'narration.wav');
{
  const list = audio.map(([wav, dur], i) => `file '${wav || silence(dur, join(work, `gap-${i}.wav`))}'`).join('\n');
  writeFileSync(join(work, 'audio.txt'), list + '\n');
  run('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(work, 'audio.txt'), '-ar', '48000', '-ac', '1', ...(SILENT ? [] : ['-af', 'loudnorm=I=-16:TP=-1.5:LRA=11']), narration]);
}
const frames = Math.ceil(DURATION * FPS), level = new Array(frames).fill(0);
if (SILENT) { for (const seg of segments) for (const p of seg.paras) for (let f = Math.round(p.start * FPS); f < Math.round(p.end * FPS) && f < frames; f++) level[f] = +(0.45 + 0.4 * Math.abs(Math.sin(f / 3.1)) * Math.abs(Math.sin(f / 11))).toFixed(2); }
else {
  const pcm = spawnSync('ffmpeg', ['-v', 'error', '-i', narration, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], { maxBuffer: 1 << 30 }).stdout;
  const x = new Float32Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 4)), per = 8000 / FPS, rms = [];
  for (let f = 0; f < frames; f++) { let s = 0, n = 0; for (let i = Math.floor(f * per); i < Math.floor((f + 1) * per) && i < x.length; i++) { s += x[i] * x[i]; n++; } rms.push(n ? Math.sqrt(s / n) : 0); }
  const top = rms.slice().sort((a, b) => a - b)[Math.floor(rms.length * 0.97)] || 1; let prev = 0;
  for (let f = 0; f < frames; f++) { const v = Math.min(1, rms[f] / top); prev = v > prev ? prev + (v - prev) * 0.7 : prev + (v - prev) * 0.3; level[f] = +prev.toFixed(2); }
}

/* ---------------- the stage ---------------- */
const dataUri = (p, mime) => `data:${mime};base64,${readFileSync(p).toString('base64')}`;
const lessonHtml = lessonPath && existsSync(join(repo, lessonPath)) ? readFileSync(join(repo, lessonPath), 'utf8') : '';
const stills = {};
for (const seg of segments) if (seg.scene.image) stills[seg.scene.image] = dataUri(join(repo, 'assets/learn/stills', `${seg.scene.image}.jpg`), 'image/jpeg');
const DATA = {
  fps: FPS, duration: DURATION, course: scenes.course, lessonLabel: scenes.lessonLabel, burnCaptions: !flag('clean'),
  logo: readFileSync(join(repo, 'assets/brand/aivric-horizontal-reversed.svg'), 'utf8').replace(/<\?xml[^>]*>/, ''),
  portrait: dataUri(join(here, 'assets/aiva-portrait.jpg'), 'image/jpeg'), stills,
  figures: [...lessonHtml.matchAll(/<svg[\s\S]*?<\/svg>/g)].map((m) => m[0]),
  segments: segments.map((s) => ({ n: s.n, chapter: s.chapter, start: +s.start.toFixed(3), end: +s.end.toFixed(3), last: !!s.last, scene: s.scene })),
  captions, level,
};
// A lab's video names its lab ("lab" in the scenes file): the board template draws that lab's situation board with the
// lab's own code and styles, so the video and the lab cannot drift apart.
let boardKit = '';
if (scenes.lab) {
  const labFile = join(repo, 'content/labs', scenes.lab, 'lab.json');
  if (!existsSync(labFile)) { console.error(`No lab at content/labs/${scenes.lab}/lab.json`); process.exit(2); }
  DATA.board = JSON.parse(readFileSync(labFile, 'utf8')).board || null;
  const css = readFileSync(join(repo, 'assets/learn/labs.css'), 'utf8').split('\n').filter((l) => /^\.lb[\s.{-]/.test(l))
    .join('\n').replace(/var\(--sx-ui\)/g, 'var(--ui)').replace(/animation:[^;}]*;?/g, '').replace(/min-width:[^;}]*;?/g, '');
  boardKit = `<style>${css}</style><script>${readFileSync(join(repo, 'assets/learn/lab-board.js'), 'utf8').replace(/<\/script/g, '<\\/script')}</script>`;
}
// A video can ask for a kit of extra scene templates ("kit": "flagship" in its scenes file): tools/video/kits/<kit>.html
// is added to the stage, and tools/video/kits/<kit>.mjs gives it what it draws from (for the flagship kit: the catalog's
// own numbers, schools and paths, the published covers and the badge artwork). Videos that name no kit get neither.
if (scenes.kit) {
  if (!/^[a-z0-9-]+$/.test(scenes.kit) || !existsSync(join(here, 'kits', `${scenes.kit}.html`))) { console.error(`No kit at tools/video/kits/${scenes.kit}.html`); process.exit(2); }
  const dataFile = join(here, 'kits', `${scenes.kit}.mjs`);
  if (existsSync(dataFile)) { const kit = await (await import(pathToFileURL(dataFile).href)).default({ repo, work, run, scenes }); DATA.kit = kit.data; boardKit += kit.head || ''; }
  boardKit += readFileSync(join(here, 'kits', `${scenes.kit}.html`), 'utf8');
  if (scenes.brand) DATA.kitBrand = scenes.brand;   // the word beside the logo, top left ("Learning" unless the video says otherwise)
}
/* ---------------- an animated AiVA: her clips as one picture per frame ---------------- */
if (AIVA) {
  const imagePath = join(here, 'assets', `${AIVA.image}.jpg`), imageHash = createHash('sha1').update(readFileSync(imagePath)).digest('hex').slice(0, 12);
  const clips = [], missing = [];
  for (const seg of segments) for (const p of seg.paras) {
    const size = p.camera ? AIVA.camera_size : AIVA.corner_size;
    const key = aivaKey({ imageHash, audioKey: p.key, slot: p.slot, size, prompt: AIVA.prompt, negative: AIVA.negative, take: AIVA.takes?.[p.id] || 0 });
    const file = join(cache, 'aiva', `${key}.mp4`), dir = join(work, 'aiva', key);
    let n = 0;
    if (existsSync(file)) {
      n = p.slot * FPS;
      if (!existsSync(join(dir, `${String(n).padStart(5, '0')}.jpg`))) {   // not unpacked yet for this frame rate
        rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
        run('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', `fps=${FPS},scale=${p.camera ? '1920:1080' : '1280:720'}`, '-frames:v', String(n), '-q:v', '3', join(dir, '%05d.jpg')]);
        while (n > 0 && !existsSync(join(dir, `${String(n).padStart(5, '0')}.jpg`))) n--;   // a clip a frame or two short ends on its last picture
      }
    } else missing.push(p.id);
    clips.push({ start: +p.start.toFixed(3), end: +(p.start + p.slot).toFixed(3), n, dir: `aiva/${key}` });
  }
  if (missing.length && !SILENT) console.warn(`  no AiVA clip yet for ${missing.join(', ')}: her still picture stands in (run tools/video/animate.mjs)`);
  // when she is on camera: a whole segment, or a segment's first paragraphs; neighbouring stretches join up
  const cam = [];
  for (const seg of segments) {
    const c = scenes.segments[seg.n].camera; if (c !== true && typeof c !== 'number') continue;
    const to = c === true ? seg.end : (seg.paras[c] || seg.paras[seg.paras.length - 1]).start;
    if (c !== true) seg.camUntil = +to.toFixed(3);
    const from = seg === segments[0] ? 0 : seg.start - 0.3, last = cam[cam.length - 1];
    if (last && from - last.to < 0.6) last.to = +to.toFixed(3); else cam.push({ from: +from.toFixed(3), to: +to.toFixed(3) });
  }
  if (cam.length && segments[segments.length - 1].end - cam[cam.length - 1].to < 0.3) cam[cam.length - 1].to = DURATION + 1;   // on camera to the last frame
  DATA.aiva = { still: dataUri(imagePath, 'image/jpeg'), head: AIVA.head, clips, cam };
  DATA.segments.forEach((d, i) => { if (segments[i].camUntil != null) d.camUntil = segments[i].camUntil; });
}

const stagePath = join(work, 'stage.html');
writeFileSync(stagePath, readFileSync(join(here, 'stage.html'), 'utf8').replace('<!--DATA-->', () => `${boardKit}<script>window.DATA = ${JSON.stringify(DATA).replace(/</g, '\\u003c')};</script>`));

/* ---------------- frames ---------------- */
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const open = async () => { const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 }); page.on('pageerror', (e) => { console.error('stage error:', e.message); process.exitCode = 1; }); await page.goto(pathToFileURL(stagePath).href); await page.evaluate(() => window.ready); return page; };

if (flag('stills')) {
  const page = await open();
  for (const s of segments) {
    for (const [tag, time] of [['mid', s.start + (s.end - s.start) * 0.55], ['end', s.end - 0.25]]) {
      await page.evaluate((x) => window.seek(x), time);
      await page.screenshot({ path: join(outDir, `${name}.still-${String(s.n).padStart(2, '0')}-${tag}.jpg`), type: 'jpeg', quality: 88 });
    }
  }
  await browser.close(); console.log(`stills in ${outDir}`); process.exit(process.exitCode || 0);
}

const f0 = Math.max(0, Math.round(+opt('from', 0) * FPS)), f1 = Math.min(frames, Math.round(+opt('to', DURATION) * FPS));
const per = Math.ceil((f1 - f0) / WORKERS), parts = [], began = Date.now(); let done = 0;
await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
  const a = f0 + w * per, b = Math.min(f1, a + per); if (a >= b) return;
  const part = join(work, `part-${w}.mp4`); parts[w] = part;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', String(FPS), part], { stdio: ['pipe', 'inherit', 'inherit'] });
  const page = await open();
  for (let f = a; f < b; f++) {
    await page.evaluate((x) => window.seek(x), f / FPS);
    const shot = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(shot)) await once(ff.stdin, 'drain');
    if (++done % 600 === 0) process.stdout.write(`\r  frames ${done}/${f1 - f0}  (${Math.round((Date.now() - began) / 1000)}s)`);
  }
  ff.stdin.end(); await once(ff, 'close'); await page.close();
}));
await browser.close();
console.log(`\r  frames ${done}/${f1 - f0}  (${Math.round((Date.now() - began) / 1000)}s)`);

/* ---------------- assemble ---------------- */
writeFileSync(join(work, 'parts.txt'), parts.filter(Boolean).map((p) => `file '${p}'`).join('\n') + '\n');
const out = join(outDir, `${name}${SILENT ? '.silent' : ''}.mp4`);
run('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(work, 'parts.txt'), '-ss', (f0 / FPS).toFixed(3), '-t', ((f1 - f0) / FPS).toFixed(3), '-i', narration,
  '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', out]);
run('ffmpeg', ['-v', 'error', '-y', '-ss', String(Math.max(0, (segments[1] ? segments[1].end : 3) - f0 / FPS - 0.5)), '-i', out, '-frames:v', '1', '-q:v', '3', join(outDir, `${name}.poster.jpg`)]);
console.log(`${out}  ${(probe(out) / 60).toFixed(2)} min`);

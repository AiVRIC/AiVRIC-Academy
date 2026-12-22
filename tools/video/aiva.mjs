// AiVRIC Learning: what render.mjs and animate.mjs both need to know about an animated AiVA.
// A video asks for one in its scenes file: "aiva": { "image": "aiva-cover-1" }. See tools/video/README.md.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';

export const AIVA_DEFAULTS = {
  model: 'wan/v2.7/image-to-video',      // takes a first frame, a last frame and driving audio
  image: 'aiva-cover-1',                 // tools/video/assets/<image>.jpg, 16:9: the frame every clip starts and ends on
  camera_size: '1080p',                  // paragraphs AiVA speaks on camera
  corner_size: '720p',                   // the rest, where only her head shows in the corner
  head: { cx: 0.719, cy: 0.232, size: 0.41 },   // where her head is in the picture: centre as fractions of width and height, size as a fraction of the height
  prompt: 'The woman speaks directly to the camera in a warm, confident, professional manner. Her lips move in sync with the speech. Natural blinking, small head movements and subtle hand gestures. The camera is locked off and the background does not move.',
  negative: 'camera movement, zoom, cuts, on-screen text, subtitles, extra people, distorted or morphing face',
  takes: {},                             // { "s3p1": 1 }: use a retake of that paragraph (animate.mjs --retake)
};

// A paragraph's slot in an animated video: its narration, a short breath, rounded up to whole seconds (a clip is whole
// seconds long). The pause after a paragraph is therefore between 0.3 and 1.3 seconds.
export const slotOf = (dur) => Math.max(2, Math.ceil(dur + 0.3));

export const aivaKey = ({ imageHash, audioKey, slot, size, prompt, negative, take }) =>
  createHash('sha1').update([AIVA_DEFAULTS.model, imageHash, audioKey, slot, size, prompt, negative, take || 0].join('|')).digest('hex');

// The script as render.mjs reads it: the scenes (with the course defaults) and every spoken paragraph in order, each
// with the key its narration is cached under and whether AiVA speaks it on camera.
export function loadScript(scriptPath, repo, { voice, model, audio = 'mp3_44100_128' } = {}) {
  const lessonScenes = JSON.parse(readFileSync(scriptPath.replace(/\.md$/, '.scenes.json'), 'utf8'));
  const courseFile = join(dirname(scriptPath), '_course.json'), courseDefaults = existsSync(courseFile) ? JSON.parse(readFileSync(courseFile, 'utf8')) : {};
  const scenes = { ...courseDefaults, ...lessonScenes, say: [...(lessonScenes.say || []), ...(courseDefaults.say || [])] };
  const VOICE = voice || scenes.voice, MODEL = model || scenes.model || 'eleven_v4';
  const spoken = (t) => (scenes.say || []).reduce((s, [a, b]) => s.split(a).join(b), t);
  const md = readFileSync(scriptPath, 'utf8'), paragraphs = [];
  for (const raw of md.split(/\n## /).slice(1)) {
    const m = raw.match(/^(\d+)\.\s+(.*?)(?:\s+\((\d+:\d+)\))?\s*\n/);
    if (!m) continue;
    const seg = scenes.segments[+m[1]]; if (!seg || seg.skip) continue;
    const said = (raw.slice(m[0].length).split(/\n---/)[0].split(/\*\*AiVA\.\*\*\s*\n/)[1] || '').trim();
    said.split(/\n\s*\n/).map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean).forEach((text, i) => {
      const tts = spoken(text);
      paragraphs.push({ id: `s${m[1]}p${i}`, seg: +m[1], i, text, tts, camera: onCamera(seg, i),
        key: createHash('sha1').update(`${VOICE}|${MODEL}|${audio}|${tts}`).digest('hex') });
    });
  }
  return { scenes, paragraphs };
}

// "camera": true puts AiVA on camera for the whole segment; "camera": 1 only for the paragraphs before paragraph 1.
export const onCamera = (seg, i) => seg.camera === true || (typeof seg.camera === 'number' && i < seg.camera);

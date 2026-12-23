// AiVRIC Learning: what the flagship kit (flagship.html) draws from. render.mjs calls this for a video whose scenes
// file says "kit": "flagship", and puts the result in DATA.kit. Everything here is read from the repository at render
// time, so the numbers, names and pictures on screen are the site's own and cannot drift from it:
//   counts    live courses, their lessons, lessons with a published video, paths, labs, badges, levels
//   schools   the three schools that hold courses: name, tone and the short names of their live courses
//   paths     every path by role, with the short names of its courses
//   covers    the published course covers (assets/learn/video/<course>/cover.jpg) and the lab previews
//             (assets/learn/previews/lab-<lab>.jpg), scaled down into the render's work folder
//   mark      the AiVRIC logo, for the title sequence
// The badge artwork is the site's own code (assets/learn/badges.js), added to the stage as it is.
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

export default function flagship({ repo, work, run }) {
  const json = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
  const catalog = json('content/catalog.json'), published = json('content/video/published.json').videos || {};
  const live = Object.entries(catalog.courses).filter(([, c]) => c.status === 'live').map(([slug, c]) => ({ slug, school: c.school, ...json(`content/${c.school}/${slug}/course.json`) }));
  const bySlug = Object.fromEntries(live.map((c) => [c.slug, c])), short = (slug, title) => (bySlug[slug] && (bySlug[slug].short || bySlug[slug].title)) || title;
  const lessons = live.flatMap((c) => (c.lessons || []).map((l) => `${c.slug}/${l.slug}`));
  const labs = (catalog.labs || []).map((slug) => json(`content/labs/${slug}/lab.json`));
  const dir = join(work, 'kit'); mkdirSync(dir, { recursive: true });
  const small = (src, name, w, h) => { run('ffmpeg', ['-v', 'error', '-y', '-i', join(repo, src), '-vf', `scale=${w}:${h}`, '-q:v', '3', join(dir, name)]); return `kit/${name}`; };
  const covers = [
    ...live.filter((c) => existsSync(join(repo, `assets/learn/video/${c.slug}/cover.jpg`))).map((c) => ({ kind: 'course', school: c.school, title: c.short || c.title, src: small(`assets/learn/video/${c.slug}/cover.jpg`, `course-${c.slug}.jpg`, 800, 450) })),
    ...labs.filter((l) => existsSync(join(repo, `assets/learn/previews/lab-${l.slug}.jpg`))).map((l) => ({ kind: 'lab', title: l.title, src: small(`assets/learn/previews/lab-${l.slug}.jpg`, `lab-${l.slug}.jpg`, 800, 500) })),
  ];
  const badges = readFileSync(join(repo, 'assets/learn/badges.js'), 'utf8');
  return {
    head: `<script>${badges.replace(/<\/script/g, '<\\/script')}</script>`,
    data: {
      counts: { courses: live.length, lessons: lessons.length, videos: lessons.filter((k) => published[k]).length, paths: catalog.paths.length, labs: labs.length },
      schools: catalog.schools.filter((s) => (s.courses || []).length).map((s) => ({ key: s.key, name: s.name, tone: s.tone, courses: s.courses.filter((k) => bySlug[k]).map((k) => short(k)) })),
      paths: catalog.paths.map((p) => ({ role: p.role, steps: p.steps.map(([title, slug]) => short(slug, title)) })),
      labs: labs.map((l) => ({ slug: l.slug, title: l.title, eyebrow: l.eyebrow })),
      covers,
      mark: readFileSync(join(repo, 'assets/brand/aivric-horizontal-reversed.svg'), 'utf8').replace(/<\?xml[^>]*>/, ''),
    },
  };
}

// AiVRIC Learning: writes the sign-in log for the first challenge of the capture-the-flag lab
// (content/labs/ctf-five-flags/logs.json). The night is generated from a fixed seed, so running this again gives the
// same file; change the story below, re-run, then run tools/review-labs.mjs, which re-derives the answer from the
// lines and checks it against content/labs/ctf-five-flags/solutions.json.
//   node tools/ctf-logs.mjs
// Everything here is invented. Addresses outside the company come from the ranges reserved for documentation
// (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24), so none of them belongs to anyone.
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';

const repo = join(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
let seed = 20260309;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (a) => a[Math.floor(rnd() * a.length)];
const pad = (n) => String(n).padStart(2, '0');
const clock = (s) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
const at = (h, m, s = 0) => h * 3600 + m * 60 + s;

const STAFF = ['hlindqvist', 'creyes', 'sortiz', 'ibrandt', 'nadeyemi', 'pnair', 'tnowak', 'lhaddad', 'dmercer', 'mtanaka', 'jalvarez', 'rbaptiste', 'kchowdhury', 'adelacroix', 'eeriksen',
  'bfontaine', 'ggallo', 'shoang', 'oivanov', 'pjensen', 'mkowalski', 'alarsen', 'vmoreau', 'nnakamura', 'dokafor', 'fpetrov', 'squinn', 'trahman', 'jsolberg', 'ytakeda', 'cuzun', 'wvance'];
const SERVICE = ['svc-edi-sync', 'svc-label-print', 'svc-report-export', 'svc-rate-feed'];
const HOME = { svc: '10.20.8.14', labels: '10.20.8.22', reports: '10.20.8.31', rates: '10.20.8.40' };
const OFFICE = (u) => `10.20.${4 + (STAFF.indexOf(u) % 3)}.${20 + STAFF.indexOf(u)}`;
const REMOTE = { hlindqvist: '198.51.100.140', vmoreau: '192.0.2.201', ytakeda: '198.51.100.9' };   // people who sign in from home
const ATTACKER = '203.0.113.58', NOISY = '198.51.100.23', SMALL = '192.0.2.77';

const lines = [];
const add = (t, ev, kv) => lines.push({ t, text: `${ev.padEnd(12)} ${Object.entries(kv).map(([k, v]) => `${k}=${v}`).join(' ')}` });

// the night's ordinary traffic: a quiet platform between midnight and six
for (let t = at(0, 0, 20); t < at(6, 0); t += 300) add(t + int(0, 8), 'health.check', { src: '10.20.0.5', target: 'platform', status: 200 });
for (let t = at(0, 4, 11); t < at(6, 0); t += 900) add(t + int(0, 5), 'api.call', { user: 'svc-edi-sync', src: HOME.svc, action: 'manifest.read', rows: int(40, 310) });
for (let t = at(0, 30, 2); t < at(6, 0); t += 3600) add(t + int(0, 4), 'signin.ok', { user: 'svc-edi-sync', src: HOME.svc, mfa: 'exempt', app: 'api' });
for (let t = at(0, 12, 40); t < at(6, 0); t += 1800) add(t + int(0, 9), 'api.call', { user: 'svc-rate-feed', src: HOME.rates, action: 'rates.refresh', rows: int(900, 1400) });
for (let t = at(1, 0, 5); t < at(6, 0); t += 7200) add(t, 'signin.ok', { user: 'svc-rate-feed', src: HOME.rates, mfa: 'exempt', app: 'api' });
add(at(2, 0, 3), 'signin.ok', { user: 'svc-report-export', src: HOME.reports, mfa: 'exempt', app: 'api' });
add(at(2, 0, 41), 'api.call', { user: 'svc-report-export', src: HOME.reports, action: 'report.nightly', rows: 18240 });
add(at(4, 30, 2), 'signin.ok', { user: 'svc-label-print', src: HOME.labels, mfa: 'exempt', app: 'api' });
for (let t = at(4, 31, 0); t < at(6, 0); t += 420) add(t + int(0, 20), 'api.call', { user: 'svc-label-print', src: HOME.labels, action: 'label.batch', rows: int(120, 480) });

// night-shift and early staff: a sign-in with a second factor, then some activity and token refreshes
const shift = ['mtanaka', 'jalvarez', 'rbaptiste', 'kchowdhury', 'shoang', 'oivanov', 'fpetrov', 'trahman', 'cuzun', 'wvance', 'eeriksen', 'ggallo'];
shift.forEach((u, i) => {
  const src = REMOTE[u] || OFFICE(u), start = at(0, 6 + i * 23, int(0, 50));
  add(start, 'signin.ok', { user: u, src, mfa: 'passed', app: 'platform' });
  for (let k = 1; k <= int(2, 4); k++) add(start + k * int(1500, 2600), 'token.refresh', { user: u, src });
  for (let k = 0; k < int(4, 7); k++) add(start + int(200, 12000), 'api.call', { user: u, src, action: pick(['shipment.search', 'shipment.update', 'manifest.read', 'booking.read']), rows: int(1, 60) });
});
// people at home, from their usual addresses
for (const u of Object.keys(REMOTE)) {
  const start = at(int(4, 5), int(0, 50), int(0, 59));
  add(start, 'signin.ok', { user: u, src: REMOTE[u], mfa: 'passed', app: 'platform' });
  add(start + int(300, 900), 'api.call', { user: u, src: REMOTE[u], action: 'booking.read', rows: int(1, 30) });
}
// a typo: two wrong passwords, then in
add(at(5, 12, 8), 'signin.fail', { user: 'creyes', src: OFFICE('creyes'), reason: 'bad_password' });
add(at(5, 12, 31), 'signin.fail', { user: 'creyes', src: OFFICE('creyes'), reason: 'bad_password' });
add(at(5, 13, 2), 'signin.ok', { user: 'creyes', src: OFFICE('creyes'), mfa: 'passed', app: 'platform' });
// an expired password on the way in
add(at(5, 41, 17), 'signin.fail', { user: 'pjensen', src: OFFICE('pjensen'), reason: 'password_expired' });
add(at(5, 44, 50), 'signin.ok', { user: 'pjensen', src: OFFICE('pjensen'), mfa: 'passed', app: 'platform' });

// decoy one: someone hammering a single account until it locks. Loud, and it gets nowhere.
for (let k = 0; k < 14; k++) add(at(1, 2, 10) + k * int(9, 16) + k * 4, 'signin.fail', { user: 'dokafor', src: NOISY, reason: 'bad_password' });
add(at(1, 6, 44), 'account.lock', { user: 'dokafor', src: NOISY, reason: 'too_many_failures' });
for (let k = 0; k < 6; k++) add(at(1, 7, 30) + k * 25, 'signin.fail', { user: 'dokafor', src: NOISY, reason: 'account_locked' });
// decoy two: a short spray that fails and gives up
['admin', 'hlindqvist', 'support', 'svc-label-print', 'pnair', 'billing'].forEach((u, k) => add(at(0, 48, 5) + k * int(40, 75), 'signin.fail', { user: u, src: SMALL, reason: STAFF.includes(u) || SERVICE.includes(u) ? 'bad_password' : 'unknown_user' }));

// the intrusion: one address, one guess per account, a few minutes apart, so no account ever locks...
const targets = ['nadeyemi', 'svc-rate-feed', 'tnowak', 'lhaddad', 'administrator', 'dmercer', 'adelacroix', 'svc-report-export', 'bfontaine', 'mkowalski', 'alarsen', 'helpdesk', 'nnakamura', 'squinn',
  'svc-label-print', 'jsolberg', 'sortiz', 'ibrandt', 'hlindqvist', 'creyes', 'pnair', 'svc-edi-sync', 'vmoreau', 'ytakeda', 'mtanaka', 'ggallo'];
let t = at(1, 38, 12);
targets.forEach((u) => {
  add(t, 'signin.fail', { user: u, src: ATTACKER, reason: STAFF.includes(u) || SERVICE.includes(u) ? 'bad_password' : 'unknown_user' });
  t += int(150, 290);
});
// ...then a second pass with another guess, and the integration account, which has no second factor, gives way
t = at(3, 31, 40);
['svc-rate-feed', 'svc-report-export', 'svc-label-print'].forEach((u) => { add(t, 'signin.fail', { user: u, src: ATTACKER, reason: 'bad_password' }); t += int(200, 320); });
add(at(3, 47, 12), 'signin.ok', { user: 'svc-edi-sync', src: ATTACKER, mfa: 'exempt', app: 'api' });
add(at(3, 49, 3), 'api.call', { user: 'svc-edi-sync', src: ATTACKER, action: 'manifest.read', rows: 12 });
add(at(3, 51, 26), 'api.call', { user: 'svc-edi-sync', src: ATTACKER, action: 'manifest.export', rows: 4100 });
add(at(3, 54, 9), 'api.call', { user: 'svc-edi-sync', src: ATTACKER, action: 'manifest.export', rows: 4100 });
add(at(3, 58, 47), 'api.call', { user: 'svc-edi-sync', src: ATTACKER, action: 'manifest.export', rows: 3875 });
add(at(4, 2, 30), 'token.refresh', { user: 'svc-edi-sync', src: ATTACKER });

lines.sort((a, b) => a.t - b.t);
const out = lines.filter((l) => l.t < at(6, 0)).map((l) => `${clock(l.t)}  ${l.text}`);
writeFileSync(join(repo, 'content/labs/ctf-five-flags/logs.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`wrote ${out.length} log lines -> content/labs/ctf-five-flags/logs.json`);

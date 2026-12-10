// AiVRIC Learning: make a stylesheet theme-aware by swapping its fixed dark-theme colours for variables.
// The site was designed dark; light mode (assets/learn/theme.css) works by changing these variables:
//   rgba(255,255,255,a)  panels, washes, borders drawn in white  → rgba(var(--lx-fg), a)
//   rgba(175,178,206,a)  the blue-grey hairlines                   → rgba(var(--lx-mute), a)
//   rgba(5,12,24,a), rgba(8,16,32,a)  translucent navy               → rgba(var(--lx-bg-rgb), a)
//   navy hexes in backgrounds, rings and borders                 → var(--sx-bg) / var(--lx-surface) / var(--lx-surface-2)
//   light text hexes in `color:`                                  → var(--sx-ink…) / var(--lx-strong) / text shades
//   accent fills used as text, color: var(--sx-cyan|green|amber|violet) → var(--lx-…-ink)
// Text set in navy on bright buttons (color: #04101f / #050c18) is left alone: it stays dark in both themes.
//   node tools/theme-tokens.mjs <file.css> …   (rewrites in place; tools/vendor.mjs applies it to the kit too)
import { readFileSync, writeFileSync } from 'node:fs';

const BG = { '#050c18': 'var(--sx-bg)', '#071327': 'var(--sx-bg-2)' };
const SURFACE = ['#0a1428', '#0a1530', '#0b1730', '#070f20', '#0f1b33', '#0d1d3a'];
const SURFACE_2 = ['#13284a', '#1d3a66', '#1d3258', '#16345e'];
const INK = { '#eef2f8': 'var(--sx-ink)', '#b6bfce': 'var(--sx-ink-2)', '#7f8a9d': 'var(--sx-ink-3)', '#fff': 'var(--lx-strong)', '#ffffff': 'var(--lx-strong)',
  '#c9d2e0': 'var(--lx-lede)', '#c7d0de': 'var(--lx-lede)', '#6e7a8e': 'var(--sx-ink-3)', '#7ce8ff': 'var(--sx-cyan-2)', '#00d1ff': 'var(--lx-cyan-ink)',
  '#ff8a8a': 'var(--lx-danger)', '#ff9b9b': 'var(--lx-danger)', '#ffd772': 'var(--lx-gold-ink)', '#ffdca6': 'var(--lx-warn-ink)', '#ff9f5a': 'var(--lx-flame)' };

export function tokenize(css) {
  let out = css
    .replace(/rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*([0-9.]+)\s*\)/g, 'rgba(var(--lx-fg), $1)')
    .replace(/rgba\(\s*175\s*,\s*178\s*,\s*206\s*,\s*([0-9.]+)\s*\)/g, 'rgba(var(--lx-mute), $1)')
    .replace(/rgba\(\s*(?:5\s*,\s*12\s*,\s*24|8\s*,\s*16\s*,\s*32)\s*,\s*([0-9.]+)\s*\)/g, 'rgba(var(--lx-bg-rgb), $1)');
  // declaration by declaration: colours in `color:` are text, everything else is surface
  out = out.replace(/([{;]\s*)([a-z-]+)(\s*:\s*)([^;{}]+)/g, (m, pre, prop, colon, val) => {
    if (prop.startsWith('--')) return m;
    if (prop === 'color') return pre + prop + colon + val
      .replace(/#(?:eef2f8|b6bfce|7f8a9d|ffffff|fff|c9d2e0|c7d0de|6e7a8e|7ce8ff|00d1ff|ff8a8a|ff9b9b|ffd772|ffdca6|ff9f5a)\b/gi, (h) => INK[h.toLowerCase()])
      // accent fills used as text get a text shade that light mode can deepen
      .replace(/var\(--sx-(cyan|green|amber|violet)\)/g, 'var(--lx-$1-ink)');
    if (!/^(background|background-color|background-image|box-shadow|border|border-[a-z-]+|outline|outline-color|fill|stroke)$/.test(prop)) return m;
    return pre + prop + colon + val.replace(/#[0-9a-f]{6}\b/gi, (h) => {
      const k = h.toLowerCase();
      if (BG[k]) return BG[k];
      if (SURFACE.includes(k)) return 'var(--lx-surface)';
      if (SURFACE_2.includes(k)) return 'var(--lx-surface-2)';
      return h;
    });
  });
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const f of process.argv.slice(2)) {
    const before = readFileSync(f, 'utf8'), after = tokenize(before);
    writeFileSync(f, after);
    const n = (before.match(/rgba\(|#[0-9a-f]{3,8}\b/gi) || []).length - (after.match(/rgba\((?!var)|#[0-9a-f]{3,8}\b/gi) || []).length;
    console.log(`${f}: ${n} colours now follow the theme`);
  }
}

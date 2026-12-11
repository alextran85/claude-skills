#!/usr/bin/env node
// slop_scan.mjs: zero-dependency scan of frontend source for the anti-slop ban list.
// Usage: node slop_scan.mjs <dir-or-file> [more...]
// Exit code 1 when any FAIL is found. Silence one line with a comment containing `slop-ignore:<rule-id>`.
// Rule ideas adapted from impeccable (pbakaus, Apache-2.0), taste-skill (MIT), @hewarsaber's list,
// Emil Kowalski's skills (MIT) and make-interfaces-feel-better (MIT). Changed from the originals: rules
// rewritten as regex checks. Licenses in ../THIRD_PARTY_LICENSES.md. This is a regex pass, not a renderer:
// it catches what is written in the code; judge the rendered page with the browser loop.

import fs from 'node:fs';
import path from 'node:path';

const EXT = new Set(['.tsx', '.jsx', '.ts', '.js', '.mjs', '.html', '.htm', '.css', '.scss', '.vue', '.svelte', '.astro', '.mdx']);
const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', '.turbo', 'coverage', 'ui-review', '.cache']);

const BUZZ = ['delve', 'elevate', 'unlock', 'unleash', 'empower', 'supercharge', 'seamless', 'seamlessly', 'effortless', 'effortlessly',
  'cutting-edge', 'revolutionary', 'transformative', 'next-level', 'world-class', 'best-in-class', 'game-changer',
  'state-of-the-art', 'leverage', 'robust', 'streamline', 'synergy', 'reimagine', 'unparalleled', 'next-generation', 'enterprise-grade'];
const STOCK = ["in today's fast-paced world", 'unlock the power of', 'say goodbye to', 'join thousands of',
  'trusted by teams worldwide', "it's not just", 'ready to transform your', 'whether you\'re a'];
const CAST_HARD = ['Sarah Chen', 'Marcus Chen'];
const CAST_SOFT = ['Priya', 'Okafor', 'Acme', 'Northwind', 'Kestrel', 'Halcyon', 'Nimbus', 'Zenith'];
const FONTS = ['Inter', 'Geist', 'Space Grotesk', 'Plus Jakarta Sans', 'Roboto', 'Fraunces'];

const re = (s, f = 'i') => new RegExp(s, f);
const RULES = [
  // [id, severity, test(line, ext) -> bool, message]
  ['eyebrow-label', 'FAIL', l => /\buppercase\b/.test(l) && /\btracking-(wide|wider|widest|\[0?\.\d+em\])/.test(l) && /\btext-(xs|\[1[0-2]px\]|\[0?\.[67]\d*rem\])/.test(l),
    'Tiny tracked uppercase label (eyebrow/kicker). Banned: put the words in the heading or drop them.'],
  ['eyebrow-label-css', 'WARN', l => /text-transform:\s*uppercase/.test(l) && /letter-spacing:\s*0?\.(1|[2-9])/.test(l),
    'Uppercase + wide tracking in one rule: check it is not an eyebrow above a heading.'],
  ['pulse-ping', 'FAIL', l => /\banimate-ping\b/.test(l), 'Ping/pulse dot faking liveness. Only for genuinely live data.'],
  ['pulse', 'WARN', l => /\banimate-pulse\b/.test(l), 'animate-pulse: fine on a loading skeleton, not on a status dot or icon.'],
  ['glow', 'FAIL', l => /shadow-\[0_0_\d+px_[^\]]*(rgba?\(|#|oklch|hsl)/.test(l) || /(box|text)-shadow:\s*0(px)?\s+0(px)?\s+\d+px\s+(?!rgba?\(0,\s*0,\s*0)(#|rgba?|hsl|oklch|[a-z]+\b)/i.test(l) || /drop-shadow-\[0_0_/.test(l),
    'Zero-offset coloured glow. Use neutral elevation shadows.'],
  ['purple-gradient', 'FAIL', l => /\b(from|via|to)-(purple|violet|fuchsia|indigo)-\d/.test(l) || (/gradient\(/.test(l) && /(purple|violet|#8b5cf6|#7c3aed|#a855f7|#6366f1|#9333ea|#c084fc)/i.test(l)),
    'Purple/violet gradient: the most recognisable AI tell.'],
  ['gradient-text', 'FAIL', l => (/\bbg-clip-text\b/.test(l) && /\btext-transparent\b/.test(l)) || /background-clip:\s*text/.test(l),
    'Gradient text. Use a solid colour.'],
  ['emoji', 'FAIL', (l, ext) => ext !== '.css' && ext !== '.scss' && /\p{Extended_Pictographic}/u.test(l.replace(/[©®™]/g, '')),
    'Emoji in UI. Use a real icon or words.'],
  ['default-cast', 'FAIL', l => CAST_HARD.some(n => l.includes(n)), 'Default AI cast name. Use real or clearly fictional names that fit the subject.'],
  ['default-cast-soft', 'WARN', l => CAST_SOFT.some(n => re(`\\b${n}\\b`, '').test(l)), 'Common generated placeholder name/company. Confirm it is intentional.'],
  ['cream-terracotta', 'WARN', l => /#(f4f1ea|f5f0e8|faf7f2|f7f3ec|d97757)\b/i.test(l), 'Cream/terracotta "tasteful default" palette. Confirm DESIGN.md chose it.'],
  ['overused-font', 'WARN', l => /(font-family|fontFamily|next\/font|fonts\.googleapis|@fontsource)/.test(l) && FONTS.some(f => l.includes(f)),
    'Reflex font. Fine if DESIGN.md chose it on purpose.'],
  ['bounce-easing', 'WARN', l => /\banimate-bounce\b/.test(l) || /\b(elastic|easeOutBounce|easeInOutBack|backOut)\b/.test(l), 'Bounce/elastic easing feels dated. Use ease-out.'],
  ['transition-all', 'FAIL', l => /\btransition-all\b/.test(l) || /transition:\s*all\b/.test(l), 'transition: all. Name the exact properties.'],
  ['ease-in', 'WARN', l => /\bease-in\b(?!-out)/.test(l) || /transition[^;]*\bease-in\b(?!-out)/.test(l), 'ease-in on UI feels sluggish. Use ease-out for enter/exit.'],
  ['scale-zero', 'FAIL', l => /scale\(0\)/.test(l) || /\bscale-0\b/.test(l) || /scale:\s*0[,\s}]/.test(l), 'Animating from scale(0). Start at 0.95 with opacity 0.'],
  ['zoom-lock', 'FAIL', l => /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/.test(l), 'Viewport zoom disabled. Never ship this.'],
  ['vh-shell', 'WARN', l => /\b100vh\b/.test(l) || /\bh-screen\b|\bmin-h-screen\b/.test(l), '100vh/h-screen breaks on phones. Use 100dvh (h-dvh) for app shells.'],
  ['buzzword', 'WARN', (l, ext) => ext !== '.css' && BUZZ.some(w => re(`\\b${w}\\b`).test(l.replace(/(class(Name)?|import|from)\s*=?\s*["'{][^"'}]*["'}]/g, ''))),
    'Marketing buzzword. Say literally what it does.'],
  ['stock-line', 'FAIL', l => STOCK.some(s => l.toLowerCase().includes(s)), 'Stock generated line. Rewrite with a specific fact.'],
  ['residue', 'FAIL', l => /lorem ipsum|\[company name\]|\bcertainly!/i.test(l), 'Placeholder residue.'],
];

function walk(p, out) {
  let st;
  try { st = fs.statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(p)) if (!SKIP.has(e)) walk(path.join(p, e), out);
  } else if (EXT.has(path.extname(p).toLowerCase())) out.push(p);
}

const targets = process.argv.slice(2);
if (!targets.length) { console.error('usage: node slop_scan.mjs <dir-or-file> [...]'); process.exit(2); }
const files = [];
for (const t of targets) walk(t, files);

const hits = [];
const lucide = []; // [file, count]
for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  const text = fs.readFileSync(f, 'utf8');
  const lines = text.split('\n');
  const lm = text.match(/import\s*\{([^}]*)\}\s*from\s*['"]lucide-react['"]/g);
  if (lm) lucide.push([f, lm.join(',').split(',').filter(s => s.trim() && !s.includes('import') ).length]);
  lines.forEach((line, i) => {
    if (line.length > 2000) return; // minified
    for (const [id, sev, test, msg] of RULES) {
      if (line.includes(`slop-ignore:${id}`)) continue;
      try { if (test(line, ext)) hits.push({ f, n: i + 1, id, sev, msg, src: line.trim().slice(0, 120) }); } catch { /* ignore */ }
    }
  });
}
for (const [f, c] of lucide) {
  hits.push({ f, n: 1, id: c > 6 ? 'lucide-spam' : 'lucide', sev: 'WARN',
    msg: c > 6 ? `${c} Lucide icons in one file: icon spam. Cut to the ones that carry meaning.` : 'Lucide in use: confirm it is a chosen icon set, stroke matched to text weight.', src: '' });
}

const order = { FAIL: 0, WARN: 1 };
hits.sort((a, b) => order[a.sev] - order[b.sev] || a.f.localeCompare(b.f) || a.n - b.n);
for (const h of hits) console.log(`${h.sev}  ${h.f}:${h.n}  [${h.id}] ${h.msg}${h.src ? `\n      ${h.src}` : ''}`);
const fails = hits.filter(h => h.sev === 'FAIL').length;
const warns = hits.length - fails;
console.log(`\nslop_scan: ${files.length} files, ${fails} FAIL, ${warns} WARN`);
process.exit(fails ? 1 : 0);

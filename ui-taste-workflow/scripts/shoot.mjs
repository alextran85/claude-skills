#!/usr/bin/env node
// shoot.mjs: screenshot a page in every named state at phone and desktop widths, and log console errors,
// horizontal overflow and layout shift (CLS) for each. Needs `playwright-core` or `playwright` resolvable
// from the working directory (npm i -D playwright-core). Browser: $CHROMIUM_PATH, else Playwright's own
// Chromium, else @sparticuz/chromium if installed.
//
// Usage: node shoot.mjs <url-or-html-file> [--out ui-review/shots] [--widths 390,1440]
//        [--states default,hover,focus,empty,error,loading,worst] [--slow]
// States other than default/hover/focus load the page with ?state=<name>; make the page honour it.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const req = createRequire(path.join(process.cwd(), 'noop.js'));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const VALUED = new Set(['--out', '--widths', '--states']);
const target = args.find((a, i) => !a.startsWith('--') && !VALUED.has(args[i - 1]));
if (!target) { console.error('usage: node shoot.mjs <url-or-file> [--out dir] [--widths 390,1440] [--states ...] [--slow]'); process.exit(2); }
const out = opt('out', 'ui-review/shots');
const widths = opt('widths', '390,1440').split(',').map(Number);
const states = opt('states', 'default,hover,focus').split(',');
const slow = args.includes('--slow');

let pw;
for (const m of ['playwright-core', 'playwright']) { try { pw = req(m); break; } catch { /* next */ } }
if (!pw) { console.error('Install playwright-core first: npm i -D playwright-core'); process.exit(2); }

async function launch() {
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const base = { headless: true, ...(proxy && /^https?:/.test(target) ? { proxy: { server: proxy } } : {}) };
  if (process.env.CHROMIUM_PATH) return pw.chromium.launch({ ...base, executablePath: process.env.CHROMIUM_PATH });
  try { return await pw.chromium.launch(base); } catch { /* fall through */ }
  const spec = req('@sparticuz/chromium'); const sp = spec.default || spec;
  return pw.chromium.launch({ ...base, executablePath: await sp.executablePath(), args: sp.args });
}

const baseUrl = /^https?:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const withState = (u, s) => { const x = new URL(u); x.searchParams.set('state', s); return x.href; };
fs.mkdirSync(out, { recursive: true });

const browser = await launch();
const report = [];
for (const w of widths) {
  for (const s of states) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: w < 600 ? 2 : 1, hasTouch: w < 600 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e.message || e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    if (slow) {
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 200000, uploadThroughput: 90000 });
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    }
    await page.addInitScript(() => {
      window.__cls = 0;
      try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch {}
    });
    const url = ['default', 'hover', 'focus'].includes(s) ? baseUrl : withState(baseUrl, s);
    await page.goto(url, { waitUntil: 'networkidle' }).catch(e => errors.push(`goto: ${e.message}`));
    await page.waitForTimeout(600);
    if (s === 'hover') {
      const el = page.locator('button, a, [role=button]').first();
      if (await el.count()) await el.hover().catch(() => {});
      await page.waitForTimeout(300);
    }
    if (s === 'focus') { await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.waitForTimeout(200); }
    const metrics = await page.evaluate(() => ({
      cls: Math.round((window.__cls || 0) * 1000) / 1000,
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      focused: document.activeElement ? `${document.activeElement.tagName.toLowerCase()} ${(document.activeElement.textContent || '').trim().slice(0, 40)}` : null,
    }));
    const file = path.join(out, `${s}-${w}.png`);
    await page.screenshot({ path: file, fullPage: s === 'default' });
    report.push({ state: s, width: w, file, ...metrics, errors });
    console.log(`${s.padEnd(8)} ${String(w).padStart(4)}  cls=${metrics.cls}  overflowX=${metrics.overflowX}  errors=${errors.length}  -> ${file}`);
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(out, 'shots.json'), JSON.stringify(report, null, 2));
const bad = report.filter(r => r.errors.length || r.overflowX || r.cls > 0.1);
console.log(`\n${report.length} shots, ${bad.length} with errors, sideways overflow or CLS > 0.1. Now look at every picture.`);

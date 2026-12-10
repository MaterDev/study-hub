// Shared helpers for the capture scripts (Playwright via playwright-core; no extra packages).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.PW_ROOT || '/Users/key/Code/inspire-monorepo/package.json');
export const { chromium } = require('playwright-core');
export const PORT = process.env.LAB_PORT || '4791';
export const HERE = path.dirname(new URL(import.meta.url).pathname);
export const RAW = process.env.LAB_RAW || path.join(HERE, 'raw');
fs.mkdirSync(RAW, { recursive: true });
export const VIEWPORTS = {
  desktop: { viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 },
  phone: { viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
};
export async function launch() {
  return chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
}
// Open the lab page. q = query flags (object). manual=1 by default (no free-running render loop).
export async function openPage(browser, vp, q = {}, opts = {}) {
  const ctx = await browser.newContext(VIEWPORTS[vp]);
  await ctx.addInitScript({ path: path.join(HERE, 'gl-counter.js') });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('  pageerror', e.message));
  const params = new URLSearchParams(Object.assign({ manual: '1' }, q));
  const reqs = [];
  if (opts.net) {
    page.on('requestfinished', async (r) => {
      try {
        const s = await r.sizes();
        const resp = await r.response();
        reqs.push({ url: r.url(), bytes: s.responseBodySize, headerBytes: s.responseHeadersSize, status: resp ? resp.status() : null });
      } catch (e) { reqs.push({ url: r.url(), bytes: null }); }
    });
    page.on('requestfailed', (r) => reqs.push({ url: r.url(), failed: true }));
  }
  await page.goto(`http://127.0.0.1:${PORT}/index.html?${params}`);
  await page.waitForFunction(() => window.__lab && window.__lab.loaded, null, { timeout: 180000 });
  await page.waitForTimeout(400);
  page.__ctx = ctx; page.__reqs = reqs;
  return page;
}
export async function closePage(page) { await page.__ctx.close(); }
export function savePng(dataUrl, name) {
  const f = path.join(RAW, name + '.png');
  fs.writeFileSync(f, Buffer.from(dataUrl.split(',')[1], 'base64'));
  return f;
}
export async function shotReal(page, name) { return savePng(await page.evaluate(() => window.__lab.shotReal()), name); }
export async function shotPlain(page, name) { return savePng(await page.evaluate(() => window.__lab.shotPlain()), name); }
export async function hideOverlay(page) {
  await page.addStyleTag({ content: 'body > *:not(canvas):not(script){visibility:hidden !important}' });
}

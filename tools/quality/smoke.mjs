import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const origin = new URL(process.env.BASE_URL || 'http://127.0.0.1:8765/');
if (!['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname) ||
    !['http:', 'https:'].includes(origin.protocol) || origin.username || origin.password) {
  throw new Error('Only a trusted loopback preview is allowed. Never test a public deployment with this script.');
}
const output = fileURLToPath(new URL('./browser-artifacts/', import.meta.url));
await mkdir(output, { recursive: true });
const languages = ['fa', 'ps', 'ar', 'en'];
const views = [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }];
const routes = ['', 'publications.html', 'blog.html', 'article-learning-how-to-learn.html'];
const results = [];
let browser;
try {
  browser = await chromium.launch({ headless: true });
} catch (error) {
  console.error('Browser unavailable; do not treat as a passed test:', error.message);
  process.exit(2);
}
try {
  for (const lang of languages) for (const viewport of views) {
    const context = await browser.newContext({ viewport, locale: lang, reducedMotion: 'reduce' });
    // Tests are local, no external analytics, social media or form submissions.
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === origin.origin || ['data:', 'blob:'].includes(url.protocol)) await route.continue();
      else await route.abort();
    });
    for (const path of routes) {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const localRequestFailures = [];
      page.on('requestfailed', request => {
        if (new URL(request.url()).origin === origin.origin) localRequestFailures.push(request.url());
      });
      const url = new URL('/' + lang + '/' + path, origin);
      const label = path || 'home';
      const row = { lang, viewport, route: label, url: url.href, errors, localRequestFailures, failures: [] };
      try {
        const response = await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 15000 });
        await page.evaluate(() => document.fonts.ready);
        row.http = response?.status();
        row.dom = await page.evaluate(() => {
          const root = document.documentElement;
          const visible = element => element.getClientRects().length > 0 &&
            getComputedStyle(element).visibility !== 'hidden';
          return {
            lang: root.lang, dir: root.dir, width: root.clientWidth, scrollWidth: root.scrollWidth,
            title: document.title,
            visibleH1: [...document.querySelectorAll('h1')].filter(visible).length,
            navLinks: document.querySelectorAll('#siteNav .unified-links a').length,
            missingImageAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
            canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') || null
          };
        });
        if (row.http !== 200) row.failures.push('Unexpected HTTP status');
        if (row.dom.lang !== lang || row.dom.dir !== (lang === 'en' ? 'ltr' : 'rtl')) row.failures.push('Language or text direction mismatch');
        if (row.dom.scrollWidth > row.dom.width + 2) row.failures.push('Document overflows horizontally');
        if (!row.dom.title || row.dom.visibleH1 !== 1) row.failures.push('Expected title and exactly one visible H1');
        if (row.dom.navLinks !== 7) row.failures.push('Expected seven shared navigation links');
        if (row.dom.missingImageAlt) row.failures.push('Image missing alt attribute');
        if (!row.dom.canonical) row.failures.push('Missing canonical; inspect SEO separately');
        const image = join(output, lang + '-' + viewport.width + '-' + label.replace(/\.html$/, '') + '.png');
        await page.screenshot({ path: image, animations: 'disabled' });
      } catch (error) {
        row.failures.push(error.message);
      } finally {
        if (errors.length) row.failures.push('JavaScript page errors');
        if (localRequestFailures.length) row.failures.push('First-party request failed');
        results.push(row);
        console.log(lang, viewport.width, label, row.failures.length ? 'REVIEW: ' + row.failures.join('; ') : 'smoke pass');
        await page.close();
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
}
await writeFile(join(output, 'results.json'), JSON.stringify({ measuredAt: new Date().toISOString(), origin: origin.origin, results }, null, 2));
const failed = results.filter(result => result.failures.length).length;
console.log('Checked', results.length, 'rendered views;', failed, 'require review.');
console.log('Smoke checks do not establish complete WCAG conformance, Core Web Vitals field metrics or full interaction coverage.');
process.exitCode = failed ? 1 : 0;

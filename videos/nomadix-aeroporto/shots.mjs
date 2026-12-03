import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
const out = process.argv[2] || 'keyframes';
const only = process.argv[3] ? process.argv[3].split(',') : null;
const at = Number(process.argv[4] || 0.7);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[pg]', m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto('http://127.0.0.1:8765/index.html');
await page.waitForFunction(() => window.READY || window.ERRO, null, { timeout: 120000 });
const erro = await page.evaluate(() => window.ERRO);
if (erro) { console.log(erro); process.exit(1); }
await page.evaluate(() => (window.KEYFRAME = true));
const scenes = await page.evaluate(() => window.SCENES);
for (let i = 0; i < scenes.length; i++) {
  const s = scenes[i];
  if (only && !only.includes(s.id)) continue;
  const t = s.start + (s.end - s.start) * at;
  const t0 = Date.now();
  await page.evaluate((tt) => window.setTime(tt), t);
  const f = join(out, `${String(i + 1).padStart(2, '0')}_${s.id}.png`);
  await page.screenshot({ path: f });
  console.log(f, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
await browser.close();

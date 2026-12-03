// Renderiza cada cena num mp4 separado (com 0,5 s extra no fim para a transição)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
const ids = process.argv[2].split(',');
const FPS = 30, TAIL = 0.5;
const HQ = !!process.env.HQ, DIR = HQ ? 'cenas_hq' : 'cenas';
mkdirSync(DIR, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto('http://127.0.0.1:8765/index.html');
await page.waitForFunction(() => window.READY || window.ERRO, null, { timeout: 120000 });
const scenes = await page.evaluate(() => window.SCENES);
for (const id of ids) {
  const s = scenes.find((x) => x.id === id);
  const n = Math.round((s.end - s.start + (id === 'c10' ? 0 : TAIL)) * FPS);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-crf', HQ ? '8' : '17', '-preset', HQ ? 'slow' : 'medium', '-pix_fmt', 'yuv420p', `${DIR}/${id}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    // tempo local da cena (u pode passar do fim: a câmera continua andando)
    await page.evaluate(([id, st, u]) => window.setTimeScene(id, u), [id, s.start, f / FPS]);
    const buf = await (HQ ? page.screenshot({ type: 'png' }) : page.screenshot({ type: 'jpeg', quality: 93 }));
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  console.log(id, n, 'quadros', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
await browser.close();

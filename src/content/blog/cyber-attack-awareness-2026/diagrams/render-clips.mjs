// Renders clip-*.html to ../videos/*.mp4 and a poster in ../images.
// Run from this folder: node render-clips.mjs [clip-name]   (needs Google Chrome and ffmpeg)
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const FPS = 24;
const CLIPS = { 'clip-fake-login-page': 'fake-login-page-scam', 'clip-fake-parcel-app': 'fake-parcel-app-scam', 'clip-qr-receive-money': 'upi-qr-receive-money-scam' };
const profile = mkdtempSync(join(tmpdir(), 'clip-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=0', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${profile}`, 'about:blank']);
const port = await new Promise((res) => chrome.stderr.on('data', (d) => { const m = String(d).match(/127\.0\.0\.1:(\d+)/); if (m) res(m[1]); }));
try {
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((p) => p.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const wait = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m.result); wait.delete(m.id); } };
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
  for (const [src, out] of Object.entries(CLIPS).filter(([k]) => !process.argv[2] || k === process.argv[2])) {
    await send('Page.navigate', { url: `file://${HERE}/${src}.html` });
    await new Promise((r) => setTimeout(r, 800));
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => 1)', awaitPromise: true });
    const dur = (await send('Runtime.evaluate', { expression: 'window.DURATION' })).result.value;
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-crf', '24', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(HERE, '../videos', `${out}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    const shot = async (t, quality) => {
      await send('Runtime.evaluate', { expression: `render(${t})` });
      return Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality })).data, 'base64');
    };
    for (let f = 0; f < dur * FPS; f++) if (!ff.stdin.write(await shot(f / FPS, 95))) await new Promise((r) => ff.stdin.once('drain', r));
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    writeFileSync(join(HERE, '../images', `${out}-poster.jpg`), await shot(3.6, 88));
    console.log(out, 'done');
  }
  ws.close();
} finally { chrome.kill(); await new Promise((r) => setTimeout(r, 500)); rmSync(profile, { recursive: true, force: true }); }
process.exit(0); // Chrome's open pipes can otherwise keep Node alive

// Renders one attack-then-solution MP4 per entry in src/lib/attack-simulations.ts
// into src/assets/attack-videos/, with a poster. Run from this folder:
//   node render-attack-videos.mjs [attack-id]     (Node 22.18+, Google Chrome, ffmpeg)
// Only the first half second of a scene moves, so held frames are reused.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ATTACK_SIMULATIONS } from '../../../../lib/attack-simulations.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '../../../../assets/attack-videos');
const FPS = 20;
const MOVE = 12; // frames of movement at the start of a scene
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const words = (s) => s.split(/\s+/).length;
const RISK = ['Safe', 'Careful', 'Danger', 'Lost'];
const css = readFileSync(join(HERE, '../../cyber-attack-awareness-2026/diagrams/clip.css'), 'utf8').replaceAll('../../../../assets', join(HERE, '../../../../assets')) + `
.top { position: absolute; left: 510px; top: 56px; font-size: 24px; font-weight: 700; color: #3a5068; }
.side { position: absolute; left: 510px; top: 120px; width: 700px; }
.pill { display: inline-block; padding: 10px 22px; border-radius: 999px; color: #fff; font-weight: 700; font-size: 24px; background: #b3261e; }
.sol .pill { background: #107c10; } .side h2 { font-size: 22px; letter-spacing: .04em; text-transform: uppercase; color: #5a6f85; margin: 34px 0 12px; }
.side .b { font-size: 36px; line-height: 1.34; font-weight: 600; }
.risk { display: flex; gap: 8px; align-items: center; margin-top: 34px; font-size: 26px; font-weight: 700; } .risk i { width: 70px; height: 16px; border-radius: 9px; background: #cdd8e3; }
.lines { padding: 34px 20px; } .lines h3 { font-size: 30px; line-height: 1.2; margin-bottom: 20px; } .lines p { background: #eef3f8; border-radius: 14px; padding: 16px; margin-top: 14px; font-size: 24px; line-height: 1.35; font-weight: 600; overflow-wrap: anywhere; }
.full { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; padding: 0 130px; } .full .e { font-size: 130px; } .full h1 { font-size: 70px; line-height: 1.08; letter-spacing: -.03em; margin: 14px 0 22px; } .full p { font-size: 32px; color: #3a5068; }
.dots { position: absolute; left: 510px; bottom: 104px; display: flex; gap: 8px; } .dots i { width: 44px; height: 8px; border-radius: 5px; background: #cdd8e3; }`;

const color = ['#2e9e3f', '#e0a100', '#e8710a', '#d13438'];
const scenesFor = (a) => {
  const all = [...a.attack.map((s) => [s, 0]), ...a.solution.map((s) => [s, 1])];
  return [
    { sec: 3.5, html: `<div class="full mv"><div class="e">${a.emoji}</div><h1>${esc(a.name)}</h1><p>First the attack. Then the solution.</p></div>` },
    ...all.map(([s, sol], n) => ({
      sec: Math.min(9, 2.4 + (words(s.behind) + words(s.screen.join(' '))) / 4.4),
      html: `<div class="${sol ? 'sol' : ''}"><div class="phone"><div class="screen"><div class="lines mv"><h3>${esc(s.screen[0])}</h3>${s.screen.slice(1).map((l) => `<p>${esc(l)}</p>`).join('')}</div></div></div>
        <div class="top">${a.emoji} ${esc(a.name)}</div><div class="side"><span class="pill">${sol ? 'The solution' : 'The attack'}</span><h2>${sol ? 'Why this works' : 'What is really happening'}</h2><div class="b mv">${esc(s.behind)}</div>
        <div class="risk">${[0, 1, 2].map((i) => `<i style="${i < Math.max(1, s.risk) ? `background:${color[s.risk]}` : ''}"></i>`).join('')} ${RISK[s.risk]}</div></div>
        <div class="dots">${all.map(([, k], i) => `<i style="${i <= n ? `background:${k ? '#107c10' : '#b3261e'}` : ''}"></i>`).join('')}</div><div class="brand">MSDEVBUILD · Learn. Think. Build.</div></div>`,
    })),
    { sec: 5, html: `<div class="full mv"><div class="e">✅</div><h1>${esc(a.rule)}</h1><p>Play all 12 attacks at blog.msdevbuild.com</p></div>` },
  ];
};

const profile = mkdtempSync(join(tmpdir(), 'atk-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=0', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${profile}`, 'about:blank']);
const port = await new Promise((r) => chrome.stderr.on('data', (d) => { const m = String(d).match(/127\.0\.0\.1:(\d+)/); if (m) r(m[1]); }));
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((p) => p.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m.result); wait.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
const shell = join(profile, 'shell.html');
writeFileSync(shell, `<!DOCTYPE html><meta charset="utf-8"><style>${css}</style><body><div id="r"></div></body>`);
await send('Page.navigate', { url: `file://${shell}` });
await new Promise((r) => setTimeout(r, 600));
await send('Runtime.evaluate', { expression: 'Promise.all([400,600,700].map(w=>document.fonts.load(w+" 20px Inter")))', awaitPromise: true });
const shot = async () => Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 })).data, 'base64');
const durations = {};
for (const a of ATTACK_SIMULATIONS) {
  const scenes = scenesFor(a);
  durations[a.id] = Math.round(scenes.reduce((t, s) => t + Math.round(s.sec * FPS), 0) / FPS);
  if (process.argv[2] && process.argv[2] !== a.id) continue;
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-crf', '25', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(OUT, `${a.id}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const put = async (b) => { if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r)); };
  for (const [n, s] of scenes.entries()) {
    await send('Runtime.evaluate', { expression: `document.getElementById('r').innerHTML=${JSON.stringify(s.html)}` });
    let last;
    for (let f = 1; f <= MOVE; f++) {
      const k = 1 - Math.pow(1 - f / MOVE, 3);
      await send('Runtime.evaluate', { expression: `document.querySelectorAll('.mv').forEach(e=>{e.style.opacity=${k};e.style.transform='translateY(${(1 - k) * 26}px)'})` });
      await put((last = await shot()));
    }
    for (let f = MOVE; f < Math.round(s.sec * FPS); f++) await put(last);
    if (n === 0) writeFileSync(join(OUT, `${a.id}.jpg`), last);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log(a.id, `${durations[a.id]}s`);
}
writeFileSync(join(OUT, 'durations.json'), `${JSON.stringify(durations, null, 2)}\n`);
ws.close(); chrome.kill(); await new Promise((r) => setTimeout(r, 400)); rmSync(profile, { recursive: true, force: true });
process.exit(0);

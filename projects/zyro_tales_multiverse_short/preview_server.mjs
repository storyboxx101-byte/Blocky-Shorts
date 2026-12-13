import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(PROJECT, '../..');
const PORT = Number(process.env.PORT || 45141);
const VIDEO = path.join(ROOT, 'output/zyro_tales_multiverse_short.mp4');
const CAPTIONS = path.join(ROOT, 'output/zyro_tales_multiverse_short.srt');
const THUMBNAIL = path.join(ROOT, 'output/zyro_tales_multiverse_thumbnail.png');
const REPORT = path.join(ROOT, 'output/zyro_tales_multiverse_render_report.json');

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Zyro Tales — I Had 10 Seconds to Save the Multiverse</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;background:#070b12;color:#fff;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;min-height:100vh;display:grid;place-items:center;padding:24px}
  main{width:min(100%,430px)}
  .card{background:#111822;border:1px solid #263445;border-radius:22px;overflow:hidden;box-shadow:0 24px 80px #0009}
  .player{position:relative;width:100%;aspect-ratio:9/16;background:#000;overflow:hidden}
  video{display:block;width:100%;height:100%;object-fit:contain;background:#000}
  .controls{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.86));display:flex;align-items:center;gap:8px;transition:opacity .2s;opacity:.98}
  .controls.hidden{opacity:0;pointer-events:none}
  .icon-btn{width:34px;height:34px;flex:0 0 34px;border:0;border-radius:9px;background:transparent;color:#fff;font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center}
  .icon-btn:hover,.icon-btn:focus-visible{background:rgba(255,255,255,.16);outline:none}
  .time{font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap;color:#e7eaf0}
  .seek{flex:1;min-width:40px;accent-color:#ffd84d;cursor:pointer}
  .info{padding:20px 22px 24px} h1{font-size:22px;line-height:1.2;margin:0 0 8px} p{margin:0;color:#aeb8c9;font-size:14px;line-height:1.5}
  .actions{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap} button,a{font:inherit;font-weight:700;border:0;border-radius:10px;padding:10px 14px;cursor:pointer;text-decoration:none;display:inline-block}
  .action-btn{background:#ffd84d;color:#061018} .link-btn{background:#252d3b;color:#fff} .meta{margin-top:14px;font-size:12px;color:#7f8ba0}
  .player:fullscreen{width:100vw;height:100vh;aspect-ratio:auto;background:#000}
</style>
</head>
<body>
<main>
  <div class="card">
    <div class="player" id="player">
      <video id="video" playsinline autoplay muted loop preload="metadata" poster="/thumbnail.png">
        <source src="/video.mp4" type="video/mp4">
        Your browser does not support embedded video.
      </video>
      <div class="controls" id="controls">
        <button class="icon-btn" id="play" type="button" aria-label="Play or pause">▶</button>
        <span class="time" id="time">0:00 / 0:00</span>
        <input class="seek" id="seek" type="range" min="0" max="1000" value="0" aria-label="Seek">
        <button class="icon-btn" id="mute" type="button" aria-label="Mute or unmute">🔇</button>
        <button class="icon-btn" id="fullscreen" type="button" aria-label="Fullscreen">⛶</button>
      </div>
    </div>
    <div class="info">
      <h1>I Had 10 Seconds to Save the Multiverse</h1>
      <p>30.00s · 1080 × 1920 · 30 FPS · H.264 / AAC · burned-in captions</p>
      <div class="actions">
        <button class="action-btn" id="sound" type="button">Play with sound</button>
        <a class="link-btn" href="/video.mp4" download>Download MP4</a>
        <a class="link-btn" href="/captions.srt" download>Captions</a>
        <a class="link-btn" href="/thumbnail.png" download>Thumbnail</a>
      </div>
      <div class="meta">User-supplied repository narration · existing music bed · original SFX pack</div>
    </div>
  </div>
</main>
<script>
  const video=document.getElementById('video'), player=document.getElementById('player');
  const controls=document.getElementById('controls'), play=document.getElementById('play');
  const mute=document.getElementById('mute'), seek=document.getElementById('seek'), time=document.getElementById('time');
  let hideTimer;
  const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const sync=()=>{play.textContent=video.paused?'▶':'❚❚';mute.textContent=video.muted?'🔇':'🔊';time.textContent=fmt(video.currentTime)+' / '+fmt(video.duration);if(video.duration)seek.value=String(Math.round(video.currentTime/video.duration*1000));};
  const show=()=>{controls.classList.remove('hidden');clearTimeout(hideTimer);if(!video.paused)hideTimer=setTimeout(()=>controls.classList.add('hidden'),2600);};
  const toggle=()=>{video.paused?video.play():video.pause();show();};
  play.addEventListener('click',toggle); video.addEventListener('click',toggle);
  video.addEventListener('play',sync); video.addEventListener('pause',sync); video.addEventListener('timeupdate',sync); video.addEventListener('loadedmetadata',sync); video.addEventListener('ended',sync);
  mute.addEventListener('click',()=>{video.muted=!video.muted;sync();});
  seek.addEventListener('input',()=>{if(video.duration)video.currentTime=seek.value/1000*video.duration;sync();});
  document.getElementById('fullscreen').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():player.requestFullscreen?.();});
  document.getElementById('sound').addEventListener('click',()=>{video.muted=false;video.currentTime=0;video.play();show();});
  video.addEventListener('pause',()=>{if(!video.muted)document.getElementById('sound').textContent='Replay with sound';});
  player.addEventListener('mousemove',show); player.addEventListener('touchstart',show,{passive:true}); sync();
</script>
</body>
</html>`;

const types = {
  '.mp4': 'video/mp4', '.png': 'image/png',
  '.srt': 'application/x-subrip; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.html': 'text/html; charset=utf-8'
};

function sendFile(req, res, file) {
  const stat = fs.statSync(file);
  const type = types[path.extname(file)] || 'application/octet-stream';
  const range = req.headers.range;
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!m) { res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }); res.end(); return; }
    let start = m[1] ? Number(m[1]) : Math.max(0, stat.size - Number(m[2]));
    let end = m[1] && m[2] ? Number(m[2]) : stat.size - 1;
    end = Math.min(end, stat.size - 1);
    if (start > end || start >= stat.size) { res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }); res.end(); return; }
    res.writeHead(206, {
      'Content-Type': type, 'Content-Length': end - start + 1,
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache'
    });
    fs.createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.writeHead(200, {
    'Content-Type': type, 'Content-Length': stat.size,
    'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache'
  });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/' || url.pathname === '/index.html') {
      res.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-cache' });
      res.end(page); return;
    }
    if (url.pathname === '/video.mp4') return sendFile(req, res, VIDEO);
    if (url.pathname === '/captions.srt') return sendFile(req, res, CAPTIONS);
    if (url.pathname === '/thumbnail.png') return sendFile(req, res, THUMBNAIL);
    if (url.pathname === '/report.json') return sendFile(req, res, REPORT);
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Not found');
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(String(error));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Zyro Tales preview listening on http://0.0.0.0:${PORT}`);
  console.log(VIDEO);
});

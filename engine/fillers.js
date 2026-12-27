// v6 "crazy fillers": stickers, bursts, tape, scribbles, grain, progress bar, glitch. Needs g, W, H, S, L, CX, CY, cl, back, ease, NEON from v6.html.
const FINK = '#1a0033';
function stroke(w) { g.lineWidth = w; g.strokeStyle = FINK; g.lineJoin = 'round'; g.lineCap = 'round'; }
const STK = {
  bolt(r, c) { g.beginPath(); [[.15, -1], [-.45, .1], [-.05, .1], [-.2, 1], [.5, -.2], [.08, -.2], [.3, -1]].forEach(([x, y], i) => i ? g.lineTo(x * r, y * r) : g.moveTo(x * r, y * r)); g.closePath(); g.fillStyle = c || '#FFD60A'; g.fill(); stroke(r * .12); g.stroke(); },
  spark(r, c) { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .28 : r; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fillStyle = c || '#fff'; g.fill(); stroke(r * .1); g.stroke(); },
  excl(r, c) { g.fillStyle = c || '#FF2E88'; stroke(r * .12); g.beginPath(); g.moveTo(-r * .22, -r); g.lineTo(r * .22, -r); g.lineTo(r * .1, r * .35); g.lineTo(-r * .1, r * .35); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, r * .75, r * .2, 0, 6.3); g.fill(); g.stroke(); },
  qmark(r, c) { g.font = `800 ${r * 2.2}px B2`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = r * .22; g.strokeStyle = FINK; g.strokeText('?', 0, r * .15); g.fillStyle = c || '#00E5FF'; g.fillText('?', 0, r * .15); },
  heart(r, c) { g.beginPath(); g.moveTo(0, r * .8); g.bezierCurveTo(-r * 1.2, 0, -r * .6, -r, 0, -r * .35); g.bezierCurveTo(r * .6, -r, r * 1.2, 0, 0, r * .8); g.fillStyle = c || '#FF2E88'; g.fill(); stroke(r * .12); g.stroke(); },
  face(r, c, t) { // mind-blown face
    g.beginPath(); g.arc(0, r * .1, r * .8, 0, 6.3); g.fillStyle = '#FFD60A'; g.fill(); stroke(r * .1); g.stroke();
    g.fillStyle = FINK; g.beginPath(); g.ellipse(-r * .28, 0, r * .1, r * .16, 0, 0, 6.3); g.ellipse(r * .28, 0, r * .1, r * .16, 0, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(0, r * .45, r * .2, r * .14, 0, 0, 6.3); g.fill();
    const k = (t * 2) % 1; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .45; g.save(); g.globalAlpha = 1 - k; g.beginPath(); g.arc(Math.cos(a) * r * (1 + k * .8), r * .1 + Math.sin(a) * r * (1 + k * .8) - r * .2, r * (.12 + k * .1), 0, 6.3); g.fillStyle = NEON[i % 6]; g.fill(); g.restore(); } },
  stareyes(r, c, t) { g.beginPath(); g.arc(0, 0, r * .8, 0, 6.3); g.fillStyle = '#FFD60A'; g.fill(); stroke(r * .1); g.stroke();
    for (const s of [-1, 1]) { g.save(); g.translate(s * r * .3, -r * .1); g.rotate(t * 3 * s); STK.spark(r * .26, '#FF2E88'); g.restore(); }
    g.beginPath(); g.arc(0, r * .25, r * .35, .2, Math.PI - .2); g.fillStyle = FINK; g.fill(); },
  squiggle(r, c, t) { g.beginPath(); for (let i = 0; i <= 24; i++) { const k = i / 24; g.lineTo((k - .5) * 2 * r, Math.sin(k * 14 + t * 6) * r * .25); } g.lineWidth = r * .22; g.strokeStyle = FINK; g.stroke(); g.lineWidth = r * .13; g.strokeStyle = c || '#7CFF4F'; g.stroke(); },
  swirl(r, c, t) { g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i * .25 + t * 4, q = r * i / 60; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.lineWidth = r * .2; g.strokeStyle = FINK; g.stroke(); g.lineWidth = r * .11; g.strokeStyle = c || '#00E5FF'; g.stroke(); },
};
const STK_KINDS = ['bolt', 'spark', 'excl', 'face', 'squiggle', 'heart', 'stareyes', 'swirl', 'qmark'];
function sticker(kind, x, y, r, sc, rot, t, c) { if (sc <= .02) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); STK[kind](r, c, t); g.restore(); }
// comic burst bubble with an English word
function burst(word, x, y, size, sc, rot, fill = '#FFD60A', ink = '#FF2E88') {
  if (sc <= .02) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc);
  g.font = `800 ${size}px B2`; const w = g.measureText(word).width, R = Math.max(w * .62, size * .9), Ry = size * 1.05;
  g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, q = i % 2 ? .82 : 1.12; g.lineTo(Math.cos(a) * R * q, Math.sin(a) * Ry * q); } g.closePath();
  g.fillStyle = fill; g.fill(); stroke(size * .1); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = size * .14; g.strokeStyle = FINK; g.strokeText(word, 0, size * .06); g.fillStyle = ink; g.fillText(word, 0, size * .06); g.restore();
}
// caution tape band
function tape(y, t, rot, txt) { g.save(); g.translate(CX, y); g.rotate(rot); const h = 70 * S, Wd = Math.hypot(W, H) * 1.2; g.fillStyle = '#FFD60A'; g.fillRect(-Wd / 2, -h / 2, Wd, h);
  g.save(); g.beginPath(); g.rect(-Wd / 2, -h / 2, Wd, h); g.clip(); g.fillStyle = FINK; const off = (t * 300 * S) % (120 * S); for (let x = -Wd / 2 - 120 * S; x < Wd / 2; x += 120 * S) { g.beginPath(); g.moveTo(x + off, h / 2); g.lineTo(x + off + 50 * S, -h / 2); g.lineTo(x + off + 90 * S, -h / 2); g.lineTo(x + off + 40 * S, h / 2); g.fill(); } g.restore();
  if (txt) { g.font = `800 ${42 * S}px B2`; g.textAlign = 'center'; g.textBaseline = 'middle'; const step = 520 * S, o2 = (t * 160 * S) % step; for (let x = -Wd / 2 - step; x < Wd / 2 + step; x += step) { g.fillStyle = '#FFD60A'; const tw = g.measureText(txt).width; g.fillRect(x - o2 - tw / 2 - 16 * S, -h / 2 + 8 * S, tw + 32 * S, h - 16 * S); g.fillStyle = FINK; g.fillText(txt, x - o2, 3 * S); } }
  g.restore(); }
// hand-drawn scribble circle and arrow
function scribbleCircle(x, y, rx, ry, k, col = '#FF2E88') { if (k <= 0) return; g.save(); g.beginPath(); const n = 60, end = Math.floor(n * 1.15 * cl(k)); for (let i = 0; i <= end; i++) { const a = -2 + i / n * 6.6, w = 1 + .06 * Math.sin(i * .7); g.lineTo(x + Math.cos(a) * rx * w, y + Math.sin(a) * ry * w); } g.lineWidth = 12 * S; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); g.restore(); }
function arrowTo(x0, y0, x1, y1, k, col = '#fff') { if (k <= 0) return; const mx = (x0 + x1) / 2 + (y1 - y0) * .25, my = (y0 + y1) / 2 - (x1 - x0) * .25; const P = t => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1];
  g.save(); g.beginPath(); for (let i = 0; i <= 30 * cl(k); i++) { const [x, y] = P(i / 30); g.lineTo(x, y); } g.lineWidth = 16 * S; g.strokeStyle = FINK; g.lineCap = 'round'; g.stroke(); g.lineWidth = 9 * S; g.strokeStyle = col; g.stroke();
  if (k >= 1) { const [ax, ay] = P(.92), an = Math.atan2(y1 - ay, x1 - ax); g.translate(x1, y1); g.rotate(an); g.beginPath(); g.moveTo(0, 0); g.lineTo(-38 * S, -22 * S); g.lineTo(-38 * S, 22 * S); g.closePath(); g.fillStyle = col; g.fill(); stroke(6 * S); g.stroke(); } g.restore(); }
// film grain (pre-made tiles)
const GR = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); let s = 1234 + k * 99; for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s % 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 40; } x.putImageData(d, 0, 0); GR.push(c); }
function grain(t) { const c = GR[Math.floor(t * 24) % 4]; g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .5; g.fillStyle = g.createPattern(c, 'repeat'); g.fillRect(0, 0, W, H); g.restore(); }
function progressBar(t, D) { g.save(); const h = 12 * S, y = L ? 0 : 0; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y, W, h); const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#FF2E88'); gr.addColorStop(.5, '#FFD60A'); gr.addColorStop(1, '#00E5FF'); g.fillStyle = gr; g.fillRect(0, y, W * cl(t / D), h); g.beginPath(); g.arc(W * cl(t / D), y + h / 2, h * .9, 0, 6.3); g.fillStyle = '#fff'; g.fill(); g.restore(); }
function neonFrame(t, pulse) { g.save(); const hue = (t * 25) % 360, i = 18 * S; g.lineWidth = (7 + 9 * pulse) * S; g.strokeStyle = `hsl(${hue},100%,60%)`; g.shadowColor = g.strokeStyle; g.shadowBlur = 30 * S * (0.5 + pulse); g.beginPath(); g.roundRect(i, i, W - 2 * i, H - 2 * i, 40 * S); g.stroke(); g.restore(); }
function glitch(t, t0, d = .16) { const k = (t - t0) / d; if (k < 0 || k >= 1) return; const R = rng(Math.floor(t * 300) + 7); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 9; i++) { const y = R() * H, h = (20 + R() * 120) * S, dx = (R() - .5) * 160 * S * (1 - k); g.drawImage(cv, 0, y, W, h, dx, y, W, h); }
  g.globalCompositeOperation = 'screen'; g.globalAlpha = .35 * (1 - k); g.drawImage(cv, 14 * S, 0); g.globalCompositeOperation = 'source-over'; g.restore(); }
function scanlines(a) { g.save(); g.globalAlpha = a; g.fillStyle = '#000'; for (let y = 0; y < H; y += 6 * S) g.fillRect(0, y, W, 2 * S); g.restore(); }

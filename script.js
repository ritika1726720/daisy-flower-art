
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
ctx.scale(2, 2);
const W = 600, H = 898, CX = 302, CY = 462;

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- Background (bokeh) ---------- */
let g = ctx.createLinearGradient(0, 0, 0, H);
g.addColorStop(0, '#16262e'); g.addColorStop(.5, '#111b23'); g.addColorStop(1, '#0a1117');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

function blob(x, y, r, rgb, a) {
  const b = ctx.createRadialGradient(x, y, 0, x, y, r);
  b.addColorStop(0, `rgba(${rgb},${a})`); b.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = b; ctx.fillRect(0, 0, W, H);
}
blob(90, 60, 260, '40,100,112', .75);
blob(30, 200, 160, '30,70,85', .5);
blob(590, 130, 270, '236,166,86', .95);
blob(545, 290, 190, '200,120,60', .55);
blob(0, 420, 70, '150,25,35', .55);
blob(300, 860, 300, '5,10,15', .8);

/* ---------- Petals ---------- */
function petal(a, r0, r1, w, back) {
  ctx.save();
  ctx.translate(CX, CY); ctx.rotate(a);
  const d = r1 - r0;
  ctx.beginPath();
  ctx.moveTo(r0, 0);
  ctx.bezierCurveTo(r0 + d*.3, -w*.9, r0 + d*.75, -w*1.05, r1 - 6, -w*.42);
  ctx.quadraticCurveTo(r1 + 3, 0, r1 - 6, w*.42);
  ctx.bezierCurveTo(r0 + d*.75, w*1.05, r0 + d*.3, w*.9, r0, 0);
  ctx.closePath();

  const f = ctx.createLinearGradient(r0, 0, r1, 0);
  if (back) {
    f.addColorStop(0, '#6d9fb0'); f.addColorStop(.5, '#a9d0dc'); f.addColorStop(1, '#d6edf3');
  } else {
    f.addColorStop(0, '#8fc0d0'); f.addColorStop(.45, '#cfe9f1'); f.addColorStop(1, '#f6fcfd');
  }
  ctx.fillStyle = f;
  ctx.shadowColor = 'rgba(10,30,40,.45)'; ctx.shadowBlur = 5;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.clip();

  // veins
  ctx.strokeStyle = 'rgba(90,150,170,.28)'; ctx.lineWidth = .8;
  for (let k = -2; k <= 2; k++) {
    ctx.beginPath(); ctx.moveTo(r0, 0);
    ctx.quadraticCurveTo(r0 + d*.5, k*w*.28, r1 - 4, k*w*.12);
    ctx.stroke();
  }

  // soft side shading
  const s = ctx.createLinearGradient(0, -w, 0, w);
  s.addColorStop(0, 'rgba(60,120,140,.25)');
  s.addColorStop(.5, 'rgba(255,255,255,.12)');
  s.addColorStop(1, 'rgba(60,120,140,.3)');
  ctx.fillStyle = s; ctx.fillRect(r0, -w*1.2, d + 10, w*2.4);
  ctx.restore();
}

const N = 34;
for (let i = 0; i < N; i++) {           // back layer
  const a = (i + .5) / N * Math.PI * 2 + (rnd() - .5) * .08;
  petal(a, 70, 195 + rnd() * 40, 17 + rnd() * 4, true);
}
for (let i = 0; i < N; i++) {           // front layer
  const a = i / N * Math.PI * 2 + (rnd() - .5) * .1;
  petal(a, 78, 205 + rnd() * 32, 16 + rnd() * 4, false);
}

/* ---------- Center disk ---------- */
ctx.save();
ctx.shadowColor = 'rgba(40,20,0,.6)'; ctx.shadowBlur = 12;
let d = ctx.createRadialGradient(CX, CY, 10, CX, CY, 100);
d.addColorStop(0, '#9a6a22'); d.addColorStop(.7, '#8a5a1a'); d.addColorStop(1, '#6e4414');
ctx.fillStyle = d;
ctx.beginPath(); ctx.arc(CX, CY, 98, 0, Math.PI * 2); ctx.fill();
ctx.restore();

// golden florets: Fibonacci / phyllotaxis spiral
const GA = Math.PI * (3 - Math.sqrt(5)), M = 300;
for (let n = M; n >= 1; n--) {
  const r = 5.3 * Math.sqrt(n), a = n * GA;
  const x = CX + r * Math.cos(a), y = CY + r * Math.sin(a);
  const R = 3.2 + r * .028;

  ctx.fillStyle = 'rgba(40,20,0,.55)';
  ctx.beginPath(); ctx.arc(x + .8, y + 1.2, R + .6, 0, Math.PI * 2); ctx.fill();

  const t = r / 92;
  const fl = ctx.createRadialGradient(x - R*.35, y - R*.4, .3, x, y, R);
  fl.addColorStop(0, t > .8 ? '#e0a040' : '#d29a3a');
  fl.addColorStop(1, t > .8 ? '#a8661a' : '#8a5a1a');
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
}

// bright orange rim florets
for (let i = 0; i < 46; i++) {
  const a = i / 46 * Math.PI * 2 + rnd() * .1, r = 88 + rnd() * 8;
  const x = CX + r * Math.cos(a), y = CY + r * Math.sin(a);
  ctx.fillStyle = rnd() > .3 ? '#f08a22' : '#d86a16';
  ctx.beginPath(); ctx.ellipse(x, y, 2.6, 4.2, a + Math.PI / 2, 0, Math.PI * 2); ctx.fill();
}

// rim shading
let sh = ctx.createRadialGradient(CX, CY, 60, CX, CY, 100);
sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(30,15,0,.4)');
ctx.fillStyle = sh;
ctx.beginPath(); ctx.arc(CX, CY, 100, 0, Math.PI * 2); ctx.fill();

/* ---------- Vignette ---------- */
const v = ctx.createRadialGradient(W/2, H/2, 250, W/2, H/2, 620);
v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)');
ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
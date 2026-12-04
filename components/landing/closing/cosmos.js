// The footer's night sky: dust that wanders on its own, and shooting stars now and then.
import { STARS } from './stars.js';

// Change these to tune the feel
const DRIFT = 9; // how fast the dust travels, px per second
const WANDER = 7; // how far each speck sways off its path, px
const METEOR_GAP = [0.9, 3.2]; // seconds between shooting stars (shortest, longest)

/** Starts the sky inside `footer`; returns a function that stops it. */
export function startCosmos(footer, canvas, giant) {
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const between = (a, b) => a + Math.random() * (b - a);

let width = 0;
let height = 680;
let scale = 1;
let time = 0;

// each speck keeps its Figma position as its starting point and gets its own random course
const speck = ([x, y, r, alpha, glow], left, span) => {
  const heading = between(0, Math.PI * 2);
  const speed = DRIFT * between(0.35, 1) * (0.6 + r * 0.6); // bigger ones feel nearer, so move faster
  return {
    x: (x - left) / span, y: y / 680, r, alpha, glow,
    vx: Math.cos(heading) * speed, vy: Math.sin(heading) * speed,
    phase: between(0, 6.283), pace: between(0.25, 0.9), sway: WANDER * between(0.3, 1),
  };
};
// web uses the whole sky; mobile uses the 390px window of it that the design shows
const WEB = STARS.map((star) => speck(star, 0, 1440));
const MOBILE = STARS.filter(([x]) => x >= 300 && x < 690).map((star) => speck(star, 300, 390));
const small = matchMedia('(max-width: 1023px)');
let dust = WEB;

// the first two are where the design draws them; after that they appear anywhere
const meteors = [
  { x: 979, y: 92, angle: 24.4, travel: 131, tail: 131, length: 1.2, age: 0 },
  { x: 220, y: 300, angle: 20.7, travel: 91, tail: 91, length: 1.1, age: -0.5 },
];
let nextMeteor = 1.4;

function spawn() {
  const w = width / scale;
  const reach = Math.min(1, w / 900); // shorter streaks on a phone
  const travel = between(260, 520) * Math.max(0.5, reach);
  meteors.push({
    x: between(-60, w - travel * 0.6), y: between(0, height * 0.55),
    angle: between(17, 30), travel, tail: between(90, 170) * Math.max(0.6, reach), length: between(0.9, 1.5), age: 0,
  });
}

function resize() {
  giant.setAttribute('viewBox', small.matches ? '162 478 1117 186' : '0 0 1440 680');
  width = footer.clientWidth;
  scale = small.matches ? 1 : Math.min(1, width / 1440);
  dust = small.matches ? MOBILE : WEB;
  height = footer.clientHeight / scale;
  const ratio = devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(footer.clientHeight * ratio);
  ctx.setTransform(ratio * scale, 0, 0, ratio * scale, 0, 0);
  draw();
}

const wrap = (v, max) => ((v % max) + max) % max;

function circle(x, y, r, alpha) {
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 6.283);
  ctx.fill();
}

function draw() {
  const w = width / scale;
  ctx.clearRect(0, 0, w, height);

  for (const p of dust) {
    // travel, plus a slow two-way sway so no path is a straight line
    const x = wrap(p.x * w + p.vx * time + Math.sin(time * p.pace + p.phase) * p.sway, w);
    const y = wrap(p.y * height + p.vy * time + Math.cos(time * p.pace * 0.7 + p.phase * 2) * p.sway, height);
    const twinkle = 0.75 + 0.25 * Math.sin(time * (0.8 + p.pace * 1.8) + p.phase * 3);
    if (p.glow) circle(x, y, p.r * 3.4, p.alpha * twinkle * 0.14);
    circle(x, y, p.r, p.alpha * twinkle);
  }

  ctx.lineCap = 'round';
  for (const m of meteors) {
    const k = m.age / m.length;
    if (k <= 0 || k >= 1) continue;
    const rad = (m.angle * Math.PI) / 180;
    const at = (d) => [m.x + Math.cos(rad) * d, m.y + Math.sin(rad) * d];
    const head = m.travel * (1 - (1 - k) ** 1.6); // quick at first, easing as it burns out
    const [hx, hy] = at(head);
    const [tx, ty] = at(head - m.tail * Math.sin(Math.PI * Math.min(1, 0.12 + k * 0.88))); // tail grows, then shrinks
    const alpha = Math.min(1, k * 5) * Math.min(1, (1 - k) / 0.35);
    const line = ctx.createLinearGradient(tx, ty, hx, hy);
    line.addColorStop(0, 'rgba(255,255,255,0)');
    line.addColorStop(1, `rgba(255,255,255,${0.85 * alpha})`);
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(hx, hy);
    ctx.stroke();
    circle(hx, hy, 3.5, 0.14 * alpha);
    circle(hx, hy, 1.1, alpha);
  }
}

let last = null;
let frame = 0;
let visible = true;

function tick(now) {
  const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
  last = now;
  time += dt;
  for (const m of meteors) m.age += dt;
  for (let i = meteors.length - 1; i >= 0; i--) if (meteors[i].age >= meteors[i].length) meteors.splice(i, 1);
  if (time >= nextMeteor) {
    spawn();
    nextMeteor = time + between(...METEOR_GAP);
  }
  draw();
  frame = requestAnimationFrame(tick);
}

// runs only while the footer is on screen, and stays still for people who ask for less motion
function update() {
  cancelAnimationFrame(frame);
  last = null;
  if (still.matches) {
    time = 0;
    meteors.forEach((m) => { m.age = m.length * 0.45; });
    draw();
  } else if (visible) {
    frame = requestAnimationFrame(tick);
  }
}

const sizes = new ResizeObserver(resize);
sizes.observe(footer);
const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
seen.observe(footer);
still.addEventListener('change', update);
visible = false; // wait until it is actually on screen
resize();
update();

return () => {
  cancelAnimationFrame(frame);
  sizes.disconnect();
  seen.disconnect();
  still.removeEventListener('change', update);
};
}

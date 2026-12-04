// The slide ring: eight slides bent round a tilted cylinder that turns slowly (Figma 2223:3377).
import { FACES } from './slides.js';

// Change these to tune the feel
const TURN = 36; // seconds for one full turn
const RADIUS = 219;
const TILT = (25 * Math.PI) / 180; // how far we look down into the ring
const ROLL = (-10.5 * Math.PI) / 180; // the lean to one side
const DEPTH = 1300; // camera distance: smaller means stronger perspective

const W = 164.8;
const H = 115.4;
const STRIPS = 24;
const SHARP = 4; // slide pictures are drawn at 4x so they stay crisp

// far side shows the colour slides, near side shows the lavender faces, as in the design
const CARDS = [
  ['q3', 'donut'], ['growth', 'cards'], ['road', 'bars'], ['q3', 'cards'],
  ['rev', 'bars'], ['growth', 'donut'], ['team', 'cards'], ['rev', 'bars'],
];

const box = document.querySelector('.ring');
const canvas = box.querySelector('canvas');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');

function drawFace([background, shapes]) {
  const picture = document.createElement('canvas');
  picture.width = Math.round(W * SHARP);
  picture.height = Math.round(H * SHARP);
  const c = picture.getContext('2d');
  c.scale(picture.width / W, picture.height / H);
  c.beginPath();
  c.roundRect(0, 0, W, H, 13.2);
  c.clip();
  c.fillStyle = background;
  c.fillRect(0, 0, W, H);

  const paint = (fill, x, y, w, h) => {
    if (!Array.isArray(fill)) return fill;
    const g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, fill[0]);
    g.addColorStop(1, fill[1]);
    return g;
  };

  for (const shape of shapes) {
    const [kind, x, y] = shape;
    if (kind === 'r') {
      const [, , , w, h, r, fill] = shape;
      c.fillStyle = paint(fill, x, y, w, h);
      c.beginPath();
      c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
      c.fill();
    } else if (kind === 'e') {
      const [, , , d, fill] = shape;
      c.fillStyle = paint(fill, x, y, d, d);
      c.beginPath();
      c.arc(x + d / 2, y + d / 2, d / 2, 0, 6.283);
      c.fill();
    } else {
      const [, , , text, size, weight, fill, lineHeight] = shape;
      const line = size * (lineHeight || 1.2);
      c.fillStyle = fill;
      c.font = `${weight} ${size}px Figtree`;
      text.split('\n').forEach((row, i) => c.fillText(row, x, y + i * line + (line - size * 1.2) / 2 + size * 0.95));
    }
  }
  return picture;
}

let pictures = null;
let size = 505;
let turned = 0;

// a point on the cylinder -> where it lands on screen (in the 505px design box)
function project(angle, y) {
  const x = Math.sin(angle) * RADIUS;
  const z = Math.cos(angle) * RADIUS;
  const down = y * Math.cos(TILT) + z * Math.sin(TILT);
  const near = z * Math.cos(TILT) - y * Math.sin(TILT);
  const k = DEPTH / (DEPTH - near);
  const sx = x * k;
  const sy = down * k;
  return [
    252.5 + sx * Math.cos(ROLL) - sy * Math.sin(ROLL),
    252.5 + sx * Math.sin(ROLL) + sy * Math.cos(ROLL),
    near,
  ];
}

function draw() {
  const unit = canvas.width / 505;
  ctx.setTransform(unit, 0, 0, unit, 0, 0);
  ctx.clearRect(0, 0, 505, 505);

  // soft blue light under the ring
  ctx.save();
  ctx.translate(252, 394);
  ctx.scale(1, 0.31);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 250);
  glow.addColorStop(0, 'rgba(42,82,246,0.75)');
  glow.addColorStop(0.55, 'rgba(42,82,246,0.45)');
  glow.addColorStop(1, 'rgba(42,82,246,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-250, -250, 500, 500);
  ctx.restore();

  const span = W / RADIUS; // angle one slide covers
  const pieces = [];
  CARDS.forEach(([inside, outside], i) => {
    const middle = Math.PI - (i * Math.PI) / 4 - turned;
    for (let s = 0; s < STRIPS; s++) {
      const from = middle + span / 2 - (s / STRIPS) * span;
      const to = from - span / STRIPS;
      const mid = (from + to) / 2;
      // which side of the card faces us
      const facing = Math.cos(mid) * Math.cos(TILT) - (project(mid, 0)[2] / DEPTH);
      pieces.push({ from, to, s, depth: project(mid, 0)[2], picture: pictures[facing > 0 ? outside : inside] });
    }
  });
  pieces.sort((a, b) => a.depth - b.depth); // far pieces first

  for (const { from, to, s, picture } of pieces) {
    const [ax, ay] = project(from, -H / 2);
    const [bx, by] = project(to, -H / 2);
    const [cx, cy] = project(from, H / 2);
    const slice = picture.width / STRIPS;
    ctx.setTransform(
      (unit * (bx - ax)) / slice, (unit * (by - ay)) / slice,
      (unit * (cx - ax)) / picture.height, (unit * (cy - ay)) / picture.height,
      unit * ax, unit * ay,
    );
    // a hair of overlap hides the seam between neighbouring strips
    const extra = s < STRIPS - 1 ? Math.min(6, picture.width - (s + 1) * slice) : 0;
    ctx.drawImage(picture, s * slice, 0, slice + extra, picture.height, 0, 0, slice + extra, picture.height);
  }
}

function resize() {
  // the ring is square; on mobile the box is shorter than it, so it overhangs evenly as in the design
  const mobile = box.offsetHeight < box.offsetWidth;
  size = mobile ? 320 : box.offsetWidth;
  canvas.style.width = canvas.style.height = `${size}px`;
  canvas.style.left = `${mobile ? (box.offsetWidth - size) / 2 + 0 : 0}px`;
  canvas.style.top = `${mobile ? -56 : 0}px`;
  const shown = box.getBoundingClientRect().width / box.offsetWidth || 1;
  canvas.width = canvas.height = Math.round(size * shown * (devicePixelRatio || 1));
  if (pictures) draw();
}

let last = null;
let frame = 0;
let visible = true;

function tick(now) {
  if (last !== null) turned += (Math.min(50, now - last) / 1000) * ((Math.PI * 2) / TURN);
  last = now;
  draw();
  frame = requestAnimationFrame(tick);
}

function update() {
  cancelAnimationFrame(frame);
  last = null;
  if (!pictures) return;
  if (still.matches) draw();
  else if (visible) frame = requestAnimationFrame(tick);
}

Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(`${w} 16px Figtree`))).then(() => {
  pictures = Object.fromEntries(Object.entries(FACES).map(([name, face]) => [name, drawFace(face)]));
  resize();
  update();
});

new ResizeObserver(resize).observe(box);
addEventListener('resize', resize);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(box);
still.addEventListener('change', update);

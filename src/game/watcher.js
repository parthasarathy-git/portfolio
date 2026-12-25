// The caped figure on the office roof. He is jointed rather than drawn frame by frame:
// poses are sets of angles, and the cape is cloth that hangs, trails and fills with air.
import { GROUND } from "./level.js";

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const roof = [1412, GROUND - 107], next = [1746, GROUND - 95];

/* ── Poses. Degrees from straight down, forward is positive; lean is from upright ── */

const joints = ["lean", "head", "legF", "shinF", "legB", "shinB", "armF", "handF", "armB", "handB"];
const pose = (...v) => Object.fromEntries(joints.map((k, i) => [k, v[i]]));
const crouch = pose(38, 14, 98, -16, 58, -66, 42, 12, 20, 30);
const stand = pose(4, 8, 20, 4, -16, -22, 14, 30, -10, 10);
const coil = pose(58, 20, 104, -44, 74, -72, -48, -30, -60, -40);
const leap = pose(56, 10, 48, -22, -38, -58, 118, 104, 96, 84);
const glide = pose(80, 38, -70, -84, -80, -92, -34, -30, -128, -132);
const flare = pose(-12, 24, 66, 6, 34, -20, 62, 80, -62, -80);
const land = pose(52, 4, 106, -34, 52, -76, 34, 8, -52, -70);

const mix = (a, b, k) => a + (b - a) * k;
const ease = (k) => ((k = Math.max(0, Math.min(1, k))), k * k * (3 - 2 * k));
const blend = (a, b, k) => Object.fromEntries(joints.map((j) => [j, mix(a[j], b[j], k)]));
/** Eases through [time, value] stops */
function along(stops, t, how) {
  const i = stops.findIndex(([at]) => at > t);
  if (i < 0) return stops.at(-1)[1];
  if (i === 0) return stops[0][1];
  const [a, b] = [stops[i - 1], stops[i]];
  return how(a[1], b[1], ease((t - a[0]) / (b[0] - a[0])));
}

/* ── The routine, in seconds after you pass below ── */

const JUMP = 0.26, LAND = 2.3, HOP = 2.72, END = 3.9;
const flight = (t) => (t - JUMP) / (LAND - JUMP);
const poses = [[0, stand], [JUMP - 0.04, coil], [0.46, leap], [0.85, glide], [1.8, glide], [2.16, flare], [LAND + 0.1, land], [HOP - 0.05, coil], [HOP + 0.16, leap], [HOP + 0.45, flare]];
const wings = [[0.36, 0], [0.8, 1], [2.02, 1], [LAND + 0.05, 0], [HOP + 0.08, 0], [HOP + 0.4, 0.85]];
const heights = [[0, roof[1]], [0.12, roof[1] - 17], [0.52, roof[1] + 20], [0.86, next[1] - 20], [1, next[1]]];

function where(t) {
  if (t <= JUMP) return roof;
  if (t >= HOP) {
    // Up over the far edge, then down behind the building
    const u = t - HOP;
    return [next[0] + 9 * u, next[1] - 92 * u + 155 * u * u];
  }
  if (t >= LAND) return next;
  const u = flight(t);
  // Away quickly, steady through the dive, slowing for the landing
  return [mix(roof[0], next[0], mix(u, ease(u), 0.35)), along(heights, u, mix)];
}

/* ── State ── */

const N = 6;
const cloth = () => Array.from({ length: 3 }, () => Array.from({ length: N + 1 }, () => null));
let at = 0, gone = false, behind = false, cape = cloth(), body = null;
export const watcher = { get gone() { return gone; }, get at() { return at; }, get behind() { return behind; } };
export function reset() { at = 0; gone = behind = false; cape = cloth(); body = null; }

const vec = (deg, len) => [Math.sin((deg * Math.PI) / 180) * len, Math.cos((deg * Math.PI) / 180) * len];
const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];

function build(time, me) {
  const t = at ? time - at : 0;
  const [x, y] = where(t);
  let q, up = 0, grounded = true;
  if (!at) {
    // Watching: he gets to his feet as you come closer
    q = blend(crouch, stand, ease((me.x - 1310) / 60));
    q.lean += Math.sin(time * 1.3) * 0.8;
  } else {
    q = along(poses, t, blend);
    up = along(wings, t, mix);
    grounded = t < JUMP || (t > LAND && t < HOP);
    const [bx, by] = where(t + 0.03);
    if (up && t < LAND) q.lean += ((Math.atan2(by - y, Math.max(1, bx - x)) * 180) / Math.PI) * 0.7 * up;
  }
  const leg = (a, b) => { const knee = vec(a, 4.8); return [knee, plus(knee, vec(b, 5))]; };
  const f = leg(q.legF, q.shinF), b = leg(q.legB, q.shinB);
  const drop = Math.max(f[1][1], b[1][1]) + 1;
  // Feet on the roof, or hips on the flight path, with no jump between the two
  const air = grounded ? 0 : ease(t > HOP ? (t - HOP) / 0.3 : Math.min((t - JUMP) / 0.3, (LAND - t) / 0.3));
  const hip = [x, y - mix(drop, 9, air)];
  const chest = plus(hip, vec(180 - q.lean, 8));
  const arm = (a, c) => { const elbow = plus(chest, vec(a, 4)); return [chest, elbow, plus(elbow, vec(c, 4))]; };
  // He looks at you while he waits
  const facing = !at && me.x < x - 6 ? -1 : 1;
  body = {
    hip, chest, up, grounded, floor: y, facing, lean: q.lean,
    head: plus(chest, vec(180 - q.lean + q.head, 3.6)), tilt: q.lean - q.head,
    legs: [[hip, plus(hip, b[0]), plus(hip, b[1])], [hip, plus(hip, f[0]), plus(hip, f[1])]],
    arms: [arm(q.armB, q.handB), arm(q.armF, q.handF)],
  };
}

function hang(dt, time) {
  const { chest, up, lean, grounded, floor } = body;
  const seg = mix(2.7, 3.3, up);
  const gust = -46 - 30 * Math.sin(time * 1.7) - 18 * Math.sin(time * 4.3);
  cape.forEach((line, j) => {
    const pin = plus(chest, vec(90 - lean, (j - 1) * 1.3 - 1));
    for (let i = 0; i <= N; i++) {
      if (!line[i]) { const [x, y] = plus(pin, [-i * 0.7, i * seg]); line[i] = { x, y, px: x, py: y }; }
      const c = line[i];
      if (!i) { [c.x, c.y] = pin; continue; }
      const vx = (c.x - c.px) * 0.972, vy = (c.y - c.py) * 0.972;
      c.px = c.x; c.py = c.y;
      c.x += vx + (gust * (0.5 + i / N) * [1.9, 1.15, 0.5][j]) * dt * dt * (1 + 2.2 * (i / N));
      c.y += vy + 210 * dt * dt;
      if (grounded) {
        // The wind keeps it off his back
        const [tx, ty] = plus(pin, vec([-46, -26, -8][j] + Math.sin(time * 2.1 - i * 0.7 + j) * 9, i * seg));
        c.x += (tx - c.x) * 0.05; c.y += (ty - c.y) * 0.05;
      }
      if (up) {
        // Held open: far wing up and back, near wing down and back, the middle along his legs
        const flap = Math.sin(time * 9 - i * 0.9 + j) * i * 0.7;
        const [tx, ty] = plus(pin, vec(-lean + (j - 1) * (52 - i * 1.5) + flap, i * seg * (j === 1 ? 0.92 : 1.12)));
        c.x += (tx - c.x) * up * 0.2; c.y += (ty - c.y) * up * 0.2;
      }
    }
    for (let pass = 0; pass < 4; pass++) for (let i = 1; i <= N; i++) {
      const a = line[i - 1], c = line[i], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1, k = (d - seg) / d;
      if (i === 1) { c.x -= dx * k; c.y -= dy * k; }
      else { a.x += dx * k * 0.5; a.y += dy * k * 0.5; c.x -= dx * k * 0.5; c.y -= dy * k * 0.5; }
    }
    if (grounded) for (const c of line) if (c.y > floor - 0.4) { c.y = floor - 0.4; c.px += (c.x - c.px) * 0.5; }
  });
}

/** Moves him on. `cue` is told each time he leaps. */
export function step(dt, time, me, cue) {
  if (gone || Math.abs(me.x - 1560) > 520) return;
  if (!at && me.x > roof[0] - 26 && me.x < roof[0] + 160) {
    if (still) { gone = true; return; }
    at = time;
  }
  const t = at ? time - at : 0;
  if (at && t >= JUMP && t - dt < JUMP) cue();
  if (at && t >= HOP && t - dt < HOP) cue();
  behind = t > HOP + 0.3;
  if (t > END) { gone = true; return; }
  build(time, me);
  hang(dt, time);
}

/* ── Drawing ── */

const dark = "#45454b", cloak = "#1f1f22", moon = "#b4b4b8";
function limb(g, pts, w, color) {
  g.strokeStyle = color; g.lineWidth = w; g.lineCap = g.lineJoin = "round";
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
}
const lift = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);

/** One half of the cape: down one edge, along a scalloped hem, back up the middle */
function panel(g, edge, mid, shade, rim) {
  const [a, b] = [edge[N], mid[N]], top = edge[0];
  const fill = g.createLinearGradient(top.x, top.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
  fill.addColorStop(0, shade); fill.addColorStop(1, cloak);
  g.fillStyle = fill;
  g.beginPath(); g.moveTo(top.x, top.y);
  for (const c of edge) g.lineTo(c.x, c.y);
  for (let k = 1; k <= 2; k++) {
    const u = k / 2, m = (k - 0.5) / 2;
    g.quadraticCurveTo(mix(mix(a.x, b.x, m), top.x, 0.24), mix(mix(a.y, b.y, m), top.y, 0.24), mix(a.x, b.x, u), mix(a.y, b.y, u));
  }
  for (const c of [...mid].reverse()) g.lineTo(c.x, c.y);
  g.fill();
  limb(g, edge.map((c) => [c.x, c.y]), 0.9, rim);
  // A fold down the middle of the cloth
  g.globalAlpha *= 0.5; limb(g, edge.slice(1).map((c, i) => [mix(c.x, mid[i + 1].x, 0.5), mix(c.y, mid[i + 1].y, 0.5)]), 0.7, "#56565c"); g.globalAlpha /= 0.5;
}

function figure(g) {
  g.save();
  {
    const { legs, arms, hip, chest, head, tilt, facing, up } = body;
    panel(g, cape[0], cape[1], "#26262a", "#56565c");
    limb(g, arms[0], 1.7, dark);
    limb(g, legs[0], 2.4, "#34343a"); limb(g, legs[1], 2.8, dark);
    limb(g, lift(legs[1], 0.8, -0.4), 0.7, "#7c7c81");
    // Boots
    for (const [, knee, foot] of legs) limb(g, [[mix(knee[0], foot[0], 0.55), mix(knee[1], foot[1], 0.55)], foot, up > 0.5 ? foot : [foot[0] + 1.5, foot[1]]], 2.4, "#45454b");
    // Chest, broad at the shoulders and narrow at the waist
    limb(g, [hip, [mix(hip[0], chest[0], 0.5), mix(hip[1], chest[1], 0.5)]], 3.6, dark);
    limb(g, [[mix(hip[0], chest[0], 0.5), mix(hip[1], chest[1], 0.5)], chest], 5.8, "#56565c");
    limb(g, lift([hip, chest], 1.9, -0.3), 1, moon);
    limb(g, [[hip[0] - 1.2, hip[1] - 0.6], [hip[0] + 1.3, hip[1] - 0.6]], 1, "#7c7c81");
    panel(g, cape[2], cape[1], "#34343a", "#7c7c81");
    limb(g, arms[1], 2, "#56565c"); limb(g, lift(arms[1], 0.5, -0.5), 0.6, moon); limb(g, [arms[1][2], arms[1][2]], 2, "#56565c");
    // Cowl, seen from the side: two ears, brow, eye, jaw
    g.translate(head[0], head[1]); g.rotate((tilt * Math.PI) / 180); g.scale(facing * 0.88, 0.94);
    g.fillStyle = "#34343a";
    g.beginPath(); g.moveTo(-2.6, 3); g.lineTo(-2.7, -0.6); g.lineTo(-2.2, -4.4); g.lineTo(-0.7, -2.6); g.lineTo(0.7, -2.6); g.lineTo(1.7, -4.3); g.lineTo(2.6, -0.8); g.lineTo(2.8, 3); g.fill();
    g.fillStyle = "#b4b4b8"; g.fillRect(0.6, 1.2, 2.2, 2);
    limb(g, [[1.7, -3.8], [2.5, -1]], 0.8, moon);
    g.fillStyle = "#fff"; g.fillRect(0.8, -0.8, 1.6, 1.1);
  }
  g.restore();
}
/* Drawn off to one side first, then snapped to the game's greys so every dot is crisp. */
const SIZE = 96, tones = [31, 52, 69, 86, 124, 180, 255];
const side = document.createElement("canvas");
side.width = side.height = SIZE;
const s = side.getContext("2d", { willReadFrequently: true });
export function draw(g) {
  if (gone || !body) return;
  const [cx, cy] = body.chest;
  const ox = Math.round(cx) - SIZE / 2, oy = Math.round(cy) - SIZE / 2;
  s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, SIZE, SIZE); s.translate(-ox, -oy);
  figure(s);
  const image = s.getImageData(0, 0, SIZE, SIZE), d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 115) { d[i + 3] = 0; continue; }
    let tone = tones[0];
    for (const v of tones) if (Math.abs(v - d[i]) < Math.abs(tone - d[i])) tone = v;
    d[i] = d[i + 1] = tone; d[i + 2] = tone && tone < 255 ? tone + 4 : tone; d[i + 3] = 255;
  }
  s.putImageData(image, 0, 0);
  g.drawImage(side, ox, oy);
}

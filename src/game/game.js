import { education, experience } from "../data";
import "./game.css";
import { cards, html, profile, skillList, wholePage } from "./content.js";
import { T, GROUND, LENGTH, FLAG, zones, gaps, ledges, blocks, bugs, tickets } from "./level.js";
import * as art from "./art.js";

const $ = (s) => document.querySelector(s);
const canvas = $("#stage");
const g = canvas.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(pointer: coarse)").matches;
const DOTS = '900 1px "Doto Variable"', SANS = '600 1px "Archivo Variable"';
// The world is drawn here at one pixel per dot
const world = document.createElement("canvas");
const p = world.getContext("2d");

/* ── State ── */

const me = { x: 3 * T, y: GROUND - 20, w: 10, h: 20, vx: 0, vy: 0, face: 1, ground: true, coyote: 0, buffer: 0, hurt: 0, safe: 3 * T, step: 0 };
const boxes = blocks.map(([x, what, label]) => ({ x: x * T, y: 7 * T, what, label, hit: false, bump: 0 }));
const crawlers = bugs.map(([a, b]) => ({ a: a * T, b: b * T, x: b * T, dir: -1, dead: 0 }));
const stubs = tickets.map(([x, y]) => ({ x: x * T + 3, y: y * T, got: false }));
const floats = [];
// The watcher on the office roof: `at` is when you walked past him
const watcher = { from: [1402, GROUND - 107], to: [1572, GROUND - 95], at: 0, glide: still ? 0 : 1.6, wait: 0.35, smoke: 1.1, gone: false };
const bits = [];
const keys = { left: false, right: false, jump: false };
let titled = true, time = 0, cam = 0, won = false, flag = 0, atFlag = false, sound = true;
try { sound = localStorage.getItem("sound") !== "off"; } catch { /* private window */ }

const paused = () => titled || $("#card").open || $("#page").open;

/* ── Sound: short square-wave notes. Browsers keep it silent until the first tap, which is Play ── */

let audio;
function note(...freqs) {
  if (!sound) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume();
  freqs.forEach((f, i) => {
    const o = audio.createOscillator(), v = audio.createGain(), at = audio.currentTime + i * 0.07;
    o.type = "square"; o.frequency.value = f;
    v.gain.setValueAtTime(0.04, at); v.gain.exponentialRampToValueAtTime(0.001, at + 0.12);
    o.connect(v).connect(audio.destination); o.start(at); o.stop(at + 0.13);
  });
}

/* ── Panels ── */

function release() { keys.left = keys.right = keys.jump = false; }
let openedAt = 0;
function openCard(id) {
  release();
  $("#card-body").innerHTML = html(cards[id], "card-title");
  $("#card").showModal();
  $("#card .close").focus({ preventScroll: true });
  $("#card").scrollTop = 0;
  openedAt = performance.now();
}
function openPage() {
  release();
  $("#page-body").innerHTML = wholePage();
  $("#page").showModal();
  $("#page .close").focus({ preventScroll: true });
  $("#page").scrollTop = 0;
}
let toastOff;
function toast(title, text) {
  const t = $("#toast");
  t.replaceChildren(Object.assign(document.createElement("b"), { textContent: title }), text);
  t.classList.add("on");
  clearTimeout(toastOff);
  toastOff = setTimeout(() => t.classList.remove("on"), 5000);
}
function count() {
  $("#count").innerHTML = `${stubs.filter((s) => s.got).length}/${stubs.length}<span class="long">&nbsp;tickets</span>`;
}

/* ── Rules ── */

const overGap = (x) => gaps.some(([a, b]) => x > a * T && x < b * T);

function step(dt) {
  time += dt;
  const want = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  if (me.hurt < 0.9) me.vx += Math.max(-900 * dt, Math.min(900 * dt, want * 122 - me.vx));
  if (want) me.face = want;
  me.hurt = Math.max(0, me.hurt - dt);
  me.coyote = me.ground ? 0.1 : me.coyote - dt;
  me.buffer -= dt;
  if (me.buffer > 0 && me.coyote > 0) {
    me.vy = -335; me.coyote = me.buffer = 0; me.ground = false; note(330, 440);
  }
  if (!keys.jump && me.vy < -130) me.vy = -130;
  me.vy = Math.min(420, me.vy + 900 * dt);

  // Sideways, against blocks and the sides of pits
  me.x += me.vx * dt;
  me.x = Math.max(4, Math.min(LENGTH * T - 24, me.x));
  for (const b of boxes) {
    if (me.y + me.h > b.y && me.y < b.y + T && me.x + me.w > b.x && me.x < b.x + T) {
      me.x = me.vx > 0 ? b.x - me.w : b.x + T; me.vx = 0;
    }
  }
  if (me.y + me.h > GROUND + 4)
    for (const [a, b] of gaps)
      if (me.x + me.w > a * T - T && me.x < b * T + T) { me.x = Math.max(a * T, Math.min(b * T - me.w, me.x)); }

  // Up and down
  const feet = me.y + me.h;
  me.y += me.vy * dt;
  me.ground = false;
  const land = (y) => { me.y = y - me.h; me.vy = 0; me.ground = true; };
  const cx = me.x + me.w / 2;
  if (me.vy >= 0) {
    const onEdge = !(overGap(me.x) && overGap(me.x + me.w));
    if (me.y + me.h >= GROUND && feet <= GROUND + 4 && onEdge) land(GROUND);
    for (const [x, y, w] of ledges)
      if (feet <= y * T + 1 && me.y + me.h >= y * T && me.x + me.w > x * T && me.x < (x + w) * T) land(y * T);
    for (const b of boxes) if (feet <= b.y + 1 && me.y + me.h >= b.y && me.x + me.w > b.x && me.x < b.x + T) land(b.y);
  } else {
    // Only the block nearest the head gets hit
    const b = boxes.filter((b) => me.y < b.y + T && me.y > b.y && me.x + me.w > b.x && me.x < b.x + T)[0];
    if (b) { me.y = b.y + T; me.vy = 40; strike(b); }
  }
  if (me.ground && !overGap(me.x - 12) && !overGap(me.x + me.w + 12)) me.safe = me.x;
  if (me.y > GROUND + 90) { me.x = me.safe; me.y = GROUND - 60; me.vx = me.vy = 0; me.hurt = 0.8; note(160, 110); }
  me.step = me.ground && Math.abs(me.vx) > 10 ? me.step + Math.abs(me.vx) * dt : 0;

  for (const b of boxes) b.bump = Math.max(0, b.bump - dt * 5);

  for (const c of crawlers) {
    if (c.dead) continue;
    c.x += c.dir * 24 * dt;
    if (c.x < c.a) c.dir = 1;
    if (c.x > c.b) c.dir = -1;
    if (Math.abs(cx - (c.x + 7)) < 11 && me.y + me.h > GROUND - 10 && me.y < GROUND) {
      if (me.vy > 0 || feet < GROUND - 5) {
        c.dead = time; me.vy = -220; me.y = GROUND - 10 - me.h; note(220, 440, 660);
        floats.push({ x: c.x + 7, y: GROUND - 16, at: time });
        if (!still) for (let i = 0; i < 10; i++) bits.push({ x: c.x + 7, y: GROUND - 6, vx: (i - 4.5) * 22, vy: -70 - (i % 3) * 35, c: i % 2 ? "#ffffff" : "#d71921" });
      } else if (!me.hurt) {
        me.hurt = 1.2; me.vx = cx < c.x + 7 ? -150 : 150; me.vy = -150; note(140, 120);
      }
    }
  }
  for (const s of stubs)
    if (!s.got && Math.abs(cx - s.x - 5) < 11 && Math.abs(me.y + 10 - s.y - 5) < 15) { s.got = true; note(660, 880); count(); }

  // The watcher leaves once you pass under him
  if (!watcher.at && me.x > watcher.from[0] - 16 && me.x < watcher.to[0]) { watcher.at = time; note(196, 147); }
  if (watcher.at && !watcher.gone && time > watcher.at + watcher.glide + watcher.wait) { watcher.gone = true; note(98, 82); }

  // The flag
  const near = Math.abs(cx - FLAG * T) < 10;
  if (near && !won) {
    won = true; release(); note(392, 523, 659, 784);
    if (!still) for (let i = 0; i < 44; i++) bits.push({ x: FLAG * T, y: GROUND - 100, vx: (Math.random() - 0.5) * 220, vy: -Math.random() * 180, c: i % 3 ? "#ffffff" : "#d71921" });
    setTimeout(() => !paused() && openCard("contact"), 1100);
  } else if (near && !atFlag && flag >= 1) openCard("contact");
  atFlag = near;
  if (won) flag = Math.min(1, flag + dt * 1.2);
  for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 260 * dt; }
}

function strike(b) {
  b.hit = true; b.bump = 1; note(523, 784);
  if (typeof b.what === "number") toast(...skillList[b.what]);
  else setTimeout(() => !paused() && openCard(b.what), 160);
}

function travel(id) {
  const z = zones.find((z) => z.id === id);
  Object.assign(me, { x: z.x * T, y: GROUND - me.h, vx: 0, vy: 0, hurt: 0, safe: z.x * T, face: 1 });
  cam = null;
  Object.assign(watcher, { at: 0, gone: false });
}

/* ── Drawing ── */

function drawWatcher() {
  const { from, to, at, glide, wait, smoke, gone } = watcher;
  const t = at ? time - at : 0, end = still ? from : to;
  if (!gone) {
    if (at && t < glide) {
      // A hop off the edge, then one long sweep down to the next roof
      const k = t / glide, e = k * k * (3 - 2 * k);
      p.drawImage(art.watcher.gliding, Math.round(from[0] + (to[0] - from[0]) * e) - 13, Math.round(from[1] + (to[1] - from[1]) * e - Math.sin(k * Math.PI) * 20) - 14);
    } else { const [x, y] = at ? end : from; p.drawImage(art.watcher.perched, x - 5, y - 15); }
    return;
  }
  const s = (t - glide - wait) / smoke;
  if (s > 1) return;
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, out = (4 + (i % 4) * 4) * Math.sqrt(s), r = (3 + (i % 3) * 2) * Math.min(1, s * 6) * (1 - s * s);
    p.fillStyle = ["#7c7c81", "#56565c", "#b4b4b8"][i % 3];
    p.beginPath(); p.arc(end[0] + Math.cos(a) * out * 1.5, end[1] - 7 + Math.sin(a) * out * 0.7 - s * 12, Math.max(0, r), 0, 7); p.fill();
  }
}

let scale = 3, css = 1, W = 400, H = 224, mask;
function resize() {
  const d = Math.min(3, devicePixelRatio || 1);
  canvas.width = innerWidth * d; canvas.height = innerHeight * d;
  scale = Math.max(2, Math.floor(Math.min(canvas.height / 212, canvas.width / 190)));
  css = d / scale; // one CSS pixel, in world pixels
  W = world.width = Math.ceil(canvas.width / scale); H = world.height = Math.ceil(canvas.height / scale);
  // Everything but a round hole per world pixel
  const tile = document.createElement("canvas"), t = tile.getContext("2d");
  tile.width = tile.height = scale;
  t.fillRect(0, 0, scale, scale); t.globalCompositeOperation = "destination-out";
  t.beginPath(); t.arc(scale / 2, scale / 2, scale * 0.47, 0, 7); t.fill();
  mask = g.createPattern(tile, "repeat");
}
const box = (c, x, y, w, h) => { p.fillStyle = c; p.fillRect(Math.round(x), Math.round(y), w, h); };
/** Words wait until the dots are down. Sizes are CSS pixels, places are world pixels. */
let words = [];
const say = (s, x, y, size, { font = SANS, color = "#fff", align = "center", plate } = {}) => words.push({ s, x, y, size: size * css, font, color, align, plate });
function setWords(dx, dy) {
  for (const { s, x, y, size, font, color, align, plate } of words) {
    g.font = font.replace("1px", `${size}px`); g.textAlign = align;
    const X = x + dx, Y = y + dy;
    if (plate) {
      const w = g.measureText(s).width + size * 1.1;
      g.fillStyle = plate; g.beginPath(); g.roundRect(X - w / 2, Y - size * 1.12, w, size * 1.6, size * 0.8); g.fill();
    }
    g.fillStyle = color; g.fillText(s, X, Y);
  }
  words = [];
}
function sign(x, lines) {
  const size = 15 * css, h = (lines.length * 20 + 16) * css;
  g.font = SANS.replace("1px", `${size}px`);
  const w = Math.ceil(Math.max(...lines.map((l) => g.measureText(l).width)) + 24 * css);
  box("#7c7c81", x - 1, GROUND - 22, 2, 22);
  boards.push([x - w / 2, GROUND - 22 - h, w, h]);
  lines.forEach((l, i) => say(l, x, GROUND - 22 - h + (23 + i * 20) * css, 15, { color: "#000" }));
}
let boards = [];

function draw() {
  const groundRoom = H > 300 ? Math.max(48, H * 0.3) : 36;
  const lift = Math.round(H - groundRoom - GROUND);
  const target = Math.max(0, Math.min(LENGTH * T - W, me.x - W * 0.4));
  cam = titled ? me.x - W * (W > 300 ? 0.66 : 0.45) : cam === null ? target : cam + (target - cam) * 0.16;
  const left = Math.round(cam);

  p.setTransform(1, 0, 0, 1, 0, 0);
  p.imageSmoothingEnabled = false;
  box("#0d0d0f", 0, 0, W, H);

  // Stars, the moon and a far skyline
  const horizon = GROUND + lift - 20;
  for (let i = 0; i < 70; i++) box(i % 6 ? "#34343a" : "#7c7c81", (((i * 97 - cam * 0.05) % W) + W) % W, (i * 53.7) % (horizon * 0.8), 1, 1);
  const mx = Math.round(W * 0.8), my = Math.max(26, horizon - 128);
  if (!titled) for (let i = -15; i < 15; i++) { const r = Math.floor(Math.sqrt(230 - i * i)); for (let k = -r; k < r; k++) if (k > 3 - i * 0.4 || (k + i) % 2) box(k > 3 - i * 0.4 ? "#56565c" : "#26262a", mx + k, my + i, 1, 1); }
  for (let i = 0; i < 60; i++) {
    const x = i * 26 - cam * 0.25, h = 12 + ((i * 31) % 26);
    if (x < -30 || x > W) continue;
    box("#18181b", x, horizon - h, 18 + ((i * 13) % 9), h + 20);
    for (let k = 0; k < 3; k++) if ((i + k) % 2) box("#45454b", x + 4 + k * 5, horizon - h + 5 + k * 3, 1, 1);
  }

  p.translate(-left, lift);
  const near = (x, w = 200) => x + w > cam && x - 60 < cam + W;
  if (near(219 * T, 60) || cam + W > 196 * T) art.lighthouse(p, 219 * T, GROUND, time, still);
  if (near(36 * T)) art.campus(p, 36.5 * T, GROUND);
  if (near(79 * T)) art.office(p, 80 * T, GROUND);
  if (near(96 * T)) art.tower(p, 1542, GROUND);
  if (near(watcher.from[0], 260)) drawWatcher();
  for (const [x, h] of [[1, 70], [22, 58], [32, 76], [50, 64], [63, 72], [73, 60], [105, 74], [115, 56], [131, 72], [143, 60], [153, 78], [166, 64], [178, 76], [189, 58], [205, 72], [226, 66]]) near(x * T, 40) && !(titled && W < 300) && art.palm(p, x * T, GROUND, h);
  if (near(8 * T)) art.auto(p, 8.5 * T, GROUND);

  // Names of the places, up in the sky
  const wide = innerWidth > 620;
  if (!titled) {
    const roomy = innerWidth > 1000;
    // On a phone or tablet, names start at the left edge of the view you get when you jump to that place
    const size = Math.min(wide ? 88 : 46, (innerWidth - 32) / 7.9);
    const big = (s, sub, at) => {
      const x = roomy ? at : Math.max(0, zones.findLast((z) => z.x * T <= at).x * T - W * 0.4) + 16 * css;
      if (!near(x - 100, 500)) return;
      const y = -lift + (wide ? 150 : 116) * css;
      say(s, x, y, size, { font: DOTS, align: "left" });
      say(sub, x, y + (wide ? 42 : 26) * css, wide ? 18 : 14, { color: "#b4b4b8", align: "left" });
    };
    big(profile.name, wide ? "Software engineer, AI agents and developer tools" : "AI agents and developer tools", 4 * T);
    big("College", education.period, 36 * T);
    big("Syncfusion", experience[0].period, 73 * T);
    big("Projects", "Two of my own, one open source", 131 * T);
    big("Skills", "Each block is a set of tools", 168 * T);
    big("Contact", "Raise the flag", 203 * T);
    if (near(17 * T)) sign(20.4 * T, touch ? ["Hold the arrows to run", "Tap Jump under a", "white block"] : ["Arrow keys to run", "Space to jump", "Hit white blocks", "from below"]);
  }
  if (near(60 * T)) sign(64.4 * T, ["Mind the gap"]);
  if (near(75 * T)) sign(75 * T, ["Bugs ahead", "Jump on them", "to squash them"]);

  // Ground: a bright edge over scattered dots
  const edges = [0, ...gaps.flat(), LENGTH + 40];
  for (let i = 0; i < edges.length; i += 2) {
    const a = edges[i] === 0 ? -60 * T : edges[i] * T, b = edges[i + 1] * T;
    const x0 = Math.max(a, left - 20), x1 = Math.min(b, left + W + 20);
    if (x1 <= x0) continue;
    box("#000", x0, GROUND, x1 - x0, H); box("#ffffff", x0, GROUND, x1 - x0, 1); box("#45454b", x0, GROUND + 2, x1 - x0, 1);
    for (let x = Math.floor(x0 / T); x < x1 / T; x++) {
      if (x * T < a || x * T + 12 > b) continue;
      for (let k = 0; k < 4; k++) box(k ? "#26262a" : "#45454b", x * T + speck(x + k * 9) * 12, GROUND + 6 + k * 9 + speck(x + k) * 8, k ? 1 : 2, 1);
    }
  }
  for (const [x, y, w] of ledges) if (near(x * T, w * T)) { box("#b4b4b8", x * T, y * T, w * T, 2); box("#45454b", x * T + 1, y * T + 3, w * T - 2, 2); }

  // Flag
  const fx = FLAG * T;
  if (near(fx)) {
    const fy = GROUND - 30 - Math.round(flag * 78);
    box("#7c7c81", fx, GROUND - 112, 2, 112); box("#ffffff", fx - 1, GROUND - 116, 4, 4); for (let i = 0; i < 34; i++) box(won ? "#d71921" : "#7c7c81", fx + 2 + i, fy + (still ? 0 : Math.sin(time * 4 - i * 0.25) * 1.5), 1, 20);
  }

  for (const s of stubs) if (!s.got && near(s.x, 10)) p.drawImage(art.ticket, s.x, Math.round(s.y + (still ? 0 : Math.sin(time * 3 + s.x) * 1.5)));

  for (const b of boxes) {
    if (!near(b.x, 16)) continue;
    const y = b.y - Math.round(Math.sin(b.bump * Math.PI) * 5);
    // Corners off, so the block reads as rounded
    const c = b.hit ? "#45454b" : "#ffffff";
    box(c, b.x + 2, y, T - 4, T); box(c, b.x, y + 2, T, T - 4); box(c, b.x + 1, y + 1, T - 2, T - 2);
    if (b.hit) for (const [x, k] of [[4, 7], [5, 8], [6, 9], [7, 8], [8, 7], [9, 6], [10, 5]]) box("#fff", b.x + x, y + k, 2, 2);
    else { box("#000", b.x + 7, y + 3, 2, 6); box("#000", b.x + 7, y + 11, 2, 2); }
    say(b.label, b.x + 8, y - 12 * css, 15, { plate: "#000" });
  }

  for (const c of crawlers) {
    if (c.dead) { const a = time - c.dead; if (a < 0.4) p.drawImage(art.bug[0], Math.round(c.x), GROUND - 4, 14, 4); continue; }
    if (near(c.x, 14)) p.drawImage(art.bug[Math.floor(time * 6) % 2], Math.round(c.x), GROUND - 10);
  }

  // Player: blinks while recovering from a bite
  if (!(me.hurt && Math.floor(time * 14) % 2)) {
    const s = !me.ground ? art.hero.jump : me.step ? art.hero.run[Math.floor(me.step / 11) % 4] : art.hero.idle;
    p.save(); p.translate(Math.round(me.x + me.w / 2), Math.round(me.y)); p.scale(me.face, 1); p.drawImage(s, -6, 0); p.restore();
  }

  for (const f of floats) { const a = time - f.at; if (a < 1.4) say("Squashed", f.x, f.y - 14 - Math.min(18, a * 60), 16); }
  for (const b of bits) if (b.y < GROUND + 60) box(b.c, b.x, b.y, 3, 3);

  // Down onto the screen: the world as dots, then the words
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = false;
  g.drawImage(world, 0, 0, W * scale, H * scale);
  g.fillStyle = mask; g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.fillStyle = "#fff";
  for (const [x, y, w, h] of boards) { g.beginPath(); g.roundRect(x - left, y + lift, w, h, 12 * css); g.fill(); }
  boards = [];
  setWords(-left, lift);

  const here = zones.findLast((z) => me.x >= (z.x - 3) * T) ?? zones[0];
  if (here.id !== shownZone) {
    shownZone = here.id;
    document.querySelectorAll("#zones button").forEach((b) => b.setAttribute("aria-current", b.dataset.zone === here.id));
    $("#zone-pick").value = here.id;
  }
}
let shownZone = "";
/** The same scattered value for the same spot, every frame */
function speck(n) { const v = Math.abs(Math.sin(n * 127.1) * 43758.5); return Math.floor((v % 1) * 8) / 8; }

let last = 0, carry = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (paused()) { carry = 0; if (titled) time += dt; }
  else for (carry += dt; carry >= 1 / 120; carry -= 1 / 120) { step(1 / 120); if (paused()) break; }
  draw();
  requestAnimationFrame(frame);
}

/* ── Controls ── */

const map = { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", ArrowUp: "jump", KeyW: "jump", Space: "jump" };
function press(k, on) {
  if (k === "jump" && on && !keys.jump) me.buffer = 0.12;
  keys[k] = on;
}
addEventListener("keydown", (e) => {
  if ($("#card").open) {
    // Space or Enter moves on, but not the same press that hit the block
    if ((e.code === "Space" || e.code === "Enter") && !e.repeat && e.target.tagName !== "A" && performance.now() - openedAt > 300) { e.preventDefault(); $("#card").close(); }
    return;
  }
  if (paused() || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = map[e.code];
  if (!k || e.target.closest?.("select") || (e.code === "Space" && e.target.closest?.("button:focus-visible"))) return;
  e.preventDefault();
  if (!e.repeat) press(k, true);
});
addEventListener("keyup", (e) => map[e.code] && press(map[e.code], false));
addEventListener("blur", release);
document.querySelectorAll("#pad button").forEach((b) => {
  const set = (on) => (e) => { e.preventDefault(); if (on) b.setPointerCapture(e.pointerId); b.classList.toggle("down", on); press(b.dataset.key, on); };
  b.addEventListener("pointerdown", set(true));
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(t, set(false));
  b.addEventListener("contextmenu", (e) => e.preventDefault());
});

$("#title h1").textContent = profile.name;
$("#pitch").textContent = "I build AI agents and developer tools. Run through my work, squash a few bugs, and open the white blocks.";
$("#help").textContent = touch ? "Run and jump with the on-screen buttons" : "Arrow keys to run, Space to jump";
for (const z of zones) {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: z.name });
  b.dataset.zone = z.id;
  b.onclick = () => { travel(z.id); b.blur(); };
  $("#zones").append(b);
  $("#zone-pick").append(new Option(z.name, z.id));
}
$("#zone-pick").onchange = (e) => { travel(e.target.value); e.target.blur(); };
$("#play").onclick = () => { titled = false; document.body.classList.remove("titled"); cam = null; $("#play").blur(); note(392, 523, 659); };
document.querySelectorAll(".read").forEach((b) => (b.onclick = openPage));
function showSound() {
  $("#sound .long").textContent = sound ? "Sound on" : "Sound off";
  $("#sound").setAttribute("aria-label", sound ? "Sound on" : "Sound off");
  $("#sound").classList.toggle("off", !sound);
}
$("#sound").onclick = (e) => {
  sound = !sound; e.currentTarget.blur(); showSound(); note(523, 784);
  try { localStorage.setItem("sound", sound ? "on" : "off"); } catch { /* private window */ }
};
showSound();
document.querySelectorAll("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("click", (e) => e.target === d && d.close());
  d.addEventListener("close", () => document.activeElement?.blur());
});

document.body.classList.add("titled");
count();
resize();
addEventListener("resize", resize);
Promise.all([DOTS, SANS].map((f) => document.fonts.load(f.replace("1px", "24px")))).finally(() => requestAnimationFrame((t) => { last = t; frame(t); }));

// For the automated play-through
window.game = { watcher, me, keys, press, boxes, stubs, crawlers, travel, get won() { return won; }, get audio() { return audio?.state; } };

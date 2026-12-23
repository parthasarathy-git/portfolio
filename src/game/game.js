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
const PIXEL = '"Jersey 10", monospace';

/* ── State ── */

const me = { x: 3 * T, y: GROUND - 20, w: 10, h: 20, vx: 0, vy: 0, face: 1, ground: true, coyote: 0, buffer: 0, hurt: 0, safe: 3 * T, step: 0 };
const boxes = blocks.map(([x, what, label]) => ({ x: x * T, y: 7 * T, what, label, hit: false, bump: 0 }));
const crawlers = bugs.map(([a, b]) => ({ a: a * T, b: b * T, x: b * T, dir: -1, dead: 0 }));
const stubs = tickets.map(([x, y]) => ({ x: x * T + 3, y: y * T, got: false }));
const floats = [];
const bits = [];
const keys = { left: false, right: false, jump: false };
let titled = true, time = 0, cam = 0, won = false, flag = 0, atFlag = false, sound = false;

const paused = () => titled || $("#card").open || $("#page").open;

/* ── Sound: short square-wave notes, off until asked for ── */

let audio;
function note(...freqs) {
  if (!sound) return;
  audio ??= new AudioContext();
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
  $("#count").textContent = `${stubs.filter((s) => s.got).length}/${stubs.length} tickets`;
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
        floats.push({ x: c.x + 7, y: GROUND - 16, text: "Merged", at: time });
      } else if (!me.hurt) {
        me.hurt = 1.2; me.vx = cx < c.x + 7 ? -150 : 150; me.vy = -150; note(140, 120);
      }
    }
  }
  for (const s of stubs)
    if (!s.got && Math.abs(cx - s.x - 5) < 11 && Math.abs(me.y + 10 - s.y - 5) < 15) { s.got = true; note(660, 880); count(); }

  // The flag
  const near = Math.abs(cx - FLAG * T) < 10;
  if (near && !won) {
    won = true; release(); note(392, 523, 659, 784);
    if (!still) for (let i = 0; i < 44; i++) bits.push({ x: FLAG * T, y: GROUND - 100, vx: (Math.random() - 0.5) * 220, vy: -Math.random() * 180, c: i % 3 ? "#f6c927" : "#f4f1e8" });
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
}

/* ── Drawing ── */

let scale = 3, W = 400, H = 224;
function resize() {
  const d = Math.min(3, devicePixelRatio || 1);
  canvas.width = innerWidth * d; canvas.height = innerHeight * d;
  // Whole-number scale keeps every pixel square
  scale = Math.max(1, Math.floor(Math.min(canvas.height / 212, canvas.width / 190)));
  W = canvas.width / scale; H = canvas.height / scale;
}
const snap = (v) => Math.round(v * scale) / scale;
const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
function text(s, x, y, size, color, align = "center", weight = 400) {
  g.font = `${weight} ${size}px ${PIXEL}`; g.textAlign = align; g.fillStyle = color; g.fillText(s, x, y);
}
function flagText(s, x, y, size, ink, paper) {
  g.font = `400 ${size}px ${PIXEL}`;
  const w = g.measureText(s).width + 8;
  box(paper, x - w / 2, y - size, w, size + 5); text(s, x, y, size, ink, "center");
}
function sign(x, lines) {
  g.font = `400 11px ${PIXEL}`;
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 12, h = lines.length * 10 + 6;
  box("#7a5636", x - 2, GROUND - 24, 4, 24); box("#1b2126", x - w / 2 - 1, GROUND - 24 - h - 1, w + 2, h + 2); box("#f4e6c3", x - w / 2, GROUND - 24 - h, w, h);
  lines.forEach((l, i) => text(l, x, GROUND - 24 - h + 11 + i * 10, 11, "#1b2126"));
}

function draw() {
  const groundRoom = H > 300 ? Math.max(48, H * 0.3) : 36;
  const lift = H - groundRoom - GROUND;
  const target = Math.max(0, Math.min(LENGTH * T - W, me.x - W * (titled ? 0.72 : 0.4)));
  cam = cam === null || titled ? target : cam + (target - cam) * 0.16;
  if (titled) cam = me.x - W * (W > 300 ? 0.66 : 0.45);
  const L = art.light(Math.max(0, Math.min(1, me.x / (LENGTH * T))));

  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.imageSmoothingEnabled = false;

  // Sky in flat bands
  const horizon = GROUND + lift - 34;
  for (let i = 0; i < 9; i++) {
    const y = Math.floor((horizon / 9) * i);
    g.fillStyle = `color-mix(in srgb, ${L.low} ${(i / 8) ** 1.5 * 100}%, ${L.top})`;
    g.fillRect(0, y, W, horizon / 9 + 2);
  }
  if (L.night) {
    g.globalAlpha = L.night;
    for (let i = 0; i < 60; i++) box("#f4f1e8", (i * 97.3) % W, (i * 53.7) % (horizon * 0.75), i % 7 ? 1 : 2, i % 7 ? 1 : 2);
    g.globalAlpha = 1;
  }
  // Sun goes down into the sea by the end of the projects
  const sunY = horizon - (titled && W < 300 ? 60 : 130) + Math.max(0, L.t - 0.3) * 330;
  g.fillStyle = L.t > 0.5 ? "#f7d27a" : "#fff0b8";
  for (let i = -14; i < 14; i++) { const r = Math.floor(Math.sqrt(202 - i * i)); if (sunY + i < horizon) g.fillRect(Math.floor(W * 0.78) - r, Math.floor(sunY) + i, r * 2, 1); }
  // Clouds
  g.globalAlpha = 0.75 * (1 - L.night * 0.8);
  for (let i = 0; i < 6; i++) {
    const x = (((i * 143 - cam * 0.12 - (still ? 0 : time * 3)) % (W + 160)) + W + 160) % (W + 160) - 80, y = horizon - 92 + ((i * 37) % 44);
    if (titled && x < W * 0.6) continue;
    box("#fff", x, y, 44, 6); box("#fff", x + 8, y - 5, 24, 5); box("#fff", x - 6, y + 4, 30, 4);
  }
  g.globalAlpha = 1;
  // City across the water, then the sea
  for (let i = 0; i < 60; i++) {
    const x = i * 26 - cam * 0.25;
    if (x < -30 || x > W) continue;
    const h = 12 + ((i * 31) % 26);
    box(L.far, x, horizon - h, 18 + ((i * 13) % 9), h);
    if (L.night > 0.3) for (let k = 0; k < 3; k++) if ((i + k) % 2) box("#ffd873", x + 4 + k * 5, horizon - h + 5 + k * 3, 2, 2);
  }
  box(L.sea, 0, horizon, W, H - horizon);
  for (let i = 0; i < 40; i++) box("rgb(255 255 255 / 0.25)", (((i * 61 - cam * 0.45 + (still ? 0 : Math.sin(time + i) * 4)) % (W + 20)) + W + 20) % (W + 20) - 10, horizon + 4 + ((i * 7) % 26), 9, 1);

  g.save();
  g.translate(-snap(cam), Math.round(lift));

  // Scenery standing on the beach
  const near = (x, w = 200) => x + w > cam && x - 60 < cam + W;
  for (const [x, h] of [[1, 70], [22, 58], [32, 76], [50, 64], [63, 72], [73, 60], [105, 74], [115, 56], [131, 72], [143, 60], [153, 78], [166, 64], [178, 76], [189, 58], [205, 72], [226, 66]]) near(x * T, 40) && !(titled && W < 300) && art.palm(g, x * T, GROUND, h);
  if (near(8 * T)) art.auto(g, 8.5 * T, GROUND);
  if (near(36 * T)) art.campus(g, 36.5 * T, GROUND, L.night);
  if (near(79 * T)) art.office(g, 80 * T, GROUND, L.night);
  if (near(219 * T, 60)) art.lighthouse(g, 219 * T, GROUND, L.night, time, still);
  else if (L.night > 0.3 && cam + W > 196 * T) art.lighthouse(g, 219 * T, GROUND, L.night, time, still);

  // Names of the places, up in the sky
  if (!titled) {
    const ink = L.night > 0.35 || L.t > 0.66 ? "#fffdf5" : "#1b2126";
    const big = (s, sub, x) => { if (!near(x - 100, 400)) return; text(s, x, 34, 34, ink, "left"); sub && text(sub, x, 47, 12, ink, "left"); };
    big("Parthasarathy M", "Software engineer, AI agents and developer tools", 4 * T);
    big("College", education.period, 36 * T);
    big("Syncfusion", experience[0].period, 73 * T);
    big("Projects", "Two at work, two of my own, one open source", 107 * T);
    big("Skills", "Each block is a set of tools", 168 * T);
    big("Contact", "Raise the flag", 203 * T);
  }
  if (!titled && near(17 * T)) sign(20.4 * T, touch ? ["Hold the arrows to run", "Tap Jump under a", "yellow block"] : ["Arrow keys to run", "Space to jump", "Hit yellow blocks", "from below"]);
  if (near(60 * T)) sign(64.4 * T, ["Mind the gap"]);
  if (near(75 * T)) sign(75 * T, ["Bugs ahead", "Stomp one to", "merge a fix"]);

  // Ground: beach sand over red earth
  const edges = [0, ...gaps.flat(), LENGTH + 40];
  for (let i = 0; i < edges.length; i += 2) {
    const a = edges[i] === 0 ? -60 * T : edges[i] * T, b = edges[i + 1] * T;
    const x0 = Math.max(a, cam - 20), x1 = Math.min(b, cam + W + 20);
    if (x1 <= x0) continue;
    box("#a4533a", x0, GROUND, x1 - x0, H);
    box("#efd49a", x0, GROUND, x1 - x0, 7); box("#d9b774", x0, GROUND + 7, x1 - x0, 2);
    for (let x = Math.floor(x0 / T); x < x1 / T; x++) {
      if (x * T < a || x * T + 9 > b) continue;
      box("#8d4330", x * T + speck(x + 9) * 8, GROUND + 15 + speck(x) * 14, 7, 3);
      box("#b8664a", x * T + ((x * 3) % 6), GROUND + 36 + speck(x + 0.5) * 26, 5, 3);
      box("#d9b774", x * T + ((x * 7) % 11), GROUND + 3, 2, 1);
    }
  }
  for (const [x, y, w] of ledges) if (near(x * T, w * T)) for (let i = 0; i < w; i++) {
    box("#1b2126", (x + i) * T, y * T, T, 9); box("#2f8f86", (x + i) * T + (i ? 0 : 1), y * T + 1, T - (i && i < w - 1 ? 1 : 2), 7); box("#5fb8ac", (x + i) * T + 1, y * T + 1, T - 2, 2);
  }

  // Flag
  const fx = FLAG * T;
  if (near(fx)) {
    box("#1b2126", fx - 1, GROUND - 112, 3, 112); box("#f6c927", fx - 3, GROUND - 117, 7, 6);
    const fy = GROUND - 30 - flag * 78;
    box("#1b2126", fx + 2, fy - 1, 46, 20); box(won ? "#f6c927" : "#f4f1e8", fx + 2, fy, 45, 18);
    text(won ? "Merged" : "Open", fx + 24, fy + 13, 13, won ? "#1d3fbb" : "#56616a", "center");
  }

  for (const s of stubs) if (!s.got && near(s.x, 10)) g.drawImage(art.ticket, s.x, snap(s.y + (still ? 0 : Math.sin(time * 3 + s.x) * 1.5)));

  for (const b of boxes) {
    if (!near(b.x, 16)) continue;
    const y = b.y - Math.round(Math.sin(b.bump * Math.PI) * 5);
    box("#1b2126", b.x, y, T, T); box(b.hit ? "#f4f1e8" : "#f6c927", b.x + 1, y + 1, T - 2, T - 2);
    box(b.hit ? "#d5d0c0" : "#d9a80f", b.x + 1, y + 13, T - 2, 2);
    if (b.hit) { g.fillStyle = "#1d3fbb"; for (const [x, k] of [[4, 7], [5, 8], [6, 9], [7, 8], [8, 7], [9, 6], [10, 5]]) g.fillRect(b.x + x, y + k, 2, 2); }
    else { box("#1b2126", b.x + 7, y + 3, 2, 6); box("#1b2126", b.x + 7, y + 10, 2, 2); }
    flagText(b.label, b.x + 8, y - 8, 11, "#1b2126", "#fffdf5");
  }

  for (const c of crawlers) {
    if (c.dead) { const a = time - c.dead; if (a < 0.4) g.drawImage(art.bug[0], c.x, GROUND - 4, 14, 4); continue; }
    if (near(c.x, 14)) g.drawImage(art.bug[Math.floor(time * 6) % 2], snap(c.x), GROUND - 10);
  }

  // Player: blinks while recovering from a bite
  if (!(me.hurt && Math.floor(time * 14) % 2)) {
    const s = !me.ground ? art.hero.jump : me.step ? art.hero.run[Math.floor(me.step / 11) % 4] : art.hero.idle;
    g.save(); g.translate(snap(me.x + me.w / 2), snap(me.y)); g.scale(me.face, 1); g.drawImage(s, -6, 0); g.restore();
  }

  for (const f of floats) {
    const a = time - f.at; if (a > 1.4) continue;
    g.save(); g.translate(f.x, f.y - Math.min(18, a * 60)); g.rotate(-0.07);
    box("#1d3fbb", -21, -11, 42, 15); box("#fffdf5", -20, -10, 40, 13); text("Merged", 0, 1, 13, "#1d3fbb", "center"); g.restore();
  }
  for (const b of bits) if (b.y < GROUND + 60) box(b.c, b.x, b.y, 4, 3);
  g.restore();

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

$("#title h1").textContent = profile.name.replace(/ (?=\S+$)/, "\u00a0");
$("#pitch").textContent = "I build AI agents and developer tools. Run through my work, stomp a few bugs, and open the yellow blocks.";
$("#help").textContent = touch ? "Run and jump with the on-screen buttons" : "Arrow keys to run, Space to jump";
for (const z of zones) {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: z.name });
  b.dataset.zone = z.id;
  b.onclick = () => { travel(z.id); b.blur(); };
  $("#zones").append(b);
  $("#zone-pick").append(new Option(z.name, z.id));
}
$("#zone-pick").onchange = (e) => { travel(e.target.value); e.target.blur(); };
$("#play").onclick = () => { titled = false; document.body.classList.remove("titled"); cam = null; $("#play").blur(); };
document.querySelectorAll(".read").forEach((b) => (b.onclick = openPage));
$("#sound").onclick = (e) => {
  sound = !sound; e.currentTarget.textContent = sound ? "Sound on" : "Sound off"; e.currentTarget.setAttribute("aria-pressed", sound); e.currentTarget.blur(); note(523, 784);
};
document.querySelectorAll("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("click", (e) => e.target === d && d.close());
  d.addEventListener("close", () => document.activeElement?.blur());
});

document.body.classList.add("titled");
count();
resize();
addEventListener("resize", resize);
document.fonts.load(`400 24px ${PIXEL}`).finally(() => requestAnimationFrame((t) => { last = t; frame(t); }));

// For the automated play-through
window.game = { me, keys, press, boxes, stubs, crawlers, travel, get won() { return won; } };

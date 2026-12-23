// The page's scenery, drawn in code. One canvas pixel is one art pixel; CSS scales it up.
import { auto, hero, lighthouse, palm, sprite } from "./game/art.js";

const R = (g, c, x, y, w, h) => ((g.fillStyle = c), g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)));
// The same scenery on every visit
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Fades between flat colours with a dot pattern, so no colour outside the palette appears */
function dither(g, colors, y0, h, w) {
  const step = h / (colors.length - 1);
  for (let y = 0; y < h; y++) {
    const i = Math.min(colors.length - 2, Math.floor(y / step));
    const t = (y - i * step) / step;
    R(g, colors[i], 0, y0 + y, w, 1);
    g.fillStyle = colors[i + 1];
    for (let x = 0; x < w; x++) if (t > (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16) g.fillRect(x, y0 + y, 1, 1);
  }
}
function disc(g, c, cx, cy, r) {
  for (let y = -r; y <= r; y++) { const s = Math.round(Math.sqrt(r * r - y * y)); R(g, c, cx - s, cy + y, s * 2, 1); }
}
function cloud(g, x, y, s) {
  for (const [dx, dy, w] of [[6, 0, 14], [2, 3, 26], [0, 6, 40], [-6, 9, 52]]) R(g, "#ffd9d0", x + dx * s, y + dy * s, w * s, 3 * s);
}
function skyline(g, w, base, color, light, seed, lo, hi) {
  const r = rand(seed);
  for (let x = -6; x < w; ) {
    const bw = 14 + Math.floor(r() * 20), bh = lo + Math.floor(r() * (hi - lo));
    R(g, color, x, base - bh, bw, bh);
    if (r() > 0.6) R(g, color, x + bw / 2, base - bh - 7, 1, 7);
    if (r() > 0.6) R(g, color, x + 3, base - bh - 4, 6, 4);
    if (light) for (let yy = base - bh + 4; yy < base - 3; yy += 6) for (let xx = x + 3; xx < x + bw - 3; xx += 5) if (r() > 0.72) R(g, light, xx, yy, 2, 3);
    x += bw + (r() > 0.7 ? 3 : 0);
  }
}

export function sky(g, w, h) {
  dither(g, ["#ff6f91", "#ff7c8e", "#ff8a8a", "#ff9a84", "#ffab7d", "#ffbd74", "#ffd06b"], 0, h, w);
  disc(g, "#fff0b3", w * 0.56, h * 0.7, Math.min(42, w * 0.22));
  if (w > 300) { cloud(g, w * 0.86, h * 0.3, 1); cloud(g, w * 0.6, h * 0.5, 1); }
  city(g, w, h);
}
export function city(g, w, h) {
  skyline(g, w, h, "#c04a86", "", 11, 22, 46);
  skyline(g, w, h, "#7d2a7a", "", 29, 14, 34);
  skyline(g, w, h, "#4b1660", "#ffc83d", 5, 8, 24);
}

export function beach(g, w, h) {
  const sea = h - 46, shore = Math.round(Math.max(96, w * 0.44) / 2) * 2;
  dither(g, ["#4b1660", "#7d2a7a", "#c04a86", "#ff8a8a"], 0, sea, w);
  const r = rand(3);
  for (let i = 0; i < w / 7; i++) R(g, "#ffd9d0", r() * w, r() * sea * 0.45, 1, 1);
  R(g, "#0b8f93", 0, sea, w, h - sea);
  for (let y = sea; y < h; y += 5) for (let x = (y * 7) % 23; x < w; x += 23 + ((y * 3) % 11)) R(g, y < sea + 12 ? "#5ff0c0" : "#19a9a5", x, y, 9, 1);
  // Sand, sloping under the water and breaking up at the bottom
  for (let x = 0; x < w; x++) {
    const top = sea - 8 + Math.max(0, x - shore + 30) * 0.42;
    for (let y = Math.round(top); y < h; y++) {
      const t = (y - (h - 26)) / 26;
      if (t > (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16) continue;
      R(g, y < top + 2 ? "#ffe39a" : "#ffbd74", x, y, 1, 1);
    }
  }
  lighthouse(g, 14, sea - 8, 1, 0, true);
  palm(g, shore * 0.5, sea - 8, 58); palm(g, shore * 0.5 + 22, sea - 8, 40);
  if (shore > 170) auto(g, Math.round(shore * 0.62) + 24, sea - 8);
  // A fishing boat
  const bx = Math.round(w * 0.76), by = sea + 1;
  R(g, "#ffc83d", bx, by - 8, 40, 4); R(g, "#ff4f6d", bx + 3, by - 4, 34, 4); R(g, "#2b0b3f", bx + 18, by - 36, 2, 28);
  for (let i = 0; i < 22; i++) R(g, "#fff6ea", bx + 21, by - 34 + i, i * 0.8, 1);
}

export function reef(g, w, h) {
  R(g, "#1c1650", 0, 0, w, h);
  const r = rand(17), cs = ["#ffc83d", "#5ff0c0", "#b9a5ff", "#ff8a8a", "#ff4f9a"];
  const branch = (x, y, len, dir, c, d) => {
    for (let i = 0; i < len; i++) R(g, c, x + dir * i * 0.45, y - i, d ? 3 : 2, 1);
    if (d) { const nx = x + dir * len * 0.45, ny = y - len; branch(nx, ny + 3, len * 0.62, dir - 1, c, d - 1); branch(nx, ny + 3, len * 0.62, dir + 1, c, d - 1); }
  };
  for (let x = 6; x < w; x += 15 + r() * 16) {
    const c = cs[Math.floor(r() * 5)], k = r();
    if (k < 0.45) branch(x, h - 4, 10 + r() * 12, 0, c, 2);
    else if (k < 0.75) { const s = 7 + Math.floor(r() * 8); disc(g, c, x, h - 4, s); for (let i = -s + 3; i < s - 2; i += 4) R(g, "#1c1650", x + i, h - 8 - (i % 3), 1, 2); }
    else for (const dx of [0, 5, 10]) for (let i = 0; i < 18 + dx; i++) R(g, c, x + dx + (Math.floor(i / 4) % 2), h - 4 - i, 2, 1);
  }
  for (let x = 0; x < w; x += 4) R(g, "#ff6f91", x, h - 6 - Math.round(Math.sin(x * 0.09) * 2 + Math.sin(x * 0.031) * 3), 4, 20);
}

export const blend = (from, to) => (g, w, h) => dither(g, [from, to], 0, h, w);

/* ── Things that move ── */

const make = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return c; };
const pal = { a: "#ffc83d", b: "#ff8a4c", c: "#ff6f91", d: "#c04a86", e: "#5ff0c0", f: "#1fae96", k: "#1b0a2b", w: "#fff6ea", v: "#b9a5ff", u: "#8b74e6", n: "#6a5fd6", m: "#fff0b3" };
const paint = (rows) => make(Math.max(...rows.map((r) => r.length)), rows.length, (g) => rows.forEach((r, y) => [...r].forEach((k, x) => pal[k] && R(g, pal[k], x, y, 1, 1))));

const fish = paint(["b...aaaa...", "bb.aaaaaaa.", "bbaaaaaakaa", "bbbaabaaaaa", "bb.aabbaaa.", "b...bbbb..."]);
const small = paint(["c..ccc.", "ccccckc", "c..ddd."]);
const faller = make(24, 38, (g) => {
  for (let y = 0; y < 9; y++) { const s = Math.round(Math.sqrt(1 - ((9 - y) / 9.5) ** 2) * 12); for (let x = -s; x < s; x++) R(g, Math.floor((x + 12) / 6) % 2 ? "#fff6ea" : "#ff4f6d", 12 + x, y, 1, 1); }
  R(g, "#2b0b3f", 15, 9, 1, 17);
  g.drawImage(hero.jump, 5, 18);
  R(g, "#a86b45", 14, 25, 3, 2);
});
const diver = make(22, 26, (g) => {
  g.drawImage(hero.run[0], 5, 6);
  disc(g, "#ffc83d", 11, 11, 7); disc(g, "#8fe9f2", 12, 11, 5); R(g, "#a86b45", 9, 9, 7, 5); R(g, "#1b0a2b", 11, 10, 1, 2); R(g, "#1b0a2b", 14, 10, 1, 2); R(g, "#fff", 9, 7, 2, 1);
  R(g, "#ff8a4c", 6, 17, 11, 2);
});
export const art = {
  faller, diver, fish,
  shoal: make(44, 22, (g) => { for (const [x, y] of [[0, 8], [10, 2], [12, 13], [23, 7], [34, 11], [27, 18]]) g.drawImage(small, x, y); }),
  turtle: paint(["......ffff..........", "....ffeeeeff........", "...feefeefeef...eee.", "..feeefeefeeef.eekee", "..ffffffffffffeeeeee", "..ewwwwwwwwwwe..ee..", ".eee......eee.......", "ee.........eee......"]),
  jelly: paint(["...vvvvvv...", "..vvwvvvvv..", ".vvwvvvvvvv.", ".vvvvvvvvvv.", "vvvvvvvvvvvv", "uuuuuuuuuuuu", ".u.v..v.u.v.", ".u..v.v.u..v", "..u.v.v..u.v", "..u.v..v.u..", ".u..v..v.u..", ".u...v.v..u.", "......v...u."]),
  angler: paint(["..........mm....", ".........mmmm...", "........n.mm....", "n....nnnn.......", "nn.nnnnnnnn.....", "nnnnnnnnwknnn...", "nnnnnnnnwwnnnn..", "nn.nnnnnnnwkwkw.", "n...nnnnnkkkkk..", ".....nnnnnwnwnw.", "......nnnnnn...."]),
};

// Pixel art, drawn from strings so there are no image files to load
const P = {
  H: "#f6c927", h: "#c99a12", S: "#a86b45", s: "#8a5435", K: "#1b2126", T: "#2d4a7c", t: "#213759", W: "#f4f1e8", B: "#c2452d", b: "#8f2f1f",
  G: "#fffdf5", Y: "#f6c927", y: "#d9a80f", I: "#1d3fbb",
};
export function sprite(rows) {
  const c = document.createElement("canvas");
  c.width = Math.max(...rows.map((r) => r.length));
  c.height = rows.length;
  const g = c.getContext("2d");
  rows.forEach((r, y) => [...r].forEach((k, x) => P[k] && ((g.fillStyle = P[k]), g.fillRect(x, y, 1, 1))));
  return c;
}
const body = [
  "....HHHHH...",
  "..HHHHHHHH..",
  ".HHHHHHHHHH.",
  ".HHhKKKKKKH.",
  ".HHhSSSSSS..",
  ".HHhSKSSKS..",
  ".HHhSKSSKS..",
  ".HHhSSSSSS..",
  "..HHhSssS...",
  "..hhHHHHH...",
  "BBhHHHHHHH..",
  "BBhHHHHhHH..",
  "BbhHHHHhHH..",
  "BbhHHHHhSS..",
  ".bhHHHHHHH..",
  "..TTTTTTT...",
];
/* ── The player. Change `look` to change who runs through the level ── */

export const look = { hair: "hood", beard: "none", glasses: false, skin: "brown", top: "yellow" };

const skins = { light: ["#e0ac7e", "#c48e62"], brown: ["#a86b45", "#8a5435"], deep: ["#7a4a2e", "#5f3721"] };
const tops = { yellow: ["#f6c927", "#c99a12"], blue: ["#3f6fd1", "#2b4f9e"], white: ["#eef0ec", "#c3c9c4"], black: ["#3a4248", "#262c31"] };
// Nine rows of head each; R is hair
const heads = {
  short: ["............", "....RRRRR...", "...RRRRRRR..", "..RRRRRRRR..", "..RRRSSSSS..", "..RRSKSSKS..", "..RSSKSSKS..", "...SSSSSSS..", "....SSssS..."],
  side: ["....RRRRRR..", "...RRRRRRRR.", "..RRRRRRRRR.", "..RRRRRRRSR.", "..RRRSSSSS..", "..RRSKSSKS..", "..RSSKSSKS..", "...SSSSSSS..", "....SSssS..."],
  curly: ["...RR.RR.R..", "..RRRRRRRRR.", ".RRRRRRRRRR.", ".RRRRRRRRR..", ".RRRRSSSRS..", "..RRSKSSKS..", "..RSSKSSKS..", "...SSSSSSS..", "....SSssS..."],
  long: ["............", "...RRRRRR...", "..RRRRRRRR..", ".RRRRRRRRR..", ".RRRRSSSSS..", ".RRRSKSSKS..", ".RRRSKSSKS..", ".RRRSSSSSS..", ".RRRSSSsS..."],
};
export function makeHero({ hair, beard, glasses, skin, top }) {
  [P.S, P.s] = skins[skin]; [P.H, P.h] = tops[top];
  P.R = "#1f1a1c"; P.u = "#6b4a3a"; P.F = "#15191c"; P.L = "#dfeef2";
  let rows = body;
  if (heads[hair]) {
    const h = heads[hair].map((r) => [...r]);
    const put = (y, x, k) => { if (h[y][x] !== ".") h[y][x] = k; };
    if (beard !== "none") {
      const k = beard === "stubble" ? "u" : "R";
      for (const x of beard === "moustache" ? [6, 7, 8, 9] : [4, 5, 6, 7, 8, 9]) put(7, x, k);
      if (beard !== "moustache") { for (const x of [4, 5, 7, 8]) put(8, x, k); put(8, 6, k === "R" ? "R" : "s"); }
      if (beard === "full") { h[7][7] = "s"; h[7][8] = "s"; }
    }
    if (glasses) { put(5, 3, "F"); for (const y of [5, 6]) for (const [x, k] of [[4, "F"], [5, "L"], [6, "F"], [7, "F"], [8, "L"], [9, "F"]]) put(y, x, k); }
    rows = [...h.map((r) => r.join("")), "..hhHHHHH...", ...body.slice(10)];
  }
  return {
    idle: sprite([...rows, "..TTT.TTT...", "..TTt.TTt...", "..TTt.TTt...", "..KWWWKWWW.."]),
    run: [
      sprite([...rows, ".TTT...TTT..", ".TTt....TTT.", "KKT.....tTWK", "KW.......WW."]),
      sprite([...rows, "..TTTTTT....", "...TTTTt....", "...TTttW....", "...KWWWW...."]),
      sprite([...rows, "...TTTTTT...", "..tTT.TTT...", ".WtT...TT...", ".KW....KWW.."]),
      sprite([...rows, "..TTTTTT....", "...TTTTt....", "...TTttW....", "...KWWWW...."]),
    ],
    jump: sprite([...rows, ".TTTT.TTTT..", "TTTt...tTTW.", "WTt.....WWK.", "KW.........."]),
  };
}
export const hero = makeHero(look);
export const bug = [
  sprite(["...K......K...", "....K....K....", "...BBBKKBBB...", "..BBBBKKBBBB..", ".BBKBBKKBBKBB.", ".BBBBBKKBBBBB.", ".bBBKBKKBKBBb.", "..bBBBKKBBBb..", ".K.bbbbbbbb.K.", "K...K....K...K"]),
  sprite(["..K........K..", "...K......K...", "...BBBKKBBB...", "..BBBBKKBBBB..", ".BBKBBKKBBKBB.", ".BBBBBKKBBBBB.", ".bBBKBKKBKBBb.", "..bBBBKKBBBb..", "..Kbbbbbbbb.K.", "..K..K..K..K.."]),
];
export const ticket = sprite(["YYYY..YYYY", "YYYYYYYYYY", "YKKKKKKYYY", "YYYYYYYYYy", "YKKKKYYYYy", "YYYYYYYYYy", "YYYYYIIYYy", "YYYYIIYYYy", "yyyyyyyyyy"]);

/* ── Scenery. Every function draws at world pixels, with y growing down ── */

export const lerp = (a, b, t) => a + (b - a) * t;
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
export const mix = (a, b, t) => {
  const [p, q] = [hex(a), hex(b)];
  return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], t))).join(" ")})`;
};
/** The day passes as you walk: morning at college, sunset by the projects, night at the lighthouse */
const day = [
  [0, "#8fd0e6", "#d9eee2", "#4d9fb5", "#a9cfcf"],
  [0.42, "#7cc4e4", "#e6f1dc", "#3f93b3", "#9cc6cc"],
  [0.62, "#f0a36b", "#fbd98e", "#a9695f", "#c98a6d"],
  [0.78, "#6d5a86", "#e8906f", "#574a72", "#7b5f80"],
  [0.92, "#1f2a4a", "#46507c", "#1a2644", "#303b63"],
  [1, "#1f2a4a", "#46507c", "#1a2644", "#303b63"],
];
export function light(t) {
  let i = 0;
  while (i < day.length - 2 && t > day[i + 1][0]) i++;
  const [a, b] = [day[i], day[i + 1]];
  const k = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
  return { t, hi: a[1], hi2: b[1], k, top: mix(a[1], b[1], k), low: mix(a[2], b[2], k), sea: mix(a[3], b[3], k), far: mix(a[4], b[4], k), night: Math.min(1, Math.max(0, (t - 0.72) / 0.18)) };
}
const R = (g, c, x, y, w, h) => ((g.fillStyle = c), g.fillRect(x, y, w, h));

export function palm(g, x, base, h) {
  for (let i = 0; i < h; i += 4) R(g, i % 8 ? "#7a5636" : "#8e6741", x + Math.round((i / h) ** 2 * 7), base - i - 4, 4, 4);
  const tx = x + 8, ty = base - h;
  for (const [dx, drop, len] of [[-1, 0.5, 20], [1, 0.5, 20], [-1, 0.05, 17], [1, 0.05, 17], [-1, 1.2, 13], [1, 1.2, 13]])
    for (let i = 0; i < len; i++) R(g, i % 3 ? "#2f7d53" : "#256745", tx + dx * i, Math.round(ty - 5 + drop * 0.05 * i * i + (drop < 0.2 ? -i * 0.35 : 0)), 2, 3);
  R(g, "#8e5a2c", tx - 3, ty, 3, 3); R(g, "#8e5a2c", tx + 2, ty + 1, 3, 3);
}
/** A Chennai auto-rickshaw */
export function auto(g, x, base) {
  const y = base - 30;
  R(g, "#f2b90c", x + 4, y, 32, 6); R(g, "#f2b90c", x + 2, y + 3, 4, 14); R(g, "#1b2126", x + 34, y + 5, 2, 12);
  R(g, "#33434a", x + 6, y + 6, 28, 11); R(g, "#cfe6ea", x + 30, y + 6, 4, 9);
  R(g, "#2f7d53", x + 1, y + 16, 40, 9); R(g, "#f2b90c", x + 1, y + 16, 40, 2); R(g, "#fff3bf", x + 40, y + 18, 2, 3);
  for (const w of [6, 32]) { R(g, "#1b2126", x + w, y + 22, 8, 8); R(g, "#aab4b8", x + w + 3, y + 25, 2, 2); }
}
export function campus(g, x, base, lit) {
  R(g, "#efe2c4", x, base - 76, 176, 76); R(g, "#b9583a", x - 4, base - 82, 184, 7); R(g, "#d8c69e", x, base - 40, 176, 3);
  for (let i = 0; i < 9; i++) for (const y of [66, 32]) i === 4 && y === 32 ? 0 : R(g, lit > 0.5 ? "#ffe08a" : "#5f8f9d", x + 9 + i * 19, base - y, 9, 16);
  R(g, "#efe2c4", x + 72, base - 96, 32, 24); R(g, "#b9583a", x + 68, base - 101, 40, 6); R(g, "#fffdf5", x + 81, base - 92, 14, 14); R(g, "#1b2126", x + 87, base - 90, 2, 6); R(g, "#1b2126", x + 87, base - 86, 5, 2);
  R(g, "#6b3b27", x + 80, base - 30, 16, 30);
}
export function office(g, x, base, lit) {
  R(g, "#dfe5e6", x, base - 104, 150, 104); R(g, "#1b2126", x, base - 108, 150, 5);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) R(g, (i * 7 + r * 5) % 4 === 0 || lit > 0.5 ? "#ffe08a" : "#4b86a0", x + 8 + i * 20, base - 96 + r * 20, 14, 12);
  R(g, "#1b2126", x + 62, base - 18, 26, 18); R(g, "#8fc3d4", x + 65, base - 15, 9, 15); R(g, "#8fc3d4", x + 76, base - 15, 9, 15);
}
export function lighthouse(g, x, base, night, time, still) {
  const top = base - 150;
  if (night > 0.3) {
    const a = still ? -0.3 : Math.sin(time * 0.5) * 0.35 - 0.2;
    g.save(); g.translate(x + 20, top + 8); g.fillStyle = `rgb(255 232 150 / ${0.28 * night})`;
    for (const d of [Math.PI + a, a]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(d - 0.09) * 420, Math.sin(d - 0.09) * 420); g.lineTo(Math.cos(d + 0.09) * 420, Math.sin(d + 0.09) * 420); g.fill(); }
    g.restore();
  }
  for (let i = 0; i < 8; i++) { const w = 20 + i * 2; R(g, i % 2 ? "#f4f1e8" : "#c2452d", x + 20 - w / 2, top + 22 + i * 16, w, 16); }
  R(g, "#1b2126", x + 5, top + 18, 30, 4); R(g, "#ffe27a", x + 12, top + 4, 16, 14); R(g, "#1b2126", x + 19, top + 4, 2, 14); R(g, "#c2452d", x + 9, top - 1, 22, 5); R(g, "#c2452d", x + 15, top - 5, 10, 4);
  R(g, "#1b2126", x + 14, base - 18, 12, 18);
}

// Pixel art, drawn from strings so there are no image files to load
const P = {
  H: "#ffffff", h: "#b4b4b8", S: "#8c8c91", s: "#6c6c71", K: "#000000", T: "#7c7c81", t: "#5a5a5f", W: "#ffffff", B: "#d71921", b: "#96141a", G: "#ffffff", g: "#6c6c71",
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
  "gghHHHHHHH..",
  "gghHHHHhHH..",
  "gghHHHHhHH..",
  "gghHHHHhSS..",
  ".ghHHHHHHH..",
  "..TTTTTTT...",
];
export const hero = {
  idle: sprite([...body, "..TTT.TTT...", "..TTt.TTt...", "..TTt.TTt...", "..WWWWWWWW.."]),
  run: [
    sprite([...body, ".TTT...TTT..", ".TTt....TTT.", "WWT.....tTWW", "WW.......WW."]),
    sprite([...body, "..TTTTTT....", "...TTTTt....", "...TTttW....", "...WWWWW...."]),
    sprite([...body, "...TTTTTT...", "..tTT.TTT...", ".WtT...TT...", ".WW....WWW.."]),
    sprite([...body, "..TTTTTT....", "...TTTTt....", "...TTttW....", "...WWWWW...."]),
  ],
  jump: sprite([...body, ".TTTT.TTTT..", "TTTt...tTTW.", "WTt.....WWW.", "WW.........."]),
};
export const bug = [
  sprite(["...b......b...", "....b....b....", "...BBBKKBBB...", "..BBBBKKBBBB..", ".BBKBBKKBBKBB.", ".BBBBBKKBBBBB.", ".bBBKBKKBKBBb.", "..bBBBKKBBBb..", ".b.bbbbbbbb.b.", "b...b....b...b"]),
  sprite(["..b........b..", "...b......b...", "...BBBKKBBB...", "..BBBBKKBBBB..", ".BBKBBKKBBKBB.", ".BBBBBKKBBBBB.", ".bBBKBKKBKBBb.", "..bBBBKKBBBb..", "..bbbbbbbbb.b.", "..b..b..b..b.."]),
];
export const ticket = sprite(["GGGG..GGGG", "GGGGGGGGGG", "GKKKKKKGGG", "GGGGGGGGGG", "GKKKKGGGGG", "GGGGGGGGGG", "GGGG..GGGG"]);

/** Someone is watching from the office roof */
export const watcher = {
  perched: sprite(["...T...T...", "...TT.TT...", "...TTTTT...", "...WWTWW...", "...TTTTT...", "...tTTTt...", "..TTtttTT..", ".TTTtttTTT.", ".TTTtttTTT.", "TTTtttttTTT", "TTTtttttTTT", "TTTtt.ttTTT", "TTTtt.ttTTT", "TT.tt.tt.TT", "T..tt.tt..T"]),
  gliding: sprite(["............T.T............", "............TTT............", "...TT.......WTW.......TT...", "TTTTTTTTT..TTTTT..TTTTTTTTT", ".TTTTTTTTTTTtttTTTTTTTTTTT.", "..TTTTTTTTTTtttTTTTTTTTTT..", "...TT.TTTTTTtttTTTTTT.TT...", "....T..TTT.TtttT.TTT..T....", "........T..tt.tt..T........", "...........t...t..........."]),
};

/* ── Scenery, in dim greys so the things you play with stand out ── */

const R = (g, c, x, y, w, h) => ((g.fillStyle = c), g.fillRect(Math.round(x), Math.round(y), w, h));
const far = "#1f1f22", mid = "#34343a", lit = "#7c7c81";

export function palm(g, x, base, h) {
  for (let i = 0; i < h; i += 4) R(g, i % 8 ? mid : "#45454b", x + Math.round((i / h) ** 2 * 7), base - i - 4, 3, 4);
  const tx = x + 8, ty = base - h;
  for (const [dx, drop, len] of [[-1, 0.5, 20], [1, 0.5, 20], [-1, 0.05, 17], [1, 0.05, 17], [-1, 1.2, 13], [1, 1.2, 13]])
    for (let i = 0; i < len; i++) R(g, i % 3 ? "#56565c" : mid, tx + dx * i, ty - 5 + drop * 0.05 * i * i + (drop < 0.2 ? -i * 0.35 : 0), 2, 2);
}
/** A Chennai auto-rickshaw */
export function auto(g, x, base) {
  const y = base - 30;
  R(g, lit, x + 4, y, 32, 5); R(g, lit, x + 2, y + 3, 3, 14); R(g, lit, x + 34, y + 5, 2, 12);
  R(g, "#56565c", x + 1, y + 16, 40, 9); R(g, lit, x + 1, y + 16, 40, 2); R(g, "#fff", x + 40, y + 18, 2, 3);
  for (const w of [6, 32]) { R(g, "#b4b4b8", x + w, y + 22, 8, 8); R(g, "#000", x + w + 3, y + 25, 2, 2); }
}
export function campus(g, x, base) {
  R(g, far, x, base - 76, 176, 76); R(g, mid, x - 4, base - 80, 184, 4); R(g, far, x + 72, base - 98, 32, 24); R(g, mid, x + 68, base - 101, 40, 4);
  for (let i = 0; i < 9; i++) for (const y of [66, 32]) i === 4 ? 0 : R(g, (i * 5 + y) % 3 ? mid : lit, x + 9 + i * 19, base - y, 9, 14);
  R(g, lit, x + 82, base - 93, 12, 12); R(g, "#000", x + 87, base - 91, 2, 6); R(g, "#000", x + 87, base - 87, 5, 2); R(g, "#000", x + 80, base - 30, 16, 30);
}
export function office(g, x, base) {
  R(g, far, x, base - 104, 150, 104); R(g, mid, x, base - 107, 150, 4);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) R(g, (i * 7 + r * 5) % 4 ? mid : lit, x + 8 + i * 20, base - 96 + r * 20, 14, 11);
  R(g, "#000", x + 62, base - 18, 26, 18); R(g, lit, x + 74, base - 18, 2, 18);
}
/** A slim tower next to the office */
export function tower(g, x, base) {
  R(g, far, x, base - 92, 60, 92); R(g, mid, x - 2, base - 95, 64, 4); R(g, mid, x + 47, base - 116, 1, 21);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) R(g, (i * 3 + r * 7) % 5 ? mid : lit, x + 6 + i * 13, base - 85 + r * 16, 8, 8);
}
export function lighthouse(g, x, base, time, still) {
  const top = base - 150, a = still ? -0.3 : Math.sin(time * 0.5) * 0.35 - 0.2;
  g.fillStyle = "#26262a";
  for (const d of [Math.PI + a, a]) { g.beginPath(); g.moveTo(x + 20, top + 10); for (const o of [-0.08, 0.08]) g.lineTo(x + 20 + Math.cos(d + o) * 420, top + 10 + Math.sin(d + o) * 420); g.fill(); }
  for (let i = 0; i < 8; i++) { const w = 20 + i * 2; R(g, i % 2 ? "#b4b4b8" : "#45454b", x + 20 - w / 2, top + 22 + i * 16, w, 16); }
  R(g, lit, x + 5, top + 18, 30, 3); R(g, "#fff", x + 12, top + 4, 16, 14); R(g, lit, x + 9, top - 1, 22, 4); R(g, lit, x + 15, top - 5, 10, 4); R(g, "#000", x + 14, base - 18, 12, 18);
}

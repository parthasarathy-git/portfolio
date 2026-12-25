// The level, in 16-pixel tiles. Row 11 is the ground.
export const T = 16;
export const GROUND = 11 * T;
export const LENGTH = 232;

export const zones = [
  { id: "start", name: "Start", x: 3 },
  { id: "college", name: "College", x: 34 },
  { id: "syncfusion", name: "Syncfusion", x: 72 },
  { id: "projects", name: "Projects", x: 131 },
  { id: "skills", name: "Skills", x: 167 },
  { id: "contact", name: "Contact", x: 203 },
];

export const gaps = [[67, 70], [118, 121], [139, 142], [160, 163]];

// One-way ledges: jump up through them, land on top
export const ledges = [[44, 8, 4], [96, 8, 4], [129, 9, 3], [148, 8, 3]];

export const blocks = [
  [25, "about", "About me"],
  [40, "education", "Degree"],
  [52, "trainee", "First job"],
  [78, "job", "My job"],
  [90, "pipeline", "Bug-fix pipeline"],
  [103, "cost", "LLM costs"],
  [112, "boldcreate", "Boldcreate"],
  [125, "code-studio", "Code Studio"],
  [135, "sidekick", "sidekick"],
  [145, "streak", "Streak"],
  [156, "continue", "Open source"],
  [171, 0, "Languages"],
  [176, 1, "AI and LLMs"],
  [181, 2, "Frontend"],
  [186, 3, "Backend"],
  [191, 4, "Dev tools"],
  [196, 5, "DevOps"],
];

export const bugs = [[54, 62], [81, 88], [92, 101], [122, 128], [149, 154], [164, 169]];

const row = (y, ...xs) => xs.map((x) => [x, y]);
export const tickets = [
  ...row(9, 14, 15, 16),
  ...row(7, 44, 45, 46, 47),
  [66, 8.5], [67, 7.5], [68, 7], [69, 7.5], [70, 8.5],
  ...row(9, 82, 83, 84, 85),
  ...row(7, 96, 97, 98, 99),
  [118, 7.6], [119, 7], [120, 7.6],
  [139, 7.6], [140, 7], [141, 7.6],
  ...row(7, 148, 149, 150),
  [160, 7.6], [161, 7], [162, 7.6],
  ...row(9, 200, 201, 202),
];

export const FLAG = 212;

// What the blocks say. Facts come from src/data.ts, the same file the ticket-board site uses.
import { profile, experience, projects, skills, education } from "../data";
import today from "../assets/streak-today.webp";
import detail from "../assets/streak-detail.webp";
import quit from "../assets/streak-quit.webp";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const para = (s) => `<p>${esc(s)}</p>`;
const list = (a) => `<ul>${a.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
const links = (a) =>
  `<p class="links">${a.map(({ label, url }) => `<a href="${esc(url)}"${/^http|\.pdf$/.test(url) ? ' target="_blank" rel="noreferrer"' : ""}>${esc(label)}</a>`).join("")}</p>`;
const entry = (title, sub, body) => ({ title, sub, body });

const [job, trainee] = experience;

const extra = {
  sidekick: `<pre>→ rm -rf build
Allow bash: rm -rf build? [y/N] n
  Error: the user denied this action
You declined the cleanup, so I've left everything as it is. How would you like to proceed?</pre>`,
  streak: `<div class="shots"><img src="${today}" width="600" height="1283" alt="Streak's Today screen"><img src="${detail}" width="600" height="1283" alt="A habit with a 24-day chain"><img src="${quit}" width="600" height="1283" alt="A quit habit, 18 days clean"></div>`,
};

export const cards = {
  about: entry("Hello", `${profile.role}, ${profile.location}`, para(profile.intro) + links([{ label: "Resume", url: profile.resume }, { label: "GitHub", url: profile.github }])),
  education: entry(education.degree, `${education.school}, ${education.period}`, para(`CGPA ${education.cgpa}`)),
  trainee: entry(trainee.title, `${trainee.company}, ${trainee.period}`, trainee.story.map(para).join("")),
  job: entry(`${job.title}, ${job.company}`, `${job.period}, ${job.place}`, job.story.map(para).join("")),
  pipeline: entry(
    "The bug-fix pipeline",
    "Built for Boldcreate",
    para("A QA ticket filed in BoldDesk starts an agent session by webhook. The agent analyzes the issue, writes the fix, runs the tests and opens a pull request.") +
      para("It handles 30–40 tickets a day, and about 80% of its pull requests are merged the same day without reviewer changes."),
  ),
  cost: entry("30% lower LLM costs", "Boldcreate's agent harness", para("I cut LLM costs by 30% by changing how the agent harness uses models.") + `<div class="bars"><span>Before</span><i></i><span>After</span><i></i></div>`),
  contact: entry(
    "Contact",
    "You made it to the lighthouse",
    para("The best way to reach me is email. I also read messages on LinkedIn.") +
      links([
        { label: profile.email, url: `mailto:${profile.email}` },
        { label: profile.phone, url: `tel:${profile.phone.replace(/\s/g, "")}` },
        { label: "LinkedIn", url: profile.linkedin },
        { label: "GitHub", url: profile.github },
        { label: "Resume", url: profile.resume },
      ]),
  ),
};
for (const p of projects) {
  cards[p.id] = entry(
    p.title,
    `${p.role}. ${p.status}`,
    para(p.summary.replace(" The ticket above is the pipeline I built for it.", " I built its bug-fix pipeline.")) +
      (extra[p.id] ?? "") + list(p.built) + (p.stack ? `<p class="stack">${esc(p.stack.join(", "))}</p>` : "") + (p.links ? links(p.links) : ""),
  );
}

export const skillList = skills;
export const html = (c, id = "") => `<section class="entry"><h2${id && ` id="${id}"`}>${esc(c.title)}</h2>${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ""}${c.body}</section>`;
export const wholePage = () =>
  ["about", "job", "pipeline", "cost", "trainee", ...projects.map((p) => p.id)].map((k) => html(cards[k])).join("") +
  html(entry("Skills", "", list(skills.map(([k, v]) => `${k}: ${v}`)))) +
  html(cards.education) +
  html({ ...cards.contact, sub: "" });
export { profile };

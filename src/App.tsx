import { useEffect, useState, type ReactNode } from "react";
import { profile, experience, earlier, projects, skills, education } from "./data";

const nav = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const wrap = "mx-auto w-full max-w-[1200px] px-6 sm:px-10";
const ease = "transition-colors duration-150 ease-out";

const Ext = ({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`underline decoration-pen/40 decoration-1 underline-offset-4 ${ease} hover:text-pen hover:decoration-pen ${className}`}
  >
    {children}
  </a>
);

/* A small vermilion numeral: the notebook's margin-note mark */
const Mark = ({ n }: { n: number }) => (
  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-pen text-[11px] font-semibold leading-none text-pen tabular-nums">
    {n}
  </span>
);

/* ── Fig. 1: the issue-resolution workflow, drawn as a notebook schematic ── */

type N = { x: number; y: number; w: number; title: string; sub: string; hot?: boolean; mark?: number };
const H = 60;
/* Two rows, no empty corner: the top row is the trigger and the work, the bottom row the check and the result */
const nodes: N[] = [
  { x: 6, y: 16, w: 176, title: "BoldDesk webhook", sub: "ticket from testing", mark: 1 },
  { x: 214, y: 16, w: 176, title: "Agent", sub: "analyzes the ticket", mark: 2 },
  { x: 422, y: 16, w: 176, title: "Fix code", sub: "applies the change" },
  { x: 422, y: 140, w: 176, title: "Run tests", sub: "validates the fix" },
  { x: 6, y: 140, w: 384, title: "Pull request", sub: "opened for review", hot: true, mark: 3 },
];
const edges = ["M182 46 H206", "M390 46 H414", "M510 76 V132", "M422 170 H398"];
const figNotes = [
  "Tickets from the testing team arrive as BoldDesk webhooks",
  "Analysis, fix and tests run autonomously in the agent",
  "About 80% of the pull requests are merged the same day",
];
const steps = ["BoldDesk webhook", "Agent analyzes the ticket", "Fix code", "Run tests", "Pull request"];

function Schematic() {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-[0_1px_2px_rgb(31_27_22/0.04),0_12px_32px_rgb(31_27_22/0.06)] dark:shadow-none">
        <div className="dot-grid px-4 py-6 sm:px-5 sm:py-7">
          <svg viewBox="0 0 600 216" className="hidden w-full sm:block" role="img" aria-label="Workflow: BoldDesk webhook, agent analyzes the ticket, fix code, run tests, pull request">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                <path d="M0 1 L9 5 L0 9" fill="none" className="stroke-ink" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            {edges.map((d) => (
              <path key={d} d={d} fill="none" className="stroke-ink" strokeWidth="1.5" markerEnd="url(#arrow)" />
            ))}
            {nodes.map((n) => (
              <g key={n.title}>
                <rect x={n.x} y={n.y} width={n.w} height={H} rx="10" className={n.hot ? "fill-pen stroke-pen" : "fill-sheet stroke-ink"} strokeWidth="1.5" />
                <text x={n.x + 16} y={n.y + 26} fontFamily="Instrument Sans" fontSize="16" fontWeight="500" className={n.hot ? "fill-on-pen" : "fill-ink"}>
                  {n.title}
                </text>
                <text x={n.x + 16} y={n.y + 45} fontFamily="Instrument Sans" fontSize="13.5" className={n.hot ? "fill-on-pen/80" : "fill-dim"}>
                  {n.sub}
                </text>
                {n.mark && (
                  <g>
                    <circle cx={n.x + n.w} cy={n.y} r="11" className="fill-sheet stroke-pen" strokeWidth="1.25" />
                    <text x={n.x + n.w} y={n.y + 4} textAnchor="middle" fontFamily="Instrument Sans" fontSize="11.5" fontWeight="600" className="fill-pen">
                      {n.mark}
                    </text>
                  </g>
                )}
              </g>
            ))}
          </svg>

          {/* Small screens: the same flow as a vertical list, so text stays readable */}
          <ol className="space-y-2 sm:hidden">
            {steps.map((s, i) => (
              <li
                key={s}
                className={`rounded-[10px] border px-4 py-3 text-[15px] font-medium ${
                  i === steps.length - 1 ? "border-pen bg-pen text-sheet" : "border-ink bg-sheet"
                }`}
              >
                {s}
              </li>
            ))}
          </ol>
        </div>
        <ol className="space-y-2 border-t border-line px-6 py-5">
          {figNotes.map((t, i) => (
            <li key={t} className="flex items-start gap-3 text-sm leading-5 text-soft">
              <Mark n={i + 1} />
              <span>{t}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-sm text-dim">
        Fig. 1, the autonomous bug-fix pipeline I built for Boldcreate at Syncfusion
      </figcaption>
    </figure>
  );
}

/* ── Page sections: title in the left column, content to the right ── */

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={wrap}>
      <div className="grid gap-10 border-t border-line py-20 sm:py-28 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <h2 id={`${id}-t`} className="font-serif text-[40px] leading-[1.05] lg:sticky lg:top-24 lg:self-start">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/* Hero side column: the facts a reader looks for first, all from the resume */
const openSource = projects.find((p) => p.id === "continue");
const glance: [string, string][] = [
  ["Now", `${experience.title} at ${experience.company}, since ${experience.period.replace(" to present", "")}`],
  ["Focus", "AI agent systems and developer tooling"],
  ["Building", "Boldcreate and Syncfusion Code Studio"],
  ["Open source", `OpenRouter provider for Continue, ${openSource?.status.replace("merged, ", "") ?? ""}`],
  ["Based in", profile.location],
];

/* Light by default, dark when the system asks for it; a click saves the reader's choice */
function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  // Follow the device theme live, until the reader picks one themselves
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {}
      if (saved) return;
      document.documentElement.classList.toggle("dark", e.matches);
      setDark(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const flip = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  };
  return (
    <button
      type="button"
      onClick={flip}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-sheet text-soft ${ease} hover:bg-tint hover:text-ink`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </>
        ) : (
          <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
        )}
      </svg>
    </button>
  );
}

export default function App() {

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
        <div className={`${wrap} flex h-16 items-center justify-between gap-6`}>
          <a href="#top" className="text-[16px] font-semibold">
            Parthasarathy M
          </a>
          <div className="flex items-center gap-8">
            <nav aria-label="Sections" className="hidden gap-8 text-[15px] text-soft md:flex">
              {nav.map(([id, label]) => (
                <a key={id} href={`#${id}`} className={`${ease} hover:text-ink`}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href={`mailto:${profile.email}`}
                className={`hidden h-9 items-center rounded-lg bg-ink px-4 text-sm font-medium text-paper md:inline-flex ${ease} hover:bg-ink/85`}
              >
                Email me
              </a>
              <details className="relative md:hidden">
                <summary className="flex h-9 cursor-pointer list-none items-center rounded-lg border border-line bg-sheet px-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  Menu
                </summary>
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-line bg-sheet p-2 shadow-[0_12px_32px_rgb(31_27_22/0.1)] dark:shadow-[0_12px_32px_rgb(0_0_0/0.4)]">
                  {nav.map(([id, label]) => (
                    <a key={id} href={`#${id}`} className={`flex h-10 items-center rounded-lg px-3 text-[15px] ${ease} hover:bg-tint`}>
                      {label}
                    </a>
                  ))}
                  <a href={`mailto:${profile.email}`} className={`flex h-10 items-center rounded-lg px-3 text-[15px] text-pen ${ease} hover:bg-tint`}>
                    Email me
                  </a>
                </div>
              </details>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <div className={`${wrap} grid items-end gap-14 pb-20 pt-16 sm:pb-28 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20`}>
          <div className="enter">
            <h1 className="font-serif text-[48px] leading-[1.02] sm:text-[76px]">{profile.name}</h1>
            <p className="mt-6 max-w-[30rem] text-[20px] leading-[30px]">
              I build {profile.focus}, mostly in TypeScript
            </p>
            <p className="mt-4 max-w-[34rem] leading-[26px] text-soft">{profile.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 items-center rounded-[10px] bg-ink px-6 font-medium text-paper transition-[background-color,transform] duration-150 ease-out hover:bg-ink/85 active:scale-[0.98]"
              >
                Email me
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-[10px] border border-line bg-sheet px-6 font-medium transition-[background-color,transform] duration-150 ease-out hover:bg-tint active:scale-[0.98]"
              >
                GitHub
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-[10px] border border-line bg-sheet px-6 font-medium transition-[background-color,transform] duration-150 ease-out hover:bg-tint active:scale-[0.98]"
              >
                Resume
              </a>
            </div>
          </div>
          <dl className="enter enter-2 divide-y divide-line border-y border-line">
            {glance.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 py-4">
                <dt className="text-[15px] text-dim">{k}</dt>
                <dd className="text-[15px] leading-[22px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Section id="experience" title="Experience">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-[22px] font-medium">
              {experience.title}, {experience.company}
            </h3>
            <p className="text-[15px] text-dim">
              {experience.period}, {experience.place}
            </p>
          </div>

          <div className="mt-10 space-y-12">
            {experience.groups.map((g, i) => (
              <div key={g.title} className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_200px]">
                <div className="border-l border-line pl-5">
                  <h4 className="text-[17px] font-medium">{g.title}</h4>
                  <p className="mt-3 max-w-[64ch] text-[17px] leading-[28px] text-soft">
                    {g.story}
                    {g.note && <sup className="ml-1 text-[11px] font-semibold text-pen">{i + 1}</sup>}
                  </p>
                </div>
                {g.note && (
                  <aside className="ml-5 flex gap-3 lg:ml-0 lg:pt-10">
                    <Mark n={i + 1} />
                    <div>
                      <p className="font-serif text-[32px] leading-none tabular-nums">{g.note.figure}</p>
                      <p className="mt-1 text-[13px] leading-5 text-soft">{g.note.label}</p>
                    </div>
                  </aside>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-line pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-[22px] font-medium">
                {earlier.title}, {earlier.company}
              </h3>
              <p className="text-[15px] text-dim">{earlier.period}</p>
            </div>
            <p className="mt-3 max-w-[64ch] text-[17px] leading-[28px] text-soft">{earlier.story}</p>
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="divide-y divide-line">
            {projects.map((p) => (
              <article key={p.id} className="py-10 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-serif text-[32px] leading-tight">{p.title}</h3>
                  <p className="text-[15px] text-dim first-letter:uppercase">{p.status}</p>
                </div>
                <p className="mt-1 text-[15px] text-soft">{p.role}</p>
                <p className="mt-5 max-w-[60ch] text-[18px] leading-[28px]">{p.summary}</p>
                <ul className="mt-6 space-y-3">
                  {p.built.map((b) => (
                    <li key={b} className="flex max-w-[66ch] gap-3 leading-[26px] text-soft">
                      <span aria-hidden="true" className="mt-[13px] h-px w-3 shrink-0 bg-dim" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                {p.id === "boldcreate" && (
                  <div className="mt-10 max-w-[640px]">
                    <Schematic />
                  </div>
                )}
                {(p.stack || p.links) && (
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
                    {p.stack && <p className="text-dim">{p.stack.join(", ")}</p>}
                    {p.links?.map((l) => (
                      <Ext key={l.url} href={l.url}>
                        {l.label}
                      </Ext>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="divide-y divide-line border-b border-line">
            {[...skills, ["Education", ""] as [string, string]].map(([k, v]) => (
              <div key={k} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
                <dt className="text-dim">{k}</dt>
                <dd className="leading-[26px]">
                  {k === "Education" ? (
                    <>
                      {education.degree}
                      <span className="block text-soft">
                        {education.school}, {education.period}, CGPA <span className="tabular-nums">{education.cgpa}</span>
                      </span>
                    </>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-[44ch] text-[18px] leading-[28px] text-soft">
            The best way to reach me is email. I also read messages on LinkedIn.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className={`mt-6 inline-block break-all font-serif text-[28px] leading-tight underline decoration-pen/40 decoration-1 underline-offset-[6px] sm:text-[44px] ${ease} hover:text-pen hover:decoration-pen`}
          >
            {profile.email}
          </a>
          <dl className="mt-10 grid max-w-md grid-cols-[96px_minmax(0,1fr)] gap-x-4 gap-y-3 text-[15px]">
            <dt className="text-dim">Phone</dt>
            <dd className="tabular-nums">
              <Ext href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</Ext>
            </dd>
            <dt className="text-dim">GitHub</dt>
            <dd>
              <Ext href={profile.github}>parxtaa</Ext>
            </dd>
            <dt className="text-dim">LinkedIn</dt>
            <dd>
              <Ext href={profile.linkedin}>parthasarathyyy-m</Ext>
            </dd>
            <dt className="text-dim">Resume</dt>
            <dd>
              <Ext href={profile.resume}>Open the PDF</Ext>
            </dd>
          </dl>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className={`${wrap} flex h-20 flex-wrap items-center justify-between gap-4 text-sm text-dim`}>
          <span>
            {profile.name}, {profile.location}
          </span>
          <a href="#top" className={`${ease} hover:text-ink`}>
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}

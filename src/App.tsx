import { useEffect, useState, type ReactNode } from "react";
import { profile, experience, projects, skills, education, type Project } from "./data";
import { Board, CostBars, LongTicket, ModelPicker, Phones, Plugs, Terminal } from "./visuals";
import gameShot from "./assets/game.webp";

const nav = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const wrap = "mx-auto w-full max-w-[1360px] px-6 sm:px-10";
const ease = "transition-colors duration-150 ease-out";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`font-medium underline decoration-1 underline-offset-4 ${ease} hover:decoration-2`}
  >
    {children}
  </a>
);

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
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-soft ${ease} hover:bg-tint hover:text-ink`}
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

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`${wrap} py-16 sm:py-24`}>
      <h2 id={`${id}-t`} className="narrow text-[56px] leading-none sm:text-[80px]">
        {title}
      </h2>
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  );
}

/* ── Projects: shared words, but each one is laid out around its own visual ── */

const Head = ({ p }: { p: Project }) => (
  <>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <h3 className="narrow text-[40px] leading-none sm:text-[48px]">{p.title}</h3>
      {p.shipped && <span className="stamp">{p.status}</span>}
    </div>
    <p className="mt-3 text-[15px] opacity-75">
      {p.role}
      {!p.shipped && `. ${p.status}`}
    </p>
  </>
);

const Points = ({ p }: { p: Project }) => (
  <ul className="space-y-3 leading-[26px]">
    {p.built.map((b) => (
      <li key={b} className="border-t border-[color-mix(in_srgb,currentColor_18%,transparent)] pt-3">{b}</li>
    ))}
  </ul>
);

const Meta = ({ p }: { p: Project }) => (
  <div className="mt-6 space-y-3 text-[15px] leading-6">
    {p.stack && <p className="opacity-75">{p.stack.join(", ")}</p>}
    {p.links && (
      <p className="flex flex-wrap gap-x-6 gap-y-2">
        {p.links.map((l) => (
          <Ext key={l.url} href={l.url}>{l.label}</Ext>
        ))}
      </p>
    )}
  </div>
);

const Words = ({ p }: { p: Project }) => (
  <div>
    <Head p={p} />
    <p className="mb-6 mt-5 max-w-[56ch] text-[18px] leading-[28px]">{p.summary}</p>
    <Points p={p} />
    <Meta p={p} />
  </div>
);

function ProjectBlock({ p }: { p: Project }) {
  switch (p.id) {
    case "boldcreate":
      return (
        <article>
          <LongTicket />
          <div className="mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-2">
            <div>
              <Head p={p} />
              <p className="mt-5 max-w-[56ch] text-[18px] leading-[28px]">{p.summary}</p>
              <Meta p={p} />
            </div>
            <Points p={p} />
          </div>
        </article>
      );
    case "code-studio":
      return (
        <article className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[5fr_6fr]">
          <Words p={p} />
          <Plugs />
        </article>
      );
    case "sidekick":
      return (
        <article className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <div className="min-w-0 max-lg:order-last">
            <Terminal />
          </div>
          <Words p={p} />
        </article>
      );
    case "streak":
      // Streak's own colours, in both themes
      return (
        <article className="-mx-6 grid gap-x-12 gap-y-10 overflow-hidden bg-[#dbe1ff] px-6 pt-10 text-[#14181a] [--stamp:49_72_133] sm:mx-0 sm:rounded-2xl sm:px-12 sm:pt-14 lg:grid-cols-[5fr_7fr]">
          <div className="lg:pb-14">
            <Words p={p} />
          </div>
          <div className="self-end">
            <Phones />
          </div>
        </article>
      );
    case "continue":
      return (
        <article className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[6fr_5fr]">
          <Words p={p} />
          <ModelPicker />
        </article>
      );
  }
}

const button =
  "inline-flex h-12 items-center rounded-lg px-6 font-medium transition-[background-color,transform] duration-150 ease-out active:scale-[0.98]";

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-wall">
        <div className={`${wrap} flex h-16 items-center justify-between gap-6`}>
          <a href="#top" className="font-semibold">Parthasarathy M</a>
          <div className="flex items-center gap-4 md:gap-8">
            <nav aria-label="Sections" className="hidden gap-8 text-[15px] text-soft md:flex">
              {nav.map(([id, label]) => (
                <a key={id} href={`#${id}`} className={`${ease} hover:text-ink`}>{label}</a>
              ))}
              <a href={profile.github} target="_blank" rel="noreferrer" className={`${ease} hover:text-ink`}>GitHub</a>
            </nav>
            <ThemeToggle />
            <details className="relative md:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center rounded-lg bg-tint px-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                Menu
              </summary>
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl border border-line bg-sheet p-2 shadow-[0_8px_24px_rgb(0_0_0/0.1)]"
                onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
              >
                {nav.map(([id, label]) => (
                  <a key={id} href={`#${id}`} className={`flex h-11 items-center rounded-lg px-3 ${ease} hover:bg-tint`}>{label}</a>
                ))}
                <a href={profile.github} target="_blank" rel="noreferrer" className={`flex h-11 items-center rounded-lg px-3 ${ease} hover:bg-tint`}>GitHub</a>
                <a href="./game.html" className={`flex h-11 items-center rounded-lg px-3 ${ease} hover:bg-tint`}>Play</a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="top">
        <div className={`${wrap} pb-12 pt-10 sm:pb-16`}>
          <h1 className="name">{profile.name}</h1>
          <div className="mt-8 grid items-start gap-x-16 gap-y-10 lg:mt-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <p className="max-w-[34rem] text-[21px] leading-[31px] lg:text-[28px] lg:leading-[38px]">{profile.intro}</p>
              <p className="mt-5 leading-[26px] text-soft">
                {profile.role} at {experience[0].company}, {profile.location}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className={`${button} bg-ink text-wall hover:bg-ink/85`}>Email me</a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className={`${button} bg-tint hover:bg-ink/15`}>Resume</a>
              </div>
              <a
                href="./game.html"
                className="group mt-10 block max-w-[34rem] overflow-hidden rounded-lg border-2 border-ink bg-ticket text-on-ticket"
              >
                <img src={gameShot} alt="" width={944} height={392} className="block w-full [image-rendering:pixelated]" />
                <span className="flex items-center justify-between gap-4 border-t-2 border-ink px-4 py-3">
                  <span>
                    <span className="narrow block text-[28px] leading-none">Play my portfolio</span>
                    <span className="mt-1 block text-[15px] leading-5">Stomp bugs and find my work</span>
                  </span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </span>
              </a>
            </div>
            <Board />
          </div>
        </div>

        <Section id="experience" title="Experience">
          <div className="space-y-14">
            {experience.map((job, i) => (
              <article key={job.company} className="grid gap-x-16 gap-y-5 border-t-2 border-ink pt-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <div>
                  <h3 className="text-[22px] font-semibold leading-7">{job.company}</h3>
                  <p className="mt-1 text-[17px]">{job.title}</p>
                  <p className="mt-3 text-[15px] leading-6 text-soft">
                    {job.period}
                    {job.place && <span className="block">{job.place}</span>}
                  </p>
                </div>
                <div>
                  <div className="max-w-[62ch] space-y-4 text-[19px] leading-[30px]">
                    {job.story.map((s) => (
                      <p key={s}>{s}</p>
                    ))}
                  </div>
                  {i === 0 && <CostBars />}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="space-y-24 sm:space-y-32">
            {projects.map((p) => (
              <ProjectBlock key={p.id} p={p} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="border-t-2 border-ink">
            {skills.map(([k, v]) => (
              <div key={k} className="grid gap-x-16 gap-y-1 border-b border-line py-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <dt className="text-soft">{k}</dt>
                <dd className="text-[18px] leading-[28px]">{v}</dd>
              </div>
            ))}
            <div className="grid gap-x-16 gap-y-1 py-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <dt className="text-soft">Education</dt>
              <dd className="text-[18px] leading-[28px]">
                {education.degree}
                <span className="block text-[16px] text-soft">
                  {education.school}, {education.period}, CGPA {education.cgpa}
                </span>
              </dd>
            </div>
          </dl>
        </Section>
      </main>

      {/* The last ticket on the board */}
      <section id="contact" aria-labelledby="contact-t" className="mt-8 bg-ticket text-on-ticket">
        <div className={`${wrap} pb-8 pt-16 sm:pt-24`}>
          <h2 id="contact-t" className="narrow text-[56px] leading-none sm:text-[80px]">Contact</h2>
          <p className="mt-6 max-w-[44ch] text-[19px] leading-[30px]">
            The best way to reach me is email. I also read messages on LinkedIn.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="narrow mt-8 inline-block text-[6.4vw] leading-tight underline decoration-2 underline-offset-[6px] hover:decoration-4 sm:text-[min(6.4vw,96px)]"
          >
            {profile.email}
          </a>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t-2 border-dashed border-on-ticket/40 pt-6 text-[16px]">
            <div className="flex flex-wrap gap-x-10 gap-y-3">
              <Ext href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</Ext>
              <Ext href={profile.linkedin}>LinkedIn</Ext>
              <Ext href={profile.github}>GitHub</Ext>
              <Ext href={profile.resume}>Resume</Ext>
            </div>
            <a href="#top" className="font-medium">Back to top</a>
          </div>
        </div>
      </section>
    </>
  );
}

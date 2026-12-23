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
/* One split for the whole page: labels on the left, content on the right, so every section shares an edge */
const split = "grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]";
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
    <section id={id} aria-labelledby={`${id}-t`} className={`${wrap} py-12 sm:py-16`}>
      <h2 id={`${id}-t`} className="narrow text-[48px] leading-none sm:text-[64px]">
        {title}
      </h2>
      <div className="mt-6 sm:mt-8">{children}</div>
    </section>
  );
}

/* ── Projects: one frame for all five; only the picture inside it changes ── */

const pictures: Record<Project["id"], () => JSX.Element> = {
  boldcreate: LongTicket,
  "code-studio": Plugs,
  sidekick: Terminal,
  streak: Phones,
  continue: ModelPicker,
};

function ProjectBlock({ p }: { p: Project }) {
  const Picture = pictures[p.id];
  return (
    <article className={`${split} border-t-2 border-ink pt-6`}>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <h3 className="narrow text-[40px] leading-none">{p.title}</h3>
        <p className="mt-3 text-[17px] leading-6">{p.role}</p>
        <p className={`text-[17px] leading-6 ${p.shipped ? "font-medium text-stamp" : "text-soft"}`}>{p.status}</p>
        {p.stack && <p className="mt-4 max-w-[36ch] text-[15px] leading-6 text-soft">{p.stack.join(", ")}</p>}
        {p.links && (
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {p.links.map((l) => (
              <Ext key={l.url} href={l.url}>{l.label}</Ext>
            ))}
          </p>
        )}
      </div>
      <div className="min-w-0">
        <div className="picture">
          <Picture />
        </div>
        <p className="mt-6 max-w-[62ch] text-[19px] leading-[30px]">{p.summary}</p>
        <ul className="mt-5 text-[17px] leading-[26px]">
          {p.built.map((b) => (
            <li key={b} className="border-t border-line py-3">{b}</li>
          ))}
        </ul>
      </div>
    </article>
  );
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
          <div className={`${split} mt-8 !gap-y-10 lg:mt-10`}>
            <div className="flex flex-col">
              <p className="max-w-[34rem] text-[21px] leading-[31px] lg:text-[28px] lg:leading-[38px]">{profile.intro}</p>
              <p className="mt-5 leading-[26px] text-soft">
                {profile.role} at {experience[0].company}, {profile.location}
              </p>
              <div className="mb-10 mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className={`${button} bg-ink text-wall hover:bg-ink/85`}>Email me</a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className={`${button} bg-tint hover:bg-ink/15`}>Resume</a>
              </div>
              <a
                href="./game.html"
                className="group flex max-w-[34rem] items-center gap-4 border-y border-line py-4 lg:mt-auto"
              >
                <img src={gameShot} alt="" width={216} height={216} className="block h-[72px] w-[72px] rounded-lg [image-rendering:pixelated]" />
                <span className="flex-1">
                  <span className="block font-medium">Play my portfolio</span>
                  <span className="block text-[15px] leading-6 text-soft">The same work, as a small platform game</span>
                </span>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1">
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              </a>
            </div>
            <Board />
          </div>
        </div>

        <Section id="experience" title="Experience">
          <div className="space-y-12">
            {experience.map((job, i) => (
              <article key={job.company} className={`${split} border-t-2 border-ink pt-6`}>
                <div>
                  <h3 className="narrow text-[32px] leading-none">{job.company}</h3>
                  <p className="mt-3 text-[17px] leading-6">{job.title}</p>
                  <p className="text-[17px] leading-6 text-soft">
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
          <div className="space-y-16 sm:space-y-20">
            {projects.map((p) => (
              <ProjectBlock key={p.id} p={p} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills and education">
          <dl className="border-t-2 border-ink">
            {skills.map(([k, v]) => (
              <div key={k} className={`${split} !gap-y-1 border-b border-line py-4`}>
                <dt className="text-[17px] leading-[26px] text-soft">{k}</dt>
                <dd className="text-[17px] leading-[26px]">{v}</dd>
              </div>
            ))}
            <div className={`${split} !gap-y-1 py-4`}>
              <dt className="text-[17px] leading-[26px] text-soft">Education</dt>
              <dd className="text-[17px] leading-[26px]">
                {education.degree}
                <span className="block text-soft">
                  {education.school}, {education.period}, CGPA {education.cgpa}
                </span>
              </dd>
            </div>
          </dl>
        </Section>
      </main>

      {/* The last ticket on the board */}
      <section id="contact" aria-labelledby="contact-t" className="mt-12 bg-ticket text-on-ticket">
        <div className={`${wrap} pb-8 pt-12 sm:pt-16`}>
          <h2 id="contact-t" className="narrow text-[48px] leading-none sm:text-[64px]">Contact</h2>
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

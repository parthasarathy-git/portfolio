import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { education, experience, profile, projects, skills } from "./data";
import { Glyph, type GlyphName } from "./glyphs";
import { Clock, DotField, Runner } from "./live";
import { CostBars, ModelPicker, Phones, Pipeline, Plugs, Terminal } from "./visuals";

/* ── The screens a widget can open, in reading order ── */

const visuals = { boldcreate: Pipeline, "code-studio": Plugs, sidekick: Terminal, streak: Phones, continue: ModelPicker };
const short: Record<string, string> = { "code-studio": "Code Studio", continue: "Open source" };

const atWork = projects.filter((p) => p.atWork), own = projects.filter((p) => !p.atWork);

type Screen = { title: string; body: ReactNode };
const screens = (go: (id: string) => void): Record<string, Screen> => ({
  experience: {
    title: "Experience",
    body: (
      <>
        {experience.map((job, i) => (
          <section className="split" key={job.company}>
            <div>
              <h3>{job.company}</h3>
              <p className="meta">{job.title}<br />{job.period}</p>
            </div>
            <div className="stack">
              {job.story.map((s) => <p key={s}>{s}</p>)}
              {i === 0 && (
                <>
                  <CostBars />
                  <div className="products">
                    {atWork.map((p) => (
                      <button type="button" key={p.id} onClick={() => go(p.id)}>
                        <span className="app"><Glyph name={p.id} /></span>
                        <span><b>{p.title}</b><span className="meta">{p.id === "boldcreate" ? "The bug-fix pipeline and more" : "Four MCP servers and more"}</span></span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        ))}
        <section className="split">
          <div>
            <h3>Education</h3>
            <p className="meta">{education.period}</p>
          </div>
          <p>{education.degree}<br />{education.school}<br />CGPA {education.cgpa}</p>
        </section>
      </>
    ),
  },
  ...Object.fromEntries(
    projects.map((p) => {
      const Visual = visuals[p.id];
      return [p.id, {
        title: p.id === "continue" ? "Open source contributions" : (short[p.id] ?? p.title),
        body: (
          <>
            {p.id === "continue" && <h3 className="sub">{p.title}</h3>}
            {p.atWork && <h3 className="sub">My work at {experience[0].company}</h3>}
            <p className="lead">{p.summary}</p>
            <Visual />
            <section className="split">
              <div>
                <p className="meta">{p.role}<br />{p.status}</p>
                {p.stack && <p className="meta">{p.stack.join(", ")}</p>}
              </div>
              <div className="stack">
                <ul className="built">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
                {p.links && <p className="links">{p.links.map((l) => <a key={l.url} className="pill" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</p>}
              </div>
            </section>
          </>
        ),
      }];
    }),
  ),
  skills: {
    title: "Skills",
    body: skills.map(([name, list]) => (
      <section className="split" key={name}>
        <h3>{name}</h3>
        <p>{list}</p>
      </section>
    )),
  },
  contact: {
    title: "Contact",
    body: (
      <>
        <p className="lead">The best way to reach me is email. I also read messages on LinkedIn.</p>
        <p className="links">
          <a className="pill solid" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="pill" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          <a className="pill" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="pill" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </p>
      </>
    ),
  },
});
const order = ["experience", ...projects.map((p) => p.id), "skills", "contact"];
const fromHash = () => {
  const id = location.hash.slice(1);
  return id === "projects" ? own[0].id : order.includes(id) ? id : null;
};

/** Puts the open screen in the address, so Back closes it and it can be linked. Some embeds don't allow that. */
function address(how: "pushState" | "replaceState", to: string) {
  try { history[how](null, "", to); return true; } catch { return false; }
}

/* ── A screen grows out of the widget that was tapped, and shrinks back into it ── */

/** Screens for work products close into the job they belong to */
const widget = (id: string) => document.querySelector<HTMLElement>(`[data-open="${atWork.some((p) => p.id === id) ? "experience" : id}"]`);
const ease = "cubic-bezier(0.3, 0, 0.1, 1)";

function Panel({ id, onNext, onClose }: { id: string | null; onNext: (id: string) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(id);
  const first = useRef(true);

  const grow = (from: string, reverse: boolean) => {
    const el = widget(from);
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = el?.getBoundingClientRect();
    const round = el ? getComputedStyle(el).borderRadius : "28px";
    const small = r ? `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${round.includes("%") ? `${r.width / 2}px` : round})` : "inset(40% round 28px)";
    const direction = reverse ? "reverse" : "normal";
    ref.current!.querySelector(".inner")!.animate([{ opacity: 0, translate: "0 24px" }, { opacity: 0, translate: "0 24px", offset: 0.35 }, { opacity: 1, translate: "0 0" }], { duration: quick ? 1 : 460, easing: ease, direction, fill: "both" });
    return ref.current!.animate([{ clipPath: small }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], { duration: quick ? 1 : reverse ? 380 : 460, easing: ease, direction, fill: "both" });
  };

  useLayoutEffect(() => {
    const box = ref.current!;
    let current = true;
    if (id) {
      setShown(id);
      if (!box.open) {
        box.showModal();
        if (!first.current) grow(id, false);
        else box.getAnimations({ subtree: true }).forEach((a) => a instanceof CSSAnimation || a.cancel());
      }
      box.scrollTop = 0;
    } else if (box.open) {
      grow(shown!, true).finished.then(() => {
        if (!current) return;
        box.close();
        box.getAnimations({ subtree: true }).forEach((a) => a instanceof CSSAnimation || a.cancel());
        widget(shown!)?.focus({ preventScroll: true });
      }, () => {});
    }
    first.current = false;
    return () => { current = false; };
  }, [id]);

  const all = screens(onNext);
  const screen = shown ? all[shown] : null;
  const next = shown ? order[order.indexOf(shown) + 1] : undefined;
  return (
    <dialog ref={ref} className="panel" aria-labelledby="panel-title" onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div className="inner">
        <div className="bar">
          <button type="button" className="pill" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6" /></svg>Home
          </button>
        </div>
        {screen && (
          <article key={shown}>
            <h2 id="panel-title" className="dots">{screen.title}</h2>
            {screen.body}
            {next && <button type="button" className="next" onClick={() => onNext(next)}><span>Next</span><b className="dots">{all[next].title}</b></button>}
          </article>
        )}
      </div>
    </dialog>
  );
}

/* ── Theme: the device's, unless you tapped the button ── */

type Theme = "dark" | "light";
const system = matchMedia("(prefers-color-scheme: dark)");
const device = (): Theme => (system.matches ? "dark" : "light");
// index.html reads the same key before the first paint
const picked = () => { try { return localStorage.getItem("theme-pick") as Theme | null; } catch { return null; } };
const pick = (theme: Theme | null) => {
  try { if (theme) localStorage.setItem("theme-pick", theme); else localStorage.removeItem("theme-pick"); } catch { /* private window */ }
};

/* ── Home ── */

/** Each widget drifts at its own pace, so the grid never moves as one block */
const drift = (i: number) => ({ "--d": `${6 + ((i * 1.7) % 4)}s`, "--w": `${-i * 1.3}s`, "--i": i }) as CSSProperties;

export default function App() {
  const [open, setOpen] = useState<string | null>(fromHash);
  const [dark, setDark] = useState(() => (picked() ?? device()) === "dark");
  const pushed = useRef(false);

  useEffect(() => {
    const sync = () => { setOpen(fromHash()); if (!fromHash()) pushed.current = false; };
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#000000" : "#e6e6e4");
  }, [dark]);
  useEffect(() => {
    // The device changed its theme: follow it, and let go of any earlier pick
    const follow = () => { pick(null); setDark(device() === "dark"); };
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);
  const flip = () => {
    const theme = dark ? "light" : "dark";
    pick(theme === device() ? null : theme);
    setDark(!dark);
  };

  const show = (id: string) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    pushed.current = address("pushState", `#${id}`);
    setOpen(id);
  };
  const close = () => {
    if (pushed.current) return history.back();
    address("replaceState", location.pathname + location.search);
    setOpen(null);
  };
  const next = (id: string) => { address("replaceState", `#${id}`); setOpen(id); };

  const round = (area: string, i: number, name: GlyphName, label: string, props: { href?: string; onClick?: (e: MouseEvent) => void; target?: string }) => {
    const inside = <><Glyph name={name} /><span>{label}</span></>;
    const shared = { className: `widget round ${area}`, style: drift(i) };
    return props.href ? <a {...shared} {...props} data-open={area} rel={props.target && "noreferrer"}>{inside}</a> : <button type="button" {...shared} onClick={props.onClick}>{inside}</button>;
  };

  return (
    <>
      <DotField dark={dark} />
      <main className="home">
        <header className="name">
          <h1 className="dots">{profile.name}</h1>
          <p>{profile.intro}</p>
        </header>

        <div className="widget face" style={drift(1)}><Clock /></div>

        <a className="widget job" href="#experience" data-open="experience" onClick={show("experience")} style={drift(2)}>
          <span className="meta">Software Engineer</span>
          <span>
            <b className="dots">Syncfusion</b>
            <span className="meta">{experience[0].period}</span>
          </span>
        </a>

        <nav className="widget folder" aria-label="Projects" style={drift(3)}>
          {own.map((p) => (
            <a key={p.id} href={`#${p.id}`} onClick={show(p.id)}>
              <span className="app" data-open={p.id}><Glyph name={p.id} /></span>
              {short[p.id] ?? p.title}
            </a>
          ))}
          <a href={profile.github} target="_blank" rel="noreferrer"><span className="app"><Glyph name="github" /></span>GitHub</a>
        </nav>

        <a className="widget play" href="./game.html" style={drift(4)}>
          <Runner />
          <span><b className="dots">Play</b><span>My portfolio as a game</span></span>
        </a>

        {round("skills", 5, "skills", "Skills", { href: "#skills", onClick: show("skills") })}
        {round("resume", 6, "resume", "Resume", { href: profile.resume, target: "_blank" })}
        {round("contact", 7, "contact", "Contact", { href: "#contact", onClick: show("contact") })}
        {round("theme", 8, "theme", dark ? "Light" : "Dark", { onClick: flip })}
      </main>
      <Panel id={open} onNext={next} onClose={close} />
    </>
  );
}

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { profile, experience, projects, skills, education, type Project } from "./data";
import { CostBars, ModelPicker, Phones, Pipeline, Plugs, Terminal, Tower } from "./visuals";
import { art, beach, blend, city, reef, sky, type Draw } from "./scenes";

const nav = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const wrap = "relative mx-auto w-full max-w-[1200px] px-6 sm:px-10 xl:px-0";
const split = "grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="font-medium underline decoration-2 underline-offset-4 hover:decoration-4">
    {children}
  </a>
);

/** A pixel drawing that fills its box; it redraws when the box changes size */
function Scene({ draw, className = "", style }: { draw: Draw; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const paint = () => {
      const px = innerWidth < 640 ? 2 : 3;
      const w = Math.ceil(c.clientWidth / px), h = Math.ceil(c.clientHeight / px);
      if (!w || !h || (c.width === w && c.height === h)) return;
      c.width = w;
      c.height = h;
      draw(c.getContext("2d")!, w, h);
    };
    const watch = new ResizeObserver(paint);
    watch.observe(c);
    return () => watch.disconnect();
  }, [draw]);
  return <canvas ref={ref} aria-hidden="true" className={`block w-full [image-rendering:pixelated] ${className}`} style={style} />;
}

const urls = Object.fromEntries(Object.entries(art).map(([k, c]) => [k, c.toDataURL()])) as Record<keyof typeof art, string>;
const Sprite = ({ name, size = 3, className = "", style }: { name: keyof typeof art; size?: number; className?: string; style?: CSSProperties }) => (
  <img src={urls[name]} alt="" width={art[name].width * size} height={art[name].height * size} className={`max-w-none [image-rendering:pixelated] ${className}`} style={style} />
);

/** The game's character goes down the page with the reader: umbrella in the air, helmet in the sea */
function Traveller() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const move = () => {
      frame = 0;
      const el = box.current!;
      const page = document.documentElement;
      const y = 96 + (scrollY / Math.max(1, page.scrollHeight - innerHeight)) * (innerHeight - 230);
      el.style.transform = `translateY(${Math.round(y)}px)`;
      el.dataset.wet = String(document.getElementById("projects")!.getBoundingClientRect().top < y + 60);
    };
    const ask = () => (frame ||= requestAnimationFrame(move));
    move();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);
  return (
    <div ref={box} aria-hidden="true" className="traveller pointer-events-none fixed right-6 top-0 z-10 hidden min-[1400px]:block">
      <Sprite name="faller" className="dry" />
      <Sprite name="diver" className="wet" />
    </div>
  );
}

/* ── Projects: each one sits deeper than the last, with its own picture, colour and neighbour ── */

const depths: Record<Project["id"], { picture: () => JSX.Element; water: string; color: string; life: keyof typeof art }> = {
  boldcreate: { picture: Pipeline, water: "#077a82", color: "#ffc83d", life: "shoal" },
  "code-studio": { picture: Plugs, water: "#07667c", color: "#ff8a8a", life: "turtle" },
  sidekick: { picture: Terminal, water: "#0c5077", color: "#5ff0c0", life: "fish" },
  streak: { picture: Phones, water: "#173a6e", color: "#b9a5ff", life: "jelly" },
  continue: { picture: ModelPicker, water: "#1d2660", color: "#ff7fb0", life: "angler" },
};

function ProjectBlock({ p, next, n }: { p: Project; next: string; n: number }) {
  const { picture: Picture, water, color, life } = depths[p.id];
  return (
    <article className="relative" style={{ background: water, "--c": color } as CSSProperties}>
      <div className={`${wrap} ${split} pt-10`}>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h3 className="pixel text-[52px] leading-[0.85] text-[color:var(--c)] sm:text-[64px]">{p.title}</h3>
          <p className="mt-4 text-[17px] leading-6">{p.role}</p>
          <p className="text-[17px] leading-6 text-[color:var(--c)]">{p.status}</p>
          {p.stack && <p className="mt-4 max-w-[34ch] text-[15px] leading-6 text-foam">{p.stack.join(", ")}</p>}
          {p.links && (
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {p.links.map((l) => (
                <Ext key={l.url} href={l.url}>{l.label}</Ext>
              ))}
            </p>
          )}
        </div>
        <div className="min-w-0">
          <div className="picture"><Picture /></div>
          <p className="mt-7 max-w-[60ch] text-[20px] leading-[31px]">{p.summary}</p>
          <ul className="mt-5 space-y-3 text-[17px] leading-[26px] text-foam">
            {p.built.map((b) => (
              <li key={b} className="relative pl-7 before:absolute before:left-0 before:top-2 before:h-2.5 before:w-2.5 before:bg-[color:var(--c)]">{b}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative h-40 overflow-hidden">
        <Scene draw={fades[n]} className="absolute bottom-0 h-24" style={{ background: next }} />
        <div className={`life ${n % 2 ? "back" : ""}`}>
          <Sprite name={life} size={life === "jelly" || life === "angler" ? 5 : 4} className={n % 2 ? "-scale-x-100" : ""} />
        </div>
      </div>
    </article>
  );
}
const waters = [...projects.map((p) => depths[p.id].water), "#1c1650"];
const fades = projects.map((_, i) => blend(waters[i], waters[i + 1]));

const button = "pixel notch inline-flex h-14 items-center px-6 text-[28px] leading-none transition-transform duration-100 hover:-translate-y-0.5 active:translate-y-0.5";
const heading = "pixel text-[72px] leading-[0.8] sm:text-[112px]";

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-night text-white">
        <div className={`${wrap} flex h-14 items-center justify-between gap-6`}>
          <a href="#top" className="pixel text-[26px]">Parthasarathy M</a>
          <nav aria-label="Sections" className="hidden items-center gap-8 text-[15px] md:flex">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-mango">{label}</a>
            ))}
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-mango">GitHub</a>
            <a href="./game.html" className="text-mango hover:text-white">Play</a>
          </nav>
          <details className="relative md:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center px-2 font-medium [&::-webkit-details-marker]:hidden">Menu</summary>
            <div
              className="absolute right-0 mt-1 w-48 bg-night p-2"
              onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
            >
              {nav.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="flex h-11 items-center px-3 hover:text-mango">{label}</a>
              ))}
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex h-11 items-center px-3 hover:text-mango">GitHub</a>
              <a href="./game.html" className="flex h-11 items-center px-3 text-mango">Play</a>
            </div>
          </details>
        </div>
      </header>
      <Traveller />

      <main id="top">
        {/* Dawn over the city */}
        <div className="relative bg-[#ff8a8a] text-night">
          <Scene draw={sky} className="absolute inset-0 h-full" />
          <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] gap-x-12 lg:min-h-[calc(100svh-56px)] lg:grid-cols-[minmax(0,1fr)_340px]`}>
            <div className="pt-12 lg:pb-52 lg:pt-[max(3rem,9svh)]">
              <h1 className="name">{profile.name.replace(/ (\S+)$/, "\u00a0$1")}</h1>
              <p className="mt-8 max-w-[35rem] text-[20px] font-medium leading-[30px] lg:text-[23px] lg:leading-[34px]">{profile.intro}</p>
              <p className="mt-4 text-[17px] leading-[26px]">
                {profile.role} at {experience[0].company}, {profile.location}
              </p>
              <div className="relative mt-8 flex flex-wrap gap-3">
                <Sprite name="faller" size={2} className="absolute -top-7 right-0 lg:hidden" />
                <a href="./game.html" className={`${button} bg-night text-mango`}>Play my portfolio</a>
                <a href={`mailto:${profile.email}`} className={`${button} bg-white`}>Email me</a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className={`${button} bg-white`}>Resume</a>
              </div>
            </div>
            <div className="lg:contents">
              <Scene draw={city} className="relative -mx-6 -mb-px mt-4 h-28 !w-[calc(100%+3rem)] sm:-mx-10 sm:!w-[calc(100%+5rem)] lg:hidden" />
              <Tower />
            </div>
          </div>
        </div>

        {/* Down in the streets */}
        <section id="experience" aria-labelledby="experience-t" className="bg-plum pb-8 pt-20 text-white">
          <div className={wrap}>
            <h2 id="experience-t" className={`${heading} text-rose`}>Experience</h2>
            <div className="mt-14 space-y-16">
              {experience.map((job, i) => (
                <article key={job.company} className={split}>
                  <div>
                    <h3 className="pixel text-[40px] leading-[0.9] text-mango">{job.company}</h3>
                    <p className="mt-3 text-[17px] leading-6">{job.title}</p>
                    <p className="text-[17px] leading-6 text-blush">
                      {job.period}
                      {job.place && <span className="block">{job.place}</span>}
                    </p>
                  </div>
                  <div>
                    <div className="max-w-[60ch] space-y-4 text-[20px] leading-[31px]">
                      {job.story.map((s) => (
                        <p key={s}>{s}</p>
                      ))}
                    </div>
                    {i === 0 && <CostBars />}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <div className="bg-plum">
          <Scene draw={beach} className="h-[400px] sm:h-[680px]" />
        </div>

        {/* Under water */}
        <section id="projects" aria-labelledby="projects-t" className="text-white" style={{ background: waters[0] }}>
          <Scene draw={surface} className="h-16" />
          <div className={`${wrap} pb-10 pt-8`}>
            <h2 id="projects-t" className={`${heading} text-white`}>Projects</h2>
          </div>
          {projects.map((p, i) => (
            <ProjectBlock key={p.id} p={p} n={i} next={waters[i + 1]} />
          ))}
        </section>

        <section id="skills" aria-labelledby="skills-t" className="bg-[#1c1650] pb-12 pt-12 text-white">
          <div className={wrap}>
            <h2 id="skills-t" className={`${heading} text-mint`}>Skills and education</h2>
            <dl className="mt-14 space-y-9">
              {skills.map(([k, v]) => (
                <div key={k} className={`${split} !gap-y-2`}>
                  <dt className="text-[17px] leading-8 text-lilac">{k}</dt>
                  <dd className="pixel text-[28px] leading-8 sm:text-[32px]">{v}</dd>
                </div>
              ))}
              <div className={`${split} !gap-y-2`}>
                <dt className="text-[17px] leading-8 text-lilac">Education</dt>
                <dd>
                  <span className="pixel text-[28px] leading-8 sm:text-[32px]">{education.degree}</span>
                  <span className="mt-1 block text-[17px] leading-[26px] text-foam">
                    {education.school}, {education.period}, CGPA {education.cgpa}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      {/* The reef at the bottom */}
      <section id="contact" aria-labelledby="contact-t" className="bg-rose text-night">
        <Scene draw={reef} className="h-[180px] sm:h-[240px]" />
        <div className={`${wrap} pb-10 pt-10`}>
          <h2 id="contact-t" className={heading}>Contact</h2>
          <p className="mt-8 max-w-[44ch] text-[20px] font-medium leading-[31px]">
            The best way to reach me is email. I also read messages on LinkedIn.
          </p>
          <a href={`mailto:${profile.email}`} className="pixel mt-6 inline-block text-[5.9vw] leading-tight underline decoration-2 underline-offset-[6px] hover:text-white sm:text-[min(6.4vw,84px)]">
            {profile.email}
          </a>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
            <div className="flex flex-wrap gap-x-10 gap-y-3">
              <Ext href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</Ext>
              <Ext href={profile.linkedin}>LinkedIn</Ext>
              <Ext href={profile.github}>GitHub</Ext>
              <Ext href={profile.resume}>Resume</Ext>
            </div>
            <a href="#top" className="font-medium">Back to the surface</a>
          </div>
        </div>
      </section>
    </>
  );
}
const surface = blend("#0b8f93", waters[0]);

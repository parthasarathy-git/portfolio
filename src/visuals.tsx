import { useState } from "react";
import { board } from "./data";
import today from "./assets/streak-today.webp";
import detail from "./assets/streak-detail.webp";
import quit from "./assets/streak-quit.webp";

/* ── Hero: one day of the bug-fix pipeline, a ticket per QA ticket ── */

const merged = board.tickets - board.open.length;

const Tick = () => (
  <svg viewBox="0 0 20 16" className="tick" aria-hidden="true">
    <path d="M2 8l5.5 5.5L18 2.5" />
  </svg>
);

export function Board() {
  return (
    <figure>
      <div
        role="img"
        aria-label={`A board of ${board.tickets} tickets: ${merged} merged, ${board.open.length} still open`}
        className="grid grid-cols-7 gap-1.5 sm:gap-2"
      >
        {Array.from({ length: board.tickets }, (_, i) => {
          const open = board.open.includes(i + 1);
          return (
            <div key={i} aria-hidden="true" className={`ticket ${open ? "open" : ""}`}>
              <span className="no">{i + 1}</span>
              {!open && <Tick />}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] leading-6">
        <span className="flex items-center gap-2">
          <i className="h-4 w-4 rounded-sm bg-ticket" /> {merged} merged the same day, no reviewer changes
        </span>
        <span className="flex items-center gap-2">
          <i className="h-4 w-4 rounded-sm border border-ink/40" /> {board.open.length} still open
        </span>
        <span className="text-soft">A typical day, illustrated</span>
      </figcaption>
    </figure>
  );
}

/* ── Experience: LLM cost before and after, drawn to scale ── */

export function CostBars() {
  return (
    <figure className="mt-8">
      <figcaption className="text-[19px] leading-[30px]">
        I cut LLM costs by 30% by changing how the agent harness uses models
      </figcaption>
      <div className="mt-3 grid grid-cols-[56px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 text-[15px]">
        <span className="text-soft">Before</span>
        <div className="h-8 rounded bg-tint" />
        <span>After</span>
        <div className="h-8 w-[70%] rounded bg-ticket" />
      </div>
    </figure>
  );
}

/* ── Boldcreate: the pipeline as one long ticket ── */

const parts = [
  ["QA ticket", "Filed in BoldDesk, sent on by webhook"],
  ["Analyze", "An agent session starts and works out the issue"],
  ["Fix", "The agent writes the code change"],
  ["Test", "It runs the tests against the fix"],
  ["Pull request", "Opened for review"],
];

export function LongTicket() {
  return (
    <ol className="grid w-full lg:grid-cols-[1fr_1fr_1fr_1fr_1.15fr]" aria-label="How a ticket becomes a pull request">
      {parts.map(([title, text], i) => (
        <li key={title} className="part flex min-h-[112px] items-start justify-between gap-4 px-5 py-5 lg:min-h-[216px] lg:flex-col">
          <div>
            <p className="narrow text-[28px] leading-none">{title}</p>
            <p className="mt-3 max-w-[24ch] text-[15px] leading-[21px]">{text}</p>
          </div>
          {i === parts.length - 1 && <span className="stamp !text-[24px]">Merged</span>}
        </li>
      ))}
    </ol>
  );
}

/* ── Code Studio: four MCP servers between the agent and the outside ── */

export function Plugs() {
  const ys = [54, 118, 182, 246];
  return (
    <svg viewBox="0 0 560 300" className="w-full max-w-[620px]" role="img" aria-label="An AI agent in Code Studio connected through four MCP servers to external tools and services">
      <rect x="1" y="1" width="188" height="298" rx="12" className="fill-sheet stroke-ink/20" strokeWidth="2" />
      <text x="24" y="42" fontSize="20" fontWeight="600" className="fill-ink">Code Studio</text>
      <rect x="24" y="118" width="142" height="64" rx="8" className="fill-ink" />
      <text x="95" y="157" textAnchor="middle" fontSize="20" fontWeight="500" className="fill-wall">AI agent</text>
      {ys.map((y) => (
        <g key={y}>
          <path d={`M166 150 C 236 150 210 ${y} 272 ${y}`} fill="none" className="stroke-ink" strokeWidth="3" />
          <rect x="272" y={y - 22} width="112" height="44" rx="6" className="fill-ticket" />
          <text x="328" y={y + 7} textAnchor="middle" fontSize="20" wordSpacing="3" className="narrow fill-on-ticket">MCP server</text>
          <path d={`M384 ${y - 9} h24 M384 ${y + 9} h24`} className="stroke-ink" strokeWidth="5" />
        </g>
      ))}
      <rect x="400" y="16" width="159" height="268" rx="12" className="fill-sheet stroke-ink/20" strokeWidth="2" />
      <text x="480" y="134" textAnchor="middle" fontSize="20" fontWeight="500" className="fill-ink">
        <tspan x="480">Developer</tspan>
        <tspan x="480" dy="26">tools and</tspan>
        <tspan x="480" dy="26">services</tspan>
      </text>
    </svg>
  );
}

/* ── sidekick: its own recorded session, from docs/screenshots/safety.png in the repo ── */

const session: [string, string][] = [
  ["text-[#dfe3e4]", "I'll save the notes one level up."],
  ["text-[#8fb8e8]", "→ write ../notes.txt (5 bytes)"],
  ["text-[#f0c55b]", "Allow write_file: write ../notes.txt (5 bytes)? [y/N] y"],
  ["text-[#f08f80]", "  Error: path \"../notes.txt\" is outside the project folder"],
  ["text-[#dfe3e4]", "That's outside the project. Cleaning the build folder instead."],
  ["text-[#8fb8e8]", "→ rm -rf build"],
  ["text-[#f0c55b]", "Allow bash: rm -rf build? [y/N] n"],
  ["text-[#f08f80]", "  Error: the user denied this action"],
  ["text-[#dfe3e4]", "You declined the cleanup, so I've left everything as it is. How would you like to proceed?"],
];

export function Terminal() {
  return (
    <figure className="w-full">
      <div className="rounded-lg bg-[#121516] p-5 font-mono text-[13px] leading-6 sm:px-7 sm:py-5 sm:text-[14px] sm:leading-[26px]">
        <p className="text-[#dfe3e4]">
          <span className="text-[#9aa4a7]">~/demo $</span> sidekick -p "Tidy up the project"
        </p>
        {session.map(([color, text]) => (
          <p key={text} className={`whitespace-pre-wrap break-words ${color}`}>
            {text}
          </p>
        ))}
      </div>
      <figcaption className="mt-3 text-sm leading-5 text-soft">
        Output from sidekick's scripted safety demo: it's stopped at the folder's edge, then told no
      </figcaption>
    </figure>
  );
}

/* ── Streak: real screenshots from the app ── */

const shots = [
  [today, "Streak's Today screen: two of three habits done, with chains of 24, 12 and 5 days"],
  [detail, "A habit's page: 24 days in a row, with a December calendar"],
  [quit, "A quit habit: 18 days and 9 hours clean, with logged slips"],
];

export function Phones() {
  return (
    <div className="flex w-full max-w-[660px] justify-center gap-3 self-end sm:gap-6">
      {shots.map(([src, alt], i) => (
        <div
          key={alt}
          className={`aspect-[600/1080] min-w-0 flex-1 overflow-hidden rounded-t-[20px] border-x-[5px] border-t-[5px] border-[#14181a] bg-[#14181a] sm:rounded-t-[28px] sm:border-x-[7px] sm:border-t-[7px] ${
            i === 2 ? "hidden sm:block" : ""
          }`}
        >
          <img src={src} alt={alt} width={600} height={1283} loading="lazy" className="block w-full rounded-t-[14px] sm:rounded-t-[20px]" />
        </div>
      ))}
    </div>
  );
}

/* ── Continue: a small working fuzzy search over model names ── */

const models = [
  "anthropic/claude-sonnet-4",
  "deepseek/deepseek-chat",
  "google/gemini-2.5-flash",
  "google/gemini-2.5-pro",
  "meta-llama/llama-3.3-70b-instruct",
  "mistralai/mistral-large",
  "openai/gpt-4o",
  "openai/gpt-4o-mini",
  "qwen/qwen3-coder",
];

/** Positions of the query's letters in the name, in order, or null when they don't all appear */
function match(name: string, query: string): number[] | null {
  const hits: number[] = [];
  let from = 0;
  for (const ch of query.toLowerCase().replace(/\s/g, "")) {
    const at = name.indexOf(ch, from);
    if (at < 0) return null;
    hits.push(at);
    from = at + 1;
  }
  return hits;
}

export function ModelPicker() {
  const [query, setQuery] = useState("gmn");
  const found = models.flatMap((name) => {
    const hits = match(name, query);
    return hits ? [{ name, hits }] : [];
  });
  return (
    <figure className="w-full max-w-[520px]">
      <div className="rounded-lg bg-sheet p-3">
        <label htmlFor="model-search" className="sr-only">Search models</label>
        <input
          id="model-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search models"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="h-12 w-full rounded-lg bg-tint px-4 text-[17px] placeholder:text-dim"
        />
        <ul className="mt-2 h-[200px] overflow-y-auto" aria-live="polite" tabIndex={0} aria-label="Matching models">
          {found.map(({ name, hits }) => (
            <li key={name} className="flex h-10 items-center px-4 text-[16px] text-soft">
              <span className="truncate">
                {[...name].map((ch, i) =>
                  hits.includes(i) ? (
                    <mark key={i} className="rounded-sm bg-ticket text-on-ticket">{ch}</mark>
                  ) : (
                    ch
                  ),
                )}
              </span>
            </li>
          ))}
          {found.length === 0 && <li className="flex h-10 items-center px-4 text-dim">No model matches</li>}
        </ul>
      </div>
      <figcaption className="mt-3 text-sm leading-5 text-soft">
        A small copy of the idea, with nine models. Type a few letters, like “cld”
      </figcaption>
    </figure>
  );
}

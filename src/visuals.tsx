import { useState } from "react";
import { board } from "./data";
import today from "./assets/streak-today.webp";
import detail from "./assets/streak-detail.webp";
import quit from "./assets/streak-quit.webp";

/* ── Hero: one day of the bug-fix pipeline as a tower. Each window is a QA ticket; merged ones are lit ── */

const merged = board.tickets - board.open.length;

export function Tower() {
  return (
    <figure className="tower lg:self-end">
      <div
        role="img"
        aria-label={`A tower with ${board.tickets} windows, one per ticket: ${merged} lit for merged, ${board.open.length} dark for still open`}
        className="grid grid-cols-7 gap-2 lg:grid-cols-5 lg:gap-3"
      >
        {Array.from({ length: board.tickets }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`pixel window ${board.open.includes(i + 1) ? "" : "lit"}`}
            style={{ animationDelay: `${300 + ((i * 17) % 35) * 30}ms` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <figcaption className="mt-5 text-[15px] leading-[22px]">
        <span className="pixel block text-[28px] leading-7 text-mango">{merged} of {board.tickets} lights on</span>
        Each window is a QA ticket. Lit ones were merged the same day with no reviewer changes. A typical day, illustrated
      </figcaption>
    </figure>
  );
}

/* ── Experience: LLM cost before and after, drawn to scale ── */

export function CostBars() {
  return (
    <figure className="mt-10">
      <figcaption className="text-[20px] leading-[31px]">
        I cut LLM costs by 30% by changing how the agent harness uses models
      </figcaption>
      <div className="mt-4 grid grid-cols-[56px_minmax(0,1fr)] items-center gap-x-4 gap-y-2">
        <span className="text-blush">Before</span>
        <div className="h-9 bg-[#8d3f9e]" />
        <span>After</span>
        <div className="h-9 w-[70%] bg-mango" />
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

export function Pipeline() {
  return (
    <ol className="grid w-full lg:grid-cols-5" aria-label="How a ticket becomes a pull request">
      {parts.map(([title, text], i) => (
        <li key={title} className="part flex min-h-[104px] items-start justify-between gap-3 px-5 py-5 lg:min-h-[230px] lg:flex-col lg:px-4">
          <div>
            <p className="pixel text-[30px] leading-[26px]">{title}</p>
            <p className="mt-3 max-w-[24ch] text-[15px] leading-[21px]">{text}</p>
          </div>
          {i === parts.length - 1 && <span className="pixel -rotate-3 bg-night px-2.5 py-1 text-[26px] leading-7 text-mango">Merged</span>}
        </li>
      ))}
    </ol>
  );
}

/* ── Code Studio: four MCP servers between the agent and the outside ── */

export function Plugs() {
  const ys = [54, 118, 182, 246];
  return (
    <svg viewBox="0 0 560 300" shapeRendering="crispEdges" className="pixel w-full max-w-[640px] fill-night" fontSize="26" role="img" aria-label="An AI agent in Code Studio connected through four MCP servers to external tools and services">
      <rect width="180" height="300" className="fill-white" />
      <text x="20" y="40">Code Studio</text>
      <rect x="20" y="118" width="140" height="64" />
      <text x="90" y="158" textAnchor="middle" className="fill-mango">AI agent</text>
      {ys.map((y) => (
        <g key={y}>
          <path d={`M160 150 H216 V${y} H262`} fill="none" className="stroke-night" strokeWidth="4" />
          <rect x="262" y={y - 23} width="122" height="46" />
          <text x="323" y={y + 8} textAnchor="middle" className="fill-mint">MCP server</text>
          <path d={`M384 ${y - 9} h26 M384 ${y + 9} h26`} className="stroke-night" strokeWidth="5" />
        </g>
      ))}
      <rect x="406" width="154" height="300" className="fill-white" />
      <text textAnchor="middle">
        <tspan x="483" y="132">Developer</tspan>
        <tspan x="483" dy="26">tools and</tspan>
        <tspan x="483" dy="26">services</tspan>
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
      <div className="bg-[#17082a] p-5 font-mono text-[13px] leading-6 sm:px-7 sm:py-5 sm:text-[14px] sm:leading-[26px]">
        <p className="text-[#dfe3e4]">
          <span className="text-[#9aa4a7]">~/demo $</span> sidekick -p "Tidy up the project"
        </p>
        {session.map(([color, text]) => (
          <p key={text} className={`whitespace-pre-wrap break-words ${color}`}>
            {text}
          </p>
        ))}
      </div>
      <figcaption className="mt-3 text-sm leading-5 text-night">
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
      <div className="bg-white p-3 text-night">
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
          className="h-12 w-full bg-[#ffe3ee] px-4 text-[17px] placeholder:text-night/70"
        />
        <ul className="mt-2 h-[200px] overflow-y-auto" aria-live="polite" tabIndex={0} aria-label="Matching models">
          {found.map(({ name, hits }) => (
            <li key={name} className="flex h-10 items-center px-4 text-[16px]">
              <span className="truncate">
                {[...name].map((ch, i) =>
                  hits.includes(i) ? (
                    <mark key={i} className="bg-mango text-night">{ch}</mark>
                  ) : (
                    ch
                  ),
                )}
              </span>
            </li>
          ))}
          {found.length === 0 && <li className="flex h-10 items-center px-4">No model matches</li>}
        </ul>
      </div>
      <figcaption className="mt-3 text-sm leading-5 text-night">
        A small copy of the idea, with nine models. Type a few letters, like “cld”
      </figcaption>
    </figure>
  );
}

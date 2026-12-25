import { useState } from "react";
import today from "./assets/streak-today.webp";
import detail from "./assets/streak-detail.webp";
import quit from "./assets/streak-quit.webp";

/* ── Experience: LLM cost before and after, drawn to scale ── */

export function CostBars() {
  return (
    <figure>
      <figcaption>I cut LLM costs by 30% by changing how the agent harness uses models</figcaption>
      <div className="cost">
        <span>Before</span>
        <i />
        <span>After</span>
        <i className="after" />
      </div>
    </figure>
  );
}

/* ── Boldcreate: a ticket's way through the pipeline ── */

const parts = [
  ["QA ticket", "Filed in BoldDesk, sent on by webhook"],
  ["Analyze", "An agent session starts and works out the issue"],
  ["Fix", "The agent writes the code change"],
  ["Test", "It runs the tests against the fix"],
  ["Pull request", "Opened for review"],
];

export function Pipeline() {
  return (
    <ol className="pipeline" aria-label="How a ticket becomes a pull request">
      {parts.map(([title, text]) => (
        <li key={title}>
          <b>{title}</b>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

/* ── Code Studio: four MCP servers between the agent and the outside ── */

export function Plugs() {
  return (
    <svg viewBox="0 0 560 260" className="plugs" role="img" aria-label="An AI agent in Code Studio connected through four MCP servers to external tools and services">
      {[35, 98, 162, 225].map((y) => (
        <g key={y}>
          <path d={`M130 130 C185 130 170 ${y} 220 ${y} H440`} className="wire" />
          <rect x="214" y={y - 22} width="132" height="44" rx="22" />
          <text x="280" y={y + 5}>MCP server</text>
        </g>
      ))}
      <circle cx="70" cy="130" r="66" className="solid" />
      <text x="70" y="135" className="on-solid">AI agent</text>
      <rect x="430" y="6" width="124" height="248" rx="28" />
      <text x="492" y="113">Developer</text>
      <text x="492" y="135">tools and</text>
      <text x="492" y="157">services</text>
    </svg>
  );
}

/* ── sidekick: its own recorded session, from docs/screenshots/safety.png in the repo ── */

const session: [string, string][] = [
  ["", "I'll save the notes one level up."],
  ["dim", "→ write ../notes.txt (5 bytes)"],
  ["ask", "Allow write_file: write ../notes.txt (5 bytes)? [y/N] y"],
  ["err", "  Error: path \"../notes.txt\" is outside the project folder"],
  ["", "That's outside the project. Cleaning the build folder instead."],
  ["dim", "→ rm -rf build"],
  ["ask", "Allow bash: rm -rf build? [y/N] n"],
  ["err", "  Error: the user denied this action"],
  ["", "You declined the cleanup, so I've left everything as it is. How would you like to proceed?"],
];

export function Terminal() {
  return (
    <figure>
      <div className="terminal">
        <p><span className="dim">~/demo $</span> sidekick -p "Tidy up the project"</p>
        {session.map(([kind, text]) => (
          <p key={text} className={kind}>{text}</p>
        ))}
      </div>
      <figcaption className="note">Output from sidekick's scripted safety demo: it's stopped at the folder's edge, then told no</figcaption>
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
    <div className="phones">
      {shots.map(([src, alt]) => (
        <img key={alt} src={src} alt={alt} width={600} height={1283} />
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
    <figure>
      <div className="picker">
        <label htmlFor="model-search" className="sr">Search models</label>
        <input id="model-search" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search models" autoComplete="off" autoCapitalize="off" spellCheck={false} />
        <ul aria-live="polite" tabIndex={0} aria-label="Matching models">
          {found.map(({ name, hits }) => (
            <li key={name}>{[...name].map((ch, i) => (hits.includes(i) ? <mark key={i}>{ch}</mark> : ch))}</li>
          ))}
          {found.length === 0 && <li>No model matches</li>}
        </ul>
      </div>
      <figcaption className="note">A small copy of the idea, with nine models. Type a few letters, like “cld”</figcaption>
    </figure>
  );
}

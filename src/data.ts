// Edit this file to update the site. Claims come from the resume; sidekick's and Streak's come from their repos.
export const profile = {
  name: "Parthasarathy Venkidusamy M",
  role: "Software Engineer",
  focus: "AI agent systems and developer tools",
  location: "Chennai, India",
  phone: "+91 9786943349",
  summary:
    "Software Engineer with 2 years of experience building AI agent systems and developer tools in TypeScript. I built an autonomous agent pipeline that resolves 30–40 QA tickets a day, with about 80% of its pull requests merged the same day, and cut LLM costs by 30%.",
  email: "parthasarathyvenkidusamym@gmail.com",
  github: "https://github.com/parxtaa",
  linkedin: "https://www.linkedin.com/in/parthasarathyyy-m/",
  resume: "./Parthasarathy_Venkidusamy.pdf",
};

export type Note = { figure: string; label: string };

export const experience: {
  title: string;
  company: string;
  period: string;
  place: string;
  groups: { title: string; story: string; note?: Note }[];
} = {
  title: "Software Engineer",
  company: "Syncfusion",
  period: "December 2024 to present",
  place: "Chennai, India",
  groups: [
    {
      title: "The bug-fix pipeline",
      story:
        "Boldcreate is Syncfusion's AI developer platform: a Tauri desktop app, a CLI and a cloud agent. For it I built an autonomous bug-fix pipeline. New QA tickets in BoldDesk trigger agent sessions through webhooks, and the agent analyzes the issue, writes the fix, runs the tests and opens a pull request. It handles 30–40 tickets a day, and about 80% of its pull requests are merged the same day without reviewer changes, which frees developers to ship features.",
      note: { figure: "80%", label: "of its pull requests merged the same day" },
    },
    {
      title: "Boldcreate agents and desktop app",
      story:
        "I cut LLM costs by 30% by optimizing how the agent harness uses models. I built the integrated terminal, which runs commands locally or remotely through the cloud agent and streams the output live, along with configurable custom agents on the Pi Agent SDK and @-mention file references in chat. I also shipped the build and release pipelines for the CLI and desktop app.",
      note: { figure: "−30%", label: "LLM costs after optimizing the agent harness" },
    },
    {
      title: "Code Studio and developer tools",
      story:
        "I'm a core developer of Syncfusion Code Studio, a customized VS Code-based development environment. I built four MCP servers that connect AI agents to external developer tools and services, and internal VS Code extensions and developer tools with Node.js and React. I also led internal sessions on Spec-Driven Development, introducing OpenSpec and Spec Kit to engineering teams.",
      note: { figure: "4", label: "MCP servers connecting agents to developer tools" },
    },
  ],
};

export const earlier = {
  title: "Graduate Trainee",
  company: "Bannari Amman Institute of Technology",
  period: "June 2023 to January 2024",
  story: "I taught C and C++ programming to first-year engineering students through classes and lab sessions.",
};

export type Project = {
  id: string;
  name: string;
  title: string;
  status: string;
  summary: string;
  role: string;
  built: string[];
  stack?: string[];
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    id: "boldcreate",
    name: "boldcreate",
    title: "Boldcreate",
    status: "production at Syncfusion",
    summary:
      "An AI-powered developer platform made up of a Tauri desktop application, a CLI, and a cloud agent.",
    role: "Software Engineer",
    built: [
      "An autonomous bug-fix pipeline that turns QA tickets into tested pull requests, handling 30–40 tickets a day.",
      "Agent harness optimizations that cut LLM costs by 30%.",
      "The integrated terminal, running commands locally or remotely through the cloud agent with live output streaming.",
      "Configurable custom agents, each with its own system prompt, tools and capabilities.",
      "@-mention file referencing, so users can attach project files as context directly in prompts.",
      "Build and release pipelines for the CLI and desktop app.",
    ],
    stack: ["TypeScript", "Tauri", "Pi Agent SDK", "Webhooks", "CI/CD"],
  },
  {
    id: "code-studio",
    name: "code-studio",
    title: "Syncfusion Code Studio",
    status: "production at Syncfusion",
    summary:
      "A customized VS Code-based development environment and the AI integrations and internal tooling around it.",
    role: "Core developer",
    built: [
      "Four MCP servers, built with the MCP SDK, that connect AI agents to external developer tools and services.",
      "Internal VS Code extensions and developer tools with Node.js and React.",
      "Internal sessions on Spec-Driven Development, covering OpenSpec and Spec Kit.",
    ],
    stack: ["TypeScript", "VS Code extensions", "MCP", "Node.js", "React.js"],
  },
  {
    id: "sidekick",
    name: "sidekick",
    title: "sidekick",
    status: "in progress, 1 of 4 milestones done",
    summary:
      "My own terminal coding agent, built to keep the user in control. It works with any OpenAI-compatible model, free ones included.",
    role: "Creator",
    built: [
      "An agent loop that streams replies, runs tool calls and feeds errors back to the model so it can recover.",
      "Tools to read, write and edit files and run shell commands, asking before every edit and command.",
      "File tools that stay inside the project folder, symlinks included.",
      "A provider layer built on fetch with its own stream parser, so there is no vendor SDK.",
      "Next: diffs in prompts, saved sessions, cost tracking and MCP tools.",
    ],
    stack: ["TypeScript", "Node.js"],
    links: [{ label: "Code on GitHub", url: "https://github.com/parxtaa/sidekick" }],
  },
  {
    id: "streak",
    name: "streak",
    title: "Streak",
    status: "released, v1.2.1 on GitHub",
    summary:
      "An Android habit tracker for building good habits and quitting bad ones. Everything stays on the phone: no account, no server, no analytics.",
    role: "Creator",
    built: [
      "Two kinds of habit: build habits, daily or a set number of times a week, and quit habits that count clean time until a slip is logged.",
      "Streaks calculated from timestamped check-in and slip events in SQLite and never stored, so they can't drift, with time zones and the date line handled.",
      "Daily and per-habit reminders on a rolling 14-day local notification schedule, which don't name habits unless the user allows it.",
      "A Material 3 Expressive interface with Material You colours, light, dark and pure-black themes, and colour presets.",
      "In-app updates that check GitHub Releases, download the new APK and hand it to Android's installer.",
      "CI/CD on GitHub Actions: lint, typecheck and Jest tests on every pull request, and signed release APKs published from version tags.",
    ],
    stack: ["TypeScript", "React Native", "Expo", "Expo Router", "SQLite", "Jest", "GitHub Actions"],
    links: [
      { label: "Code on GitHub", url: "https://github.com/parxtaa/streak" },
      { label: "Download the APK", url: "https://github.com/parxtaa/streak/releases/latest" },
    ],
  },
  {
    id: "continue",
    name: "continue-openrouter",
    title: "OpenRouter for Continue",
    status: "merged, released in v1.42.0",
    summary:
      "An open-source contribution to Continue, an open-source AI coding assistant: OpenRouter support as a model provider.",
    role: "Contributor",
    built: [
      "Added OpenRouter as a model provider, giving users access to every model on the OpenRouter API.",
      "Dynamic model discovery, replacing a manually maintained model list.",
      "A fuzzy-search model selector that makes finding models faster.",
    ],
    links: [{ label: "Pull request #8738", url: "https://github.com/continuedev/continue/pull/8738" }],
  },
];

export const skills: [string, string][] = [
  ["Languages", "TypeScript, JavaScript, C, C++"],
  ["AI and LLM engineering", "AI agents, LLM applications, agent orchestration, tool calling, prompt engineering, LLM cost optimization, Model Context Protocol (MCP), Pi Agent SDK"],
  ["Frontend and desktop", "React.js, Tauri"],
  ["Backend", "Node.js, webhooks, event-driven systems"],
  ["Developer tooling", "VS Code extensions, CLI tools, MCP servers, AI coding assistants"],
  ["DevOps and tools", "CI/CD, build and release pipelines, Git, Linux"],
];

export const education = {
  degree: "B.E. Computer Science and Engineering",
  school: "Bannari Amman Institute of Technology",
  period: "2019 to 2023",
  cgpa: "8.47 / 10",
};

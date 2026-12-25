// Edit this file to update the site. Claims come from the resume; sidekick's and Streak's come from their repos.
export const profile = {
  name: "Parthasarathy",
  role: "Software Engineer",
  focus: "AI agent systems and developer tools",
  location: "Chennai, India",
  phone: "+91 9786943349",
  intro:
    "I build AI agents and developer tools in TypeScript. One of my agents picks up 30\u2060–\u206040 QA tickets a day, writes the fixes and opens the pull requests.",
  email: "parthasarathyvenkidusamym@gmail.com",
  github: "https://github.com/parxtaa",
  linkedin: "https://www.linkedin.com/in/parthasarathyyy-m/",
  resume: "./Parthasarathy_Venkidusamy.pdf",
};

export const experience = [
  {
    title: "Software Engineer",
    company: "Syncfusion",
    period: "December 2024 to present",
    place: "Chennai, India",
    story: [
      "I work on two developer products: Boldcreate, an AI developer platform, and Code Studio, an editor based on VS Code. My bug-fix pipeline takes QA tickets from report to pull request. About 80% of those pull requests are merged the same day without reviewer changes, which frees developers to ship features.",
      "I also led internal sessions on Spec-Driven Development, introducing OpenSpec and Spec Kit to engineering teams.",
    ],
  },
  {
    title: "Graduate Trainee",
    company: "Bannari Amman Institute of Technology",
    period: "June 2023 to January 2024",
    story: ["I taught C and C++ programming to first-year engineering students through classes and lab sessions."],
  },
];

export type Project = {
  /** Work done for an employer: shown under the job, not with my own projects */
  atWork?: boolean;
  id: "boldcreate" | "code-studio" | "sidekick" | "streak" | "continue";
  title: string;
  role: string;
  status: string;
  /** Shipped work gets a stamp; work in progress stays plain text */
  shipped: boolean;
  summary: string;
  built: string[];
  stack?: string[];
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    id: "boldcreate",
    atWork: true,
    title: "Boldcreate",
    role: "Software Engineer at Syncfusion",
    status: "In production",
    shipped: true,
    summary:
      "An AI developer platform: a Tauri desktop app, a CLI and a cloud agent. I built its bug-fix pipeline.",
    built: [
      "The integrated terminal, which runs commands locally or through the cloud agent and streams the output live",
      "Custom agents, each with its own system prompt, tools and capabilities, and @\u2011mentions that attach project files to a prompt",
      "Build and release pipelines for the CLI and desktop app",
    ],
    stack: ["TypeScript", "Tauri", "Pi Agent SDK", "Webhooks", "CI/CD"],
  },
  {
    id: "code-studio",
    atWork: true,
    title: "Syncfusion Code Studio",
    role: "Core developer at Syncfusion",
    status: "In production",
    shipped: true,
    summary: "A customized development environment based on VS Code, with AI agents that can reach outside the editor.",
    built: [
      "Four MCP servers that connect the agents to external developer tools and services",
      "Internal VS Code extensions and tools with Node.js and React",
    ],
    stack: ["TypeScript", "VS Code extensions", "MCP SDK", "Node.js", "React.js"],
  },
  {
    id: "sidekick",
    title: "sidekick",
    role: "My own project",
    status: "In progress, 1 of 4 milestones done",
    shipped: false,
    summary:
      "A terminal coding agent that keeps you in control. It asks before every edit and command, and works with any OpenAI-compatible model, free ones included.",
    built: [
      "File tools that can't leave the project folder, symlinks included",
      "Errors go back to the model as results, so it can recover",
      "Its own stream parser on fetch, with no vendor SDK",
    ],
    stack: ["TypeScript", "Node.js"],
    links: [{ label: "Code on GitHub", url: "https://github.com/parxtaa/sidekick" }],
  },
  {
    id: "streak",
    title: "Streak",
    role: "My own project",
    status: "Released v1.2.1",
    shipped: true,
    summary:
      "An Android habit tracker for building good habits and quitting bad ones. Everything stays on the phone: no account, no server, no analytics.",
    built: [
      "Streaks are worked out from timestamped events in SQLite and never stored, so they can't drift, even across time zones",
      "Reminders don't name your habits unless you allow it",
      "Signed APKs are built from version tags, and the app updates itself from GitHub Releases",
    ],
    stack: ["TypeScript", "React Native", "Expo", "SQLite", "Jest", "GitHub Actions"],
    links: [
      { label: "Download the APK", url: "https://github.com/parxtaa/streak/releases/latest" },
      { label: "Code on GitHub", url: "https://github.com/parxtaa/streak" },
    ],
  },
  {
    id: "continue",
    title: "OpenRouter for Continue",
    role: "Open-source contributor",
    status: "Merged, v1.42.0",
    shipped: true,
    summary:
      "Continue is an open-source AI coding assistant. I added OpenRouter as a model provider, which gives its users every model on the OpenRouter API.",
    built: [
      "Models are discovered from the API, replacing a list kept by hand",
      "A fuzzy-search selector finds one from a few letters",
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

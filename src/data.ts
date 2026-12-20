// Edit this file to update the site. Every claim here comes from the resume.
export const profile = {
  name: "Parthasarathy Venkidusamy M",
  role: "Software Engineer",
  focus: "AI agent systems and developer infrastructure",
  location: "Chennai, India",
  phone: "+91 9786943349",
  summary:
    "Software Engineer with 2 years of experience specializing in AI agent systems, developer tooling, and TypeScript application development. I have contributed to production developer platforms at Syncfusion across desktop, CLI, and cloud environments, with a focus on agent orchestration, autonomous workflows, infrastructure optimization, and developer experience.",
  email: "parthasarathyvenkidusamym@gmail.com",
  github: "https://github.com/parthasarathy-git",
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
      title: "Boldcreate agent platform",
      story:
        "Boldcreate is Syncfusion's AI developer platform: a Tauri desktop app, a CLI and a cloud agent. I built its integrated terminal, which runs commands locally or in remote cloud-agent sessions and streams the output live, along with @-mention file references and configurable custom agents on the Pi Agent SDK. I helped add Agent Client Protocol support so external clients like Zed can work with our agents, and I tuned the agent harness to cut model consumption costs by 30%. I also built the event-driven issue-resolution workflow: a BoldDesk webhook arrives, and an agent analyzes the ticket, fixes the code, runs the tests and opens a pull request.",
      note: { figure: "−30%", label: "model consumption cost after harness work" },
    },
    {
      title: "Code Studio and developer tools",
      story:
        "I'm a core developer of Syncfusion Code Studio, a customized VS Code-based development environment. I contributed to four MCP servers that connect AI agents to external developer tools, and I built internal developer tools and VS Code extensions with Node.js and React.",
      note: { figure: "4", label: "MCP servers connecting agents to developer tools" },
    },
    {
      title: "Delivery and knowledge sharing",
      story:
        "I work on the CLI and desktop build and release pipelines and ship features in bi-weekly releases. I also led internal sessions on Spec-Driven Development with OpenSpec and Spec Kit.",
      note: { figure: "2 wk", label: "release cadence for CLI and desktop" },
    },
  ],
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
    role: "Contributor",
    built: [
      "The integrated terminal, supporting local execution and remote terminal sessions through the cloud agent with live output streaming.",
      "@-mention file referencing, allowing project files to provide contextual input directly from chat prompts.",
      "Configurable custom agents with independent system prompts, tools, and capabilities.",
      "Initial Agent Client Protocol (ACP) integration for external clients such as Zed.",
      "Agent harness optimizations that reduced model consumption costs by 30%.",
      "An autonomous issue-resolution flow that turns testing-team webhooks into analyzed fixes, validated tests, and pull requests.",
      "CLI and desktop build and release pipeline improvements.",
    ],
    stack: ["TypeScript", "Tauri", "Pi Agent SDK", "ACP", "MCP", "Webhooks", "CI/CD"],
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
      "Internal developer tools and VS Code extensions with Node.js and React, aimed at developer productivity.",
      "Features and workflow improvements shipped in bi-weekly product releases.",
      "Internal sessions on Spec-Driven Development, covering OpenSpec and Spec Kit.",
    ],
    stack: ["TypeScript", "VS Code extensions", "MCP", "Node.js", "React.js"],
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
      "Added OpenRouter as a model provider.",
      "Dynamic model loading, so the available models come from OpenRouter instead of a fixed list.",
      "A fuzzy-search model selector.",
    ],
    links: [{ label: "Pull request #8738", url: "https://github.com/continuedev/continue/pull/8738" }],
  },
];

export const skills: [string, string][] = [
  ["Languages", "TypeScript"],
  ["Frontend and desktop", "React.js, Tauri"],
  ["Backend", "Node.js"],
  ["AI agents", "Pi Agent SDK, custom agents, agent orchestration, agent workflows, agent harness engineering, MCP, ACP, agent skills"],
  ["Developer tools", "VS Code extension development, CLI development, MCP server development"],
  ["Infrastructure", "Webhooks, CI/CD, build pipelines, Git, Linux"],
];

export const education = {
  degree: "B.E. Computer Science and Engineering",
  school: "Bannari Amman Institute of Technology",
  period: "2019 to 2023",
  cgpa: "8.47 / 10",
};

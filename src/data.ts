// Edit this file to update the site. Every claim here comes from the resume.
export const profile = {
  name: "Parthasarathy Venkidusamy M",
  role: "Software Engineer",
  focus: "AI Agent Systems | Developer Infrastructure",
  location: "Chennai, India",
  phone: "+91 9786943349",
  summary:
    "Software Engineer with 2 years of experience specializing in AI agent systems, developer tooling, and TypeScript application development. I have contributed to production developer platforms at Syncfusion across desktop, CLI, and cloud environments, with a focus on agent orchestration, autonomous workflows, infrastructure optimization, and developer experience.",
  email: "parthasarathyvenkidusamym@gmail.com",
  github: "https://github.com/parthasarathy-git",
  linkedin: "https://www.linkedin.com/in/parthasarathyyy-m/",
  resume: "./Parthasarathy_Venkidusamy.pdf",
};

export const experience = {
  title: "Software Engineer",
  company: "Syncfusion",
  period: "December 2024 to present",
  place: "Chennai, India",
  bullets: [
    "Contributed to Boldcreate, an AI-powered developer platform comprising a Tauri desktop application, CLI, and cloud agent.",
    "Built an integrated terminal with local execution and remote cloud-agent sessions, including real-time output streaming.",
    "Developed @-mention file referencing and configurable custom agents on a Pi Agent-based SDK.",
    "Helped establish Agent Client Protocol (ACP) support for external agent clients such as Zed.",
    "Optimized the agent harness to reduce model consumption costs by 30%.",
    "Engineered an event-driven issue-resolution workflow using BoldDesk webhooks to analyze tickets, fix code, run tests, and create pull requests.",
    "Core developer of Syncfusion Code Studio and a contributor to four MCP servers that connect AI agents to external developer tools.",
    "Built internal developer tools and VS Code extensions with Node.js and React.",
    "Contributed to CLI and desktop build and release pipelines and delivered features through bi-weekly releases.",
    "Led internal knowledge-sharing on Spec-Driven Development with OpenSpec and Spec Kit.",
  ],
};

export type Project = {
  id: string;
  name: string;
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
  ["languages", "TypeScript"],
  ["frontend and desktop", "React.js, Tauri"],
  ["backend", "Node.js"],
  ["ai_agents", "Pi Agent SDK, custom agents, agent orchestration, agent workflows, agent harness engineering, MCP, ACP, agent skills"],
  ["dev_tools", "VS Code extension development, CLI development, MCP server development"],
  ["infrastructure", "Webhooks, CI/CD, build pipelines, Git, Linux"],
];

export const education = {
  degree: "B.E. Computer Science and Engineering",
  school: "Bannari Amman Institute of Technology",
  period: "2019 to 2023",
  cgpa: "8.47 / 10",
};

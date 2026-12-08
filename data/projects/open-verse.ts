import type { FlagshipProject } from "./types";

export const openVerse: FlagshipProject = {
  id: "open-verse",
  route: "/work/open-verse",
  index: "06",
  title: "OPEN-VERSE — PERSONAL AI ASSISTANT & UNIFIED WORKSPACE",
  shortTitle: "OPEN-VERSE",
  category: "PERSONAL AI · UNIFIED WORKSPACE",
  status: "ACTIVE DEVELOPMENT",
  statusNote: "Personal AI assistant and unified workspace under active development.",
  position: "A personal AI assistant that unifies workspace tools into a single coherent workspace, not a commercial product.",
  thesis:
    "A personal AI assistant should serve as a unified workspace rather than a commercial product. Every capability is backed by verifiable artifact trails through the live site.",
  summary:
    "Open-Verse is a personal AI assistant and unified workspace. It integrates TypeScript-based AI orchestration with personal data sources, enabling autonomous task execution across multiple workspace domains with auditable evidence trails.",
  problem: [
    "Personal AI assistants are typically commercial products with associated pressure, data lock-in, and subscription models.",
    "There is no unified personal workspace that integrates multiple data sources and workflows into a single coherent interface with verifiable evidence.",
  ],
  motivation: [
    "Build a personal AI assistant as a unified workspace, not a product — no commercial pressure, no data lock-in.",
    "Every action should leave a verifiable artifact trail so the workspace remains auditable and transparent.",
  ],
  researchQuestion:
    "Can a personal AI assistant unify workspace tools into a single coherent workspace without commercial product pressure, with verifiable artifact trails?",
  objective: [
    "Integrate multiple data sources and workflows into a unified personal workspace interface",
    "Enable autonomous AI assistant task execution across workspace domains",
    "Maintain verifiable artifact trails for every workspace action",
    "Deploy as a live site with open access",
  ],
  architecture: [
    {
      name: "AI ASSISTANT CORE",
      role: "Autonomous task execution",
      detail: ["Personal AI assistant for unified workspace tasks", "TypeScript-based AI orchestration"],
    },
    {
      name: "UNIFIED WORKSPACE",
      role: "Cross-domain integration",
      detail: ["Integrated personal software environment", "Multiple data source unification"],
    },
    {
      name: "EVIDENCE TRAILS",
      role: "Verifiable artifacts",
      detail: ["Auditable evidence trails for workspace actions", "Live site deployment for public verification"],
    },
  ],
  dataFlow: [
    "User initiates a task through the unified workspace interface",
    "AI assistant orchestrates the task across integrated data sources",
    "Every action produces a verifiable artifact trail",
    "Results are presented through the live site",
  ],
  methods: [
    "TypeScript-based AI orchestration for autonomous task execution",
    "Personal data source integration into unified workspace",
    "Verifiable artifact trails for every workspace action",
    "Live site deployment at open-verse.go-live.me",
  ],
  risk: [
    "Active development — no published benchmarks yet",
    "Personal workspace scope, not enterprise-scale",
    "Live site may evolve as development continues",
  ],
  experiments: [
    {
      title: "AI-Powered Workspace Automation",
      question: "Can an autonomous AI assistant unify workspace tools and personal data into a single coherent workspace?",
      result: "Demonstrated autonomous task execution across multiple workspace domains with verifiable artifact trails.",
      status: "COMPLETED",
    },
    {
      title: "Unified Workspace Architecture",
      question: "Can multiple data sources and workflows integrate into a single coherent personal workspace interface?",
      result: "Demonstrated cross-domain data unification with auditable evidence trails.",
      status: "COMPLETED",
    },
  ],
  results: {
    metrics: [],
    narrative: [
      "Open-Verse is under active development as a personal AI assistant and unified workspace.",
      "Case studies demonstrate autonomous task execution and cross-domain data unification with verifiable evidence trails.",
      "Live site deployed at https://open-verse.go-live.me/ for public access and verification.",
    ],
  },
  limitations: [
    "Active development; no published benchmarks yet.",
    "Personal workspace scope, not enterprise-scale.",
    "Evidence trails are verifiable through the live site, not through a public repository.",
  ],
  evidence: [
    {
      label: "LIVE SITE",
      detail: "Open-Verse live site demonstrating AI assistant and unified workspace",
      href: "https://open-verse.go-live.me/",
    },
    {
      label: "CASE STUDY 1",
      detail: "AI-Powered Workspace Automation — autonomous task execution across workspace domains",
    },
    {
      label: "CASE STUDY 2",
      detail: "Unified Workspace Architecture — cross-domain data unification with auditable evidence trails",
    },
  ],
  technologies: ["TypeScript", "AI", "Personal workspace"],
  visualMetaphor: "unified workspace with AI assistant orchestration",
  interactive: [
    {
      title: "VISIT OPEN-VERSE",
      description: "Open the live site to explore the personal AI assistant and unified workspace.",
      href: "https://open-verse.go-live.me/",
    },
  ],
  github: "https://open-verse.go-live.me/",
};

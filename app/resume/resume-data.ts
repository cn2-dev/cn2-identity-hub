/**
 * Universal Résumé data for /resume.
 *
 * Grounded strictly in verified portfolio data (data/site.ts, data/credentials.ts,
 * data/works.ts, data/research.ts) and inspected GitHub repositories.
 * No fabricated employment, academic scores, or unverified claims.
 */

export type SkillEvidenceLevel = "Demonstrated" | "Active" | "Familiarity";

export interface UniversalSkillItem {
  name: string;
  level: SkillEvidenceLevel;
}

export interface UniversalSkillGroup {
  category: string;
  summary: string;
  items: UniversalSkillItem[];
}

export interface UniversalProject {
  id: string;
  name: string;
  status: string;
  statusTone: "verified" | "active" | "production" | "private";
  description: string;
  technologies: string[];
  contribution: string;
  evidence: string;
  links: { label: string; href: string; external?: boolean }[];
}

export interface PracticeItem {
  title: string;
  detail: string;
  href?: string;
}

export const UNIVERSAL_RESUME = {
  identity: {
    name: "Bukya Naresh",
    brand: "CN2 — AI-Native Systems Architect",
    direction: "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems",
    location: "India",
  },

  about: [
    "AI-Native Systems Architect | Multi-Agent Orchestration & Production AI Systems engineer. I turn complex problem domains into deterministic, testable software — spanning multi-agent orchestration, full-stack platforms, financial & AI workflow automation, data infrastructure, and C11 systems runtime engineering. Engineering as an evidence discipline: failure modes first, clear architectural boundaries, verified with automated test suites and explicit limitations.",
  ],

  skillGroups: [
    {
      category: "Systems & Runtime",
      items: [
        { name: "C11 / C++20", level: "Demonstrated" },
        { name: "Python 3.10–3.12", level: "Demonstrated" },
        { name: "TypeScript / JavaScript", level: "Demonstrated" },
        { name: "SQLite (WAL) · PostgreSQL", level: "Demonstrated" },
        { name: "Linux / POSIX · Docker · CMake", level: "Demonstrated" },
      ],
    },
    {
      category: "AI & Agent Engineering",
      items: [
        { name: "Multi-Agent Orchestration", level: "Demonstrated" },
        { name: "Model Context Protocol (MCP)", level: "Demonstrated" },
        { name: "JSON-RPC 2.0", level: "Demonstrated" },
        { name: "LLM · Agent Sandboxing · Human-in-the-Loop", level: "Demonstrated" },
      ],
    },
    {
      category: "Backend & Automation",
      items: [
        { name: "FastAPI · Flask · Next.js 16 / React 19", level: "Demonstrated" },
        { name: "REST APIs & WebSockets", level: "Demonstrated" },
        { name: "Financial & AI Workflow Automation", level: "Demonstrated" },
        { name: "Deterministic Backtesting · Point-in-Time Data", level: "Demonstrated" },
      ],
    },
    {
      category: "Testing & Verification",
      items: [
        { name: "pytest · GoogleTest · SQLLogicTest", level: "Demonstrated" },
        { name: "ASan / UBSan · Adversarial Testing", level: "Demonstrated" },
        { name: "GitHub Actions CI · PowerShell QA Suites", level: "Demonstrated" },
      ],
    },
  ] as UniversalSkillGroup[],

  projects: [
    {
      id: "context-engineering-labs",
      name: "Context Engineering Labs",
      status: "COMPLETED · VERIFIED (72/72 TESTS)",
      statusTone: "verified",
      description: "Six agent-stack implementations in one repository: dataset validation CLI, 5-tool JSON-RPC 2.0 MCP server, cross-agent plugin manifests, multi-agent code-review pipeline, FastAPI lifecycle dashboard, sandboxed execution harness.",
      technologies: ["Python 3.12", "FastAPI", "MCP", "Gradio", "pytest"],
      contribution: "Sole author; all six units, dual-mode orchestration, per-unit limitation audits.",
      evidence: "72/72 pytest tests reproduced from a fresh clone.",
      links: [
        { label: "CASE STUDY", href: "/works/context-engineering-labs" },
        { label: "GITHUB", href: "https://github.com/cn2-dev/context-engineering-labs", external: true },
      ],
    },
    {
      id: "nanocore",
      name: "NanoCore — C11 + Python Scale-to-Zero AI Runtime",
      status: "v0.1.0 VERIFIED CONTROL-PLANE MVP",
      statusTone: "verified",
      description: "Zero-dependency C11 core library with pure ctypes Python SDK enforcing hard OS memory ceilings, scale-to-zero idle workers, exact int64 CPU/RSS/token metering for constrained-hardware AI execution.",
      technologies: ["C11", "Python (ctypes)", "Win32 Job Objects", "Linux cgroup v2", "mmap", "HTTP /v1/chat/completions"],
      contribution: "Sole architect; C11 core, auto-profiler, scale-to-zero supervisor, int64 metering.",
      evidence: "Dual-OS GitHub Actions CI green (ubuntu-latest, windows-latest). MIT License.",
      links: [
        { label: "CASE STUDY", href: "/works/nanocore" },
        { label: "GITHUB", href: "https://github.com/cn2-dev/nanocore", external: true },
      ],
    },
    {
      id: "bustub-engine",
      name: "BusTub — Relational Database Storage & Execution Engine",
      status: "COMPLETED · VERIFIED (56/56 SUITES)",
      statusTone: "private",
      description: "CMU 15-445/645 disk-backed, multi-threaded RDBMS: LRU-K buffer pool, latch-crabbing B+ Tree, Volcano query executor, Strict 2PL with deadlock detection.",
      technologies: ["C++20", "POSIX Threads", "CMake", "GoogleTest", "SQLLogicTest", "ASan / UBSan"],
      contribution: "Implemented all four core database subsystems from scratch under strict memory-safety invariants.",
      evidence: "56/56 test suites passed; 0 memory leaks or data races under ASan and UBSan.",
      links: [{ label: "CASE STUDY", href: "/case-studies/bustub-engine" }],
    },
    {
      id: "billing-data-gateway",
      name: "Billing Data Gateway",
      status: "COMPLETED · RELEASED v1.0.0",
      statusTone: "verified",
      description: "Zero-dependency C11 financial data engine normalizing multi-cloud cost exports via POSIX memory-mapped I/O.",
      technologies: ["C11", "POSIX mmap", "Zero-Copy Parsing", "-O3 Build"],
      contribution: "Sole engineer; zero-dependency C11 parser, format adapters, benchmark harness.",
      evidence: "Self-benchmarked at 487,421 records/sec.",
      links: [
        { label: "OVERVIEW", href: "/work/billing-data-gateway" },
        { label: "GITHUB", href: "https://github.com/CloudOps-Financial-Platform/billing-data-gateway", external: true },
      ],
    },
    {
      id: "settleiq",
      name: "SettleIQ",
      status: "RELEASED v1.0 · 303 TESTS PASSING",
      statusTone: "verified",
      description: "Deterministic payment settlement reconciliation engine with SHA-256 input traceability and SOP v1 governance, zero-float exact money safety.",
      technologies: ["Python 3.12", "FastAPI", "React 18", "TypeScript", "PostgreSQL 16", "SHA-256"],
      contribution: "Sole architect; reconciliation engine, SHA-256 traceability layer, SOP v1 governance.",
      evidence: "303 automated tests passing in CI. v1.0 release.",
      links: [
        { label: "OVERVIEW", href: "/work/settleiq" },
        { label: "GITHUB", href: "https://github.com/cn2-dev/settleiq", external: true },
      ],
    },
  ] as UniversalProject[],

  education: {
    formal: {
      degree: "Bachelor of Commerce (B.Com Computers)",
      institution: "Dr. B.R. Ambedkar Open University (BRAOU), Hyderabad",
      status: "Currently pursuing — AI, Automation, Multitasking & Finance / Quant",
      note: "",
    },
    credentialIds: [
      "cs50ai-artificial-intelligence",
      "cs50x-introduction-to-computer-science",
      "datateach-gen-ai-internship",
      "wqu-data-science-lab",
      "nsdc-data-engineering-analyst",
      "unstop-python-dsa",
    ],
  },
} as const;

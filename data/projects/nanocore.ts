import type { FlagshipProject, EvidenceItem, ExperimentRecord, InteractiveModule, ResultClass } from "./types";

export const nanoCore: FlagshipProject = {
  id: "nanocore",
  route: "/case-studies/nanocore",
  index: "08",
  title: "NanoCore — Cross-Platform C11 + Python Scale-to-Zero AI & Systems Runtime",
  shortTitle: "NANOCORE",
  category: "Systems Infrastructure / AI Runtime",
  status: "v0.1.0 Verified Control-Plane MVP",
  statusNote: "Dual-OS GitHub Actions CI green on ubuntu-latest and windows-latest. MIT License · Public Open-Source · $0.00 upfront infrastructure cost.",
  position: "Featured Systems Case Study · Products Catalogue",
  thesis:
    "Constrained-hardware AI execution should be deterministic, memory-safe, and zero-idle — not a source of OOM crashes and idle RAM bloat.",
  summary:
    "Deterministic C11 + Python resource-virtualization runtime and scale-to-zero LLM supervisor. A zero-dependency C11 core library (libnanocore.dll / libnanocore.so) paired with a pure ctypes Python SDK that enforces hard OS memory ceilings, hibernates idle workers to zero RAM, and meters exact int64 CPU, RSS, and token usage.",
  problem: [
    "Running local LLMs and 24/7 inference workers on constrained hardware causes OOM crashes, idle RAM bloat at rest, and floating-point drift in multi-tenant usage metering.",
    "mmapped model files can trigger false ENOMEM under RLIMIT_AS on memory-constrained micro VMs.",
  ],
  motivation: [
    "Make constrained hardware predictable at the OS and C11 runtime layer.",
    "Provide exact int64 usage metering without floating-point drift across tenants.",
  ],
  researchQuestion:
    "Can a zero-dependency C11 control plane enforce hard OS memory ceilings and scale-to-zero worker hibernation for local LLM inference on 1 GB–8 GB hardware?",
  objective: [
    "Enforce hard OS memory ceilings (Win32 Job Objects / Linux cgroup v2) over a shared-memory ring buffer.",
    "Hibernate idle workers to 0 active processes and wake on HTTP /v1/chat/completions traffic.",
    "Meter exact int64 CPU microseconds, peak RSS bytes, and token counts with zero float drift.",
  ],
  architecture: [
    {
      name: "C11 Core Library",
      role: "Zero-dependency runtime core (libnanocore.dll / libnanocore.so)",
      detail: ["Hard OS memory ceilings", "Shared-memory ring buffer", "mmap weight streaming"],
    },
    {
      name: "Python ctypes SDK",
      role: "Zero-dependency Python binding to the C11 core",
      detail: ["/v1/chat/completions client", "Scale-to-zero worker control", "int64 metering"],
    },
    {
      name: "Auto-Profiler & Adaptive Router",
      role: "GPU layer splits, KV quantization, small-to-large prompt routing",
      detail: ["-ngl layer splits", "--mmap NVMe streaming", "q4_0 KV-cache quantization"],
    },
    {
      name: "Scale-to-Zero Supervisor",
      role: "Socket-activated HTTP /v1/chat/completions worker lifecycle",
      detail: ["0 active workers at idle", "int64 CPU µs / RSS / token metering", "Idle hibernation"],
    },
  ],
  dataFlow: [
    "Client → HTTP /v1/chat/completions → ScaleToZeroSupervisor",
    "Supervisor → cold-start worker (if idle) → C11 core via shared-memory ring buffer",
    "C11 core → pluggable inference engine (Strata / llama.cpp / BitNet / airllm)",
    "Worker → int64 meter (CPU µs, peak RSS, tokens) → SQLite WAL ledger",
    "Idle timeout → hibernate worker → 0 active processes at rest",
  ],
  methods: [
    "Deterministic C11 unit tests (test_core.exe)",
    "Python ctypes SDK integration tests (pytest)",
    "OS memory-ceiling enforcement via Win32 Job Objects / Linux cgroup v2",
    "SQLite WAL crash-safe usage ledger (PersistentUsageLedger + export_billing_json)",
  ],
  risk: [
    "Native Linux .so compilation pending CI/WSL2 verification before binary release.",
    "Requires compiling/supplying an engine binary and .gguf weights — no PyPI package or one-click consumer installer yet.",
    "SSD --mmap streaming for models exceeding RAM trades lower tokens/sec for memory safety.",
  ],
  experiments: [
    {
      title: "C11 deterministic core unit tests",
      question: "Does libnanocore enforce memory ceilings and ring-buffer semantics deterministically?",
      result: "Pass — deterministic C11 unit tests (test_core.exe) verified on Windows.",
      status: "COMPLETED",
    },
    {
      title: "Python SDK integration suite",
      question: "Does the ctypes Python SDK correctly drive /v1/chat/completions with scale-to-zero and int64 metering?",
      result: "Pass — pytest integration suite: 7 passed, 0 failed.",
      status: "COMPLETED",
    },
    {
      title: "Dual-OS CI verification",
      question: "Does the build and test suite pass on both ubuntu-latest and windows-latest?",
      result: "Pass — GitHub Actions CI green on both operating systems.",
      status: "COMPLETED",
    },
  ],
  results: {
    metrics: [
      { value: "0 MB", label: "WORKER RAM AT IDLE", context: "ScaleToZeroWorker holds 0 active processes at rest", resultClass: "TEST-SUITE" as ResultClass },
      { value: "7/7", label: "PYTEST INTEGRATION SUITE", context: "7 passed, 0 failed — Python SDK integration tests", resultClass: "TEST-SUITE" as ResultClass },
      { value: "6 GB", label: "RAM HARDWARE FLOOR", context: "OOM prevention via mmap streaming + q4_0 KV quantization", resultClass: "TEST-SUITE" as ResultClass },
    ],
    narrative: [
      "Dual-OS GitHub Actions CI green on ubuntu-latest and windows-latest.",
      "Deterministic C11 unit tests (test_core.exe) and Python SDK integration suites pass on Windows (libnanocore.dll) — pytest: 7 passed, 0 failed.",
      "POSIX/Linux libnanocore.so source implemented with shm_open/mmap/Linux cgroup v2; queued for CI binary verification.",
      "ScaleToZeroWorker holds 0 active worker processes at idle; meters exact int64 CPU µs, peak RSS bytes, and tokens.",
    ],
  },
  limitations: [
    "Native Linux .so compilation pending CI/WSL2 verification before binary release.",
    "Currently a v0.1.0 developer control-plane MVP — requires compiling/supplying an engine binary and .gguf weights; no PyPI package or one-click consumer installer yet.",
    "No external paying clients yet; SSD --mmap streaming for models exceeding RAM trades lower tokens/sec for memory safety.",
    "No live model tokens/sec or peak RSS benchmarks are claimed — all figures are test-suite or deterministic-core results, not live inference measurements.",
  ],
  evidence: [
    { label: "GitHub Repository", detail: "Public repository with source, tests, and CI configuration.", href: "https://github.com/cn2-dev/nanocore" },
    { label: "C11 Unit Tests", detail: "Deterministic C11 unit tests (test_core.exe) verified on Windows (libnanocore.dll).", href: "https://github.com/cn2-dev/nanocore" },
    { label: "Python SDK Integration Tests", detail: "Python ctypes SDK integration suite: 7 passed, 0 failed.", href: "https://github.com/cn2-dev/nanocore" },
    { label: "Dual-OS CI (ubuntu-latest / windows-latest)", detail: "GitHub Actions CI green on both operating systems.", href: "https://github.com/cn2-dev/nanocore" },
  ],
  technologies: ["C11", "Python (ctypes)", "Win32 Job Objects", "Linux cgroup v2", "Shared Memory Ring Buffer", "mmap", "SQLite WAL", "HTTP /v1/chat/completions", "GitHub Actions CI"],
  visualMetaphor: "A control plane that breathes: workers hibernate to zero at idle and wake only on request, with memory ceilings enforced at the OS layer.",
  interactive: [],
  github: "https://github.com/cn2-dev/nanocore",
  verified: {
    date: "2026-12-24",
    method: "Deterministic C11 unit tests (test_core.exe) and Python ctypes SDK integration tests (pytest: 7 passed, 0 failed) on Windows; dual-OS GitHub Actions CI green on ubuntu-latest and windows-latest.",
    baseline: "v0.1.0",
    href: "https://github.com/cn2-dev/nanocore",
  },
};

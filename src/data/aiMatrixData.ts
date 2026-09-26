export interface AiTool {
  name: string;
  codename: string;
  role: string;
  specialty: string;
  iconTag: string;
  status: 'ONLINE' | 'ACTIVE' | 'SYNCHRONIZED';
}

export interface WorkflowStep {
  step: string;
  name: string;
  description: string;
  aiApplication: string;
  engineeringJudgment: string;
  deliverable: string;
}

export const aiToolsData: AiTool[] = [
  {
    name: 'Claude Code',
    codename: 'AGENT_ANTHROPIC',
    role: 'Autonomous CLI Agent',
    specialty: 'Repo-wide architectural refactoring, deep codebase indexing, and multi-file dependency updates.',
    iconTag: 'AGENTIC',
    status: 'SYNCHRONIZED'
  },
  {
    name: 'Cursor',
    codename: 'NEURAL_IDE',
    role: 'Context-Aware Editor',
    specialty: 'Inline code completion, multi-file code transforms, and localized semantic symbol lookups.',
    iconTag: 'IDE',
    status: 'ACTIVE'
  },
  {
    name: 'Claude (Sonnet / Opus)',
    codename: 'SYNTH_REASONER',
    role: 'Deep Architecture Advisor',
    specialty: 'Complex state machine design, edge-case vulnerability analysis, and API interface contracts.',
    iconTag: 'LLM',
    status: 'ONLINE'
  },
  {
    name: 'ChatGPT / GPT-4o',
    codename: 'KNOWLEDGE_SYNTH',
    role: 'Knowledge Explorer',
    specialty: 'Rapid exploratory research, cross-language pattern transposition, and technical documentation drafting.',
    iconTag: 'RESEARCH',
    status: 'ONLINE'
  },
  {
    name: 'Gemini',
    codename: 'MULTIMODAL_CORE',
    role: 'Visual & Context Engine',
    specialty: 'Massive context window reasoning, visual UI spec analysis, and multi-modal asset decomposition.',
    iconTag: 'MULTIMODAL',
    status: 'SYNCHRONIZED'
  },
  {
    name: 'Kiro',
    codename: 'CODE_ORCHESTRATOR',
    role: 'Task Automation Matrix',
    specialty: 'Automated scaffolding, test suite generation, and repetitive migration scripts.',
    iconTag: 'PIPELINE',
    status: 'ACTIVE'
  }
];

export const aiWorkflowSteps: WorkflowStep[] = [
  {
    step: '01',
    name: 'RESEARCH',
    description: 'Deconstruct domain problem, RFC standards, and competitor UI architectures.',
    aiApplication: 'Rapidly queries API specifications, parses RFC proposals, and aggregates pattern alternatives.',
    engineeringJudgment: 'Validates business constraints, security policies, and performance trade-offs.',
    deliverable: 'Technical Specification & Architectural Decision Record (ADR)'
  },
  {
    step: '02',
    name: 'EXPLORE',
    description: 'Prototype interactive spikes and test edge cases in sandbox environments.',
    aiApplication: 'Generates sandbox variations, test mock states, and edge-case boundary scenarios.',
    engineeringJudgment: 'Audits memory consumption, render pipelines, and developer ergonomics.',
    deliverable: 'Proof-of-Concept Sandbox Spikes'
  },
  {
    step: '03',
    name: 'BUILD',
    description: 'Construct production-grade modular components with strict TypeScript types.',
    aiApplication: 'Accelerates component boilerplate, strictly-typed props, and styling structures.',
    engineeringJudgment: 'Enforces component boundary encapsulation, re-render avoidance, and DRY architecture.',
    deliverable: 'Production TypeScript Component Matrix'
  },
  {
    step: '04',
    name: 'DEBUG',
    description: 'Isolate race conditions, state leakages, and asynchronous lifecycle bugs.',
    aiApplication: 'Synthesizes log traces, suggests root-cause hypotheses, and pinpoints timing traps.',
    engineeringJudgment: 'Recreates minimal reproduction vectors in unit tests and ensures no collateral breaks.',
    deliverable: 'Zero-Regression Patches & Post-Mortem Notes'
  },
  {
    step: '05',
    name: 'REVIEW',
    description: 'Multi-pass code auditing for security, maintainability, and standards compliance.',
    aiApplication: 'Scans for subtle lint regressions, typing shortcuts, and missing ARIA attributes.',
    engineeringJudgment: 'Assesses architectural cohesion, long-term technical debt, and team readability.',
    deliverable: 'Peer-Reviewed Pull Request'
  },
  {
    step: '06',
    name: 'TEST',
    description: 'Comprehensive test coverage across unit, integration, and a11y boundaries.',
    aiApplication: 'Synthesizes edge-case inputs, snapshot assertions, and simulated user interactions.',
    engineeringJudgment: 'Prioritizes critical user journeys over vanity coverage percentages.',
    deliverable: 'Automated Vitest / Playwright Test Suites'
  },
  {
    step: '07',
    name: 'SHIP',
    description: 'Hermetic production release with canary telemetry and real-time monitoring.',
    aiApplication: 'Drafts release notes, changelogs, and checks release deployment checklists.',
    engineeringJudgment: 'Monitors real-world Sentry error rates, Core Web Vitals, and customer impact.',
    deliverable: 'Live Production Deployment to Enterprise Users'
  }
];


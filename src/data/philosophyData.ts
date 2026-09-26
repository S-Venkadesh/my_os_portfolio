export interface FrameworkStep {
  number: string;
  name: string;
  code: string;
  description: string;
  keyAction: string;
  tacticalOutput: string;
}

export interface CoreValue {
  title: string;
  codename: string;
  icon: string;
  summary: string;
}

export interface ResearchRadarItem {
  id: string;
  topic: string;
  sector: string;
  status: 'ACTIVE_EXPERIMENT' | 'PROTOTYPING' | 'RESEARCH_DEEP_DIVE';
  notes: string;
}

export const frameworkSteps: FrameworkStep[] = [
  {
    number: '01',
    name: 'UNDERSTAND',
    code: 'INIT_DOMAIN',
    description: 'Deconstruct user intent, product constraints, edge cases, and architectural dependencies before touching any code.',
    keyAction: 'Map data contracts, identify security boundaries, clarify ambiguous requirements.',
    tacticalOutput: 'Technical spec & requirement matrix'
  },
  {
    number: '02',
    name: 'DESIGN',
    code: 'ARCH_BLUEPRINT',
    description: 'Formulate state models, component trees, API contracts, and clean boundary abstractions.',
    keyAction: 'Model state machines, decouple view layers from side effects, define TypeScript interfaces.',
    tacticalOutput: 'Composable schema & architecture diagrams'
  },
  {
    number: '03',
    name: 'BUILD',
    code: 'SYNTH_ENGINE',
    description: 'Construct resilient, accessible, and high-performance React primitives amplified by modern AI tools.',
    keyAction: 'Write declarative components, strict typings, WCAG-compliant markup, and minimal re-render loops.',
    tacticalOutput: 'Hermetic React + TypeScript code'
  },
  {
    number: '04',
    name: 'TEST',
    code: 'VERIFY_VECTOR',
    description: 'Exercise system boundaries, simulate network latency drops, and enforce zero visual/functional regressions.',
    keyAction: 'Unit test core state reducers, integration test user flows, automated axe-core accessibility checks.',
    tacticalOutput: 'Automated test suites & coverage badges'
  },
  {
    number: '05',
    name: 'SHIP',
    code: 'LAUNCH_ORBIT',
    description: 'Deploy deterministically with automated CI/CD pipelines, feature flags, and real-time observability.',
    keyAction: 'Canary rollout, telemetry instrumentation, bundle size delta analysis.',
    tacticalOutput: 'Zero-downtime production deployment'
  },
  {
    number: '06',
    name: 'IMPROVE',
    code: 'ITERATE_LOOP',
    description: 'Audit live performance metrics, review error budgets, gather telemetry feedback, and continuously refine.',
    keyAction: 'Analyze Core Web Vitals, optimize client rendering hot paths, refine developer DX.',
    tacticalOutput: 'Performance report & optimization iterations'
  }
];

export const coreValues: CoreValue[] = [
  {
    title: 'Build for Users',
    codename: '01',
    icon: 'Sparkles',
    summary: 'Start from the person using the product. Every technical decision should make their experience faster, clearer or more reliable.'
  },
  {
    title: 'Accessibility Is a Feature',
    codename: '02',
    icon: 'Eye',
    summary: 'Keyboard support, screen readers and focus management are part of the definition of done, not a later pass.'
  },
  {
    title: 'Simplicity Over Cleverness',
    codename: '03',
    icon: 'Layers',
    summary: 'Clear boundaries, predictable state flow and code the next engineer can change with confidence.'
  },
  {
    title: 'Measure Before Optimizing',
    codename: '04',
    icon: 'Zap',
    summary: 'Profile first, then fix the real bottleneck. Performance work should be driven by data, not guesses.'
  },
  {
    title: 'AI as an Engineering Multiplier',
    codename: '05',
    icon: 'Cpu',
    summary: 'Use AI tools to move faster on the routine work, and keep engineering judgment on design, review and quality.'
  }
];

export const researchRadarItems: ResearchRadarItem[] = [
  {
    id: 'radar-ai',
    topic: 'AI × Frontend Workflow Integrations',
    sector: 'AUTONOMOUS_DEV',
    status: 'ACTIVE_EXPERIMENT',
    notes: 'Investigating agentic context injection, automated unit test generation in CI, and self-healing frontend regression monitors.'
  },
  {
    id: 'radar-arch',
    topic: 'Advanced Scalable Architecture',
    sector: 'SYSTEM_DESIGN',
    status: 'RESEARCH_DEEP_DIVE',
    notes: 'Exploring micro-frontends with module federation, server-driven UI engines, and cross-framework web component islands.'
  },
  {
    id: 'radar-webgl',
    topic: 'Creative UI / WebGL / Canvas Animations',
    sector: 'VISUAL_EXPERIENCES',
    status: 'PROTOTYPING',
    notes: 'Prototyping hardware-accelerated shaders, 3D HUD elements, and procedural particle telemetry matrices in React Three Fiber.'
  },
  {
    id: 'radar-realtime',
    topic: 'High-Frequency Event & Real-Time Optimization',
    sector: 'LATENCY_ENGINEERING',
    status: 'ACTIVE_EXPERIMENT',
    notes: 'Benchmarking WebRTC data channels vs WebSocket frames, CRDT synchronization, and binary protocol buffers in browser runtimes.'
  }
];


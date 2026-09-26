export interface SkillCategory {
  id: string;
  code: string;
  name: string;
  description: string;
  telemetryPercent: number;
  skills: {
    name: string;
    level: string;
    tag: string;
    featured?: boolean;
  }[];
}

export const skillsData: SkillCategory[] = [
  {
    id: 'frontend',
    code: 'MOD_01',
    name: 'Frontend Core & UI',
    description: 'Modern component-driven development with strict typing, responsive layouts, and fluid performance.',
    telemetryPercent: 98,
    skills: [
      { name: 'React (17/18/19)', level: 'MASTER', tag: 'CORE', featured: true },
      { name: 'TypeScript', level: 'ADVANCED', tag: 'LANG', featured: true },
      { name: 'JavaScript (ES6+)', level: 'MASTER', tag: 'LANG', featured: true },
      { name: 'HTML5 Semantic UI', level: 'MASTER', tag: 'MARKUP' },
      { name: 'CSS3 / Tailwind CSS', level: 'MASTER', tag: 'STYLING', featured: true },
      { name: 'Responsive Web Design', level: 'MASTER', tag: 'LAYOUT' }
    ]
  },
  {
    id: 'state',
    code: 'MOD_02',
    name: 'State Management',
    description: 'Predictable client data flow, normalized relational caches, and distributed reactivity patterns.',
    telemetryPercent: 94,
    skills: [
      { name: 'React Query', level: 'EXPERT', tag: 'SERVER', featured: true },
      { name: 'Zustand', level: 'EXPERT', tag: 'MICRO' },
      { name: 'React Context API', level: 'MASTER', tag: 'NATIVE' },
      { name: 'Local & Cache Sync', level: 'EXPERT', tag: 'STORAGE' }
    ]
  },
  {
    id: 'realtime',
    code: 'MOD_03',
    name: 'Real-Time Streaming & Sync',
    description: 'Bidirectional streaming, low-latency socket pipelines, and fault-tolerant reconnection state machines.',
    telemetryPercent: 92,
    skills: [
      { name: 'WebSocket Lifecycle', level: 'EXPERT', tag: 'SOCKET', featured: true },
      { name: 'Server-Sent Events (SSE)', level: 'ADVANCED', tag: 'STREAM' },
      { name: 'Real-time State Sync', level: 'EXPERT', tag: 'SYNC', featured: true },
      { name: 'BroadcastChannel (Multi-tab)', level: 'EXPERT', tag: 'IPC' },
      { name: 'Heartbeat & Fallback Polling', level: 'ADVANCED', tag: 'RESILIENCE' }
    ]
  },
  {
    id: 'architecture',
    code: 'MOD_04',
    name: 'Architecture & System Design',
    description: 'Modular enterprise frontend architectures, decoupled design systems, and rendering optimizations.',
    telemetryPercent: 96,
    skills: [
      { name: 'Component Architecture', level: 'MASTER', tag: 'DESIGN', featured: true },
      { name: 'Design Systems (Atoms/Molecules)', level: 'EXPERT', tag: 'SYSTEM', featured: true },
      { name: 'Reusable UI Component Libraries', level: 'MASTER', tag: 'MODULAR' },
      { name: 'State & Event Architecture', level: 'EXPERT', tag: 'FLOW' },
      { name: 'Frontend Performance & Core Web Vitals', level: 'EXPERT', tag: 'PERF', featured: true },
      { name: 'API-driven Applications & Contracts', level: 'EXPERT', tag: 'INTEG' }
    ]
  },
  {
    id: 'tooling',
    code: 'MOD_05',
    name: 'Tooling, Cloud & Production',
    description: 'Hermetic build pipelines, deterministic deployments, CI/CD, and live production debugging.',
    telemetryPercent: 90,
    skills: [
      { name: 'Vite & Webpack', level: 'EXPERT', tag: 'BUNDLER', featured: true },
      { name: 'Node.js Tooling', level: 'PROFICIENT', tag: 'RUNTIME' },
      { name: 'Git & Advanced Workflows', level: 'MASTER', tag: 'VCS', featured: true },
      { name: 'GitHub Actions CI/CD', level: 'EXPERT', tag: 'AUTOMATION' },
      { name: 'AWS Cloud Basics', level: 'PROFICIENT', tag: 'CLOUD' },
      { name: 'Production Debugging & Telemetry', level: 'MASTER', tag: 'OPS', featured: true }
    ]
  }
];


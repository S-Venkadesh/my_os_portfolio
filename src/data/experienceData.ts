export interface ExperienceMission {
  id: string;
  role: string;
  company: string;
  department: string;
  period: string;
  location: string;
  status: 'ACTIVE_DEPLOYMENT' | 'COMPLETED_MISSION';
  focusSummary: string;
  highlights: string[];
  responsibilities: string[];
  keyWins: string[];
  techStack: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  icon: string;
  tag: string;
  description: string;
  metric: string;
}

export const missionsData: ExperienceMission[] = [
  {
    id: 'mission-freshworks',
    role: 'Senior Frontend Engineer',
    company: 'Freshworks',
    department: 'Customer Engagement Platform / Chat & Messaging Widget',
    period: '2024 — PRESENT',
    location: 'Chennai, India (Hybrid)',
    status: 'ACTIVE_DEPLOYMENT',
    highlights: ['Web Chat Widget', 'Proactive Campaigns', 'Real-time Systems', 'Accessibility', 'AI-assisted Development'],
    focusSummary: 'Spearheading chatbot & customer-facing widget experiences, proactive campaigns, real-time streaming UI, enterprise accessibility, production debugging, and AI-assisted development pipelines.',
    responsibilities: [
      'Architecting and shipping production frontend features for customer-facing chat and messaging.',
      'Designing state synchronization across WebSocket connections with offline resilience.',
      'Refactoring high-traffic widget surfaces to comply with WCAG 2.1 AA accessibility and strict keyboard navigation standards.',
      'Collaborating cross-functionally with product, backend, design, and QA squads to drive end-to-end release ownership and post-launch monitoring.',
      'Bringing AI-assisted engineering workflows (Cursor, Claude Code) into the frontend squad.'
    ],
    keyWins: [
      'Migrated the legacy proactive campaign engine to React ([METRIC] conversion change).',
      'Reduced initial widget bundle size by [METRIC] with dynamic imports and lazy loading.',
      'Resolved complex distributed race conditions in JWT pre-auth lifecycle.'
    ],
    techStack: ['React', 'TypeScript', 'WebSocket', 'REST APIs', 'JWT', 'Framer Motion', 'Vite', 'Tailwind CSS']
  },
  {
    id: 'mission-kissflow',
    role: 'Frontend Engineer / Senior Software Engineer',
    company: 'Kissflow',
    department: 'Low-Code / No-Code Application Platform',
    period: 'PREVIOUS TENURE (4+ YEARS)',
    location: 'Chennai, India',
    status: 'COMPLETED_MISSION',
    highlights: ['Page Builder', 'Grid Layout Engine', 'Drag & Drop', 'Design System', 'Low-code Platform'],
    focusSummary: 'Building and scaling complex frontend experiences for a low-code application platform, with a focus on visual page building, drag-and-drop interactions, reusable components, layout systems, and frontend architecture.',
    responsibilities: [
      'Architecting and developing scalable frontend experiences for the Page Builder and low-code platform.',
      'Designing custom drag-and-drop and collision-detection systems for flexible widget placement, resizing, and layout management.',
      'Building reusable UI components and contributing to shared design-system and component libraries across products.',
      'Refactoring and modernizing core frontend modules to improve maintainability, performance, and developer experience.',
      'Collaborating with product, design, and backend teams to deliver end-to-end features and platform capabilities.',
      'Supporting the evolution of the low-code platform by translating complex product requirements into intuitive visual interactions.'
    ],
    keyWins: [
      'Built the Grid Layout system from scratch, enabling flexible widget positioning, resizing, and structured page layouts.',
      'Engineered a custom drag-and-drop collision-detection algorithm supporting widget movement, resizing, and widget-tree interactions.',
      'Owned and refactored the Page Builder, improving its architecture and maintainability while introducing new capabilities.',
      'Developed and standardized reusable frontend components used across multiple Kissflow products.',
      'Refactored the charting experience with a new library, improving consistency and extensibility across products.',
      'Recognized with Rockstar Performer award for frontend engineering contributions.'
    ],
    techStack: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Drag & Drop', 'Design Systems', 'Low-Code/No-Code', 'REST APIs']
  }
];

export const achievementsData: AchievementItem[] = [
  {
    id: 'achieve-rockstar',
    title: 'Rockstar Performer Award',
    issuer: 'Kissflow Inc.',
    icon: '🏆',
    tag: 'HONOR // ARCHITECTURE',
    description: 'Conferred for outstanding engineering contribution in designing and optimizing the low-code Page Builder grid engine.',
    metric: 'AWARD'
  },
  {
    id: 'achieve-star',
    title: 'Star Performer Award',
    issuer: 'Kissflow Inc.',
    icon: '⭐',
    tag: 'HONOR // VELOCITY',
    description: 'Recognized for consistent high-quality feature delivery, rapid production bug triage, and squad-wide mentoring.',
    metric: 'AWARD'
  },
  {
    id: 'achieve-best-quarter',
    title: 'Best Performer of Quarter',
    issuer: 'Internal Team Recognition, 2024',
    icon: '🥇',
    tag: 'HONOR // PERFORMANCE',
    description: 'Recognized as the best performer of the quarter by the team.',
    metric: 'AWARD'
  },
  {
    id: 'achieve-a11y',
    title: 'Enterprise Accessibility Delivery',
    issuer: 'Freshworks & Kissflow',
    icon: '♿',
    tag: 'COMPLIANCE // WCAG',
    description: 'Engineered WCAG 2.1 AA keyboard navigation, screen reader support, and ARIA live regions across primary web widgets.',
    metric: 'WCAG 2.1 AA'
  },
  {
    id: 'achieve-production',
    title: 'Full Production Release Ownership',
    issuer: 'Freshworks & Kissflow',
    icon: '🚀',
    tag: 'OPS // RELEASES',
    description: 'Owned features end to end: release, post-launch monitoring and production debugging.',
    metric: '[METRIC]'
  }
];


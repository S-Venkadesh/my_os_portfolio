// Source of truth: public/Venkadesh-Sakthivel-Resume.pdf (see src/data/resumeData.ts).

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
    role: 'Senior Frontend Developer',
    company: 'Freshworks',
    department: 'Channels / Web Chat & Messaging',
    period: 'OCT 2025 — PRESENT',
    location: 'Chennai, India',
    status: 'ACTIVE_DEPLOYMENT',
    highlights: ['Pre-chat Form Auto-fill', 'Chatbot File Attachments', 'Agent Response Time Previews', 'Proactive Webchat Campaigns', 'Accessibility (WCAG)'],
    focusSummary: 'Building customer-facing chat experiences for the Channels product: pre-chat forms, chatbot workflows, proactive campaigns, accessibility and stable releases, using AI-assisted development.',
    responsibilities: [
      'Ensuring a stable release for the Channels product through critical bug resolution.',
      'Developed the chatbot file attachment feature, enabling secure file uploads and supporting document-driven conversational workflows.',
      'Engineered an automated agent response time calculation system using historical chat data, showing real-time response time previews to users and improving transparency around SLA expectations.',
      'Owning technical implementation, integration and production delivery for the Proactive Webchat Campaigns migration.'
    ],
    keyWins: [
      'Designed and implemented pre-chat form auto-fill using the JWT authentication payload, improving onboarding efficiency by ~30% and reducing manual user input.',
      'Led the end-to-end development and rollout of Proactive Webchat Campaigns as part of a large-scale migration from a legacy platform to Freshdesk.',
      'Delivered comprehensive accessibility support within one month using AI-assisted development, achieving WCAG/WPAT certification and enabling customer onboarding.'
    ],
    techStack: ['React', 'TypeScript', 'JavaScript', 'JWT', 'REST APIs', 'Accessibility (WCAG)', 'AI-assisted Development']
  },
  {
    id: 'mission-kissflow',
    role: 'Senior Software Engineer, Frontend',
    company: 'Kissflow',
    department: 'Low-Code / No-Code Application Platform',
    period: 'MAY 2021 — OCT 2025 (4+ YEARS)',
    location: 'Chennai, India',
    status: 'COMPLETED_MISSION',
    highlights: ['Page Builder', 'Grid Layout Engine', 'Drag & Drop', 'Design System', 'React Query Architecture', 'RTL Support'],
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
      'Built the Grid Layout page builder from scratch, reducing layout configuration time by 50% and empowering non-IT users to build applications.',
      'Refactored core architecture with React Query (TanStack), improving app speed and data performance by 50%.',
      'Engineered a drag-and-drop widget tree view with context menu support (copy, paste, delete), reducing design time by 30%.',
      'Implemented copy-paste in the page builder within a single day, reducing layout creation time by 70%.',
      'Engineered no-code conditional visibility for widgets, replacing JS logic and reducing JS usage by 40%.',
      'Added local page-level variables with multiple data types, reducing dependency on global variables.',
      'Built and maintained a Storybook design system, increasing UI consistency by 60% and cutting dev time across teams.',
      'Developed an extendable chart component with Apache ECharts, bringing visual consistency across reporting features.',
      'Implemented right-to-left (RTL) language support across the product, enabling 2 new languages.',
      'Took end-to-end ownership of the page module, including the data model.'
    ],
    techStack: ['React', 'TypeScript', 'JavaScript', 'React Query', 'HTML', 'CSS', 'Drag & Drop', 'Storybook', 'Apache ECharts', 'REST APIs']
  }
];

export const achievementsData: AchievementItem[] = [
  {
    id: 'achieve-star',
    title: 'Star Performer',
    issuer: 'Kissflow, 2022',
    icon: '⭐',
    tag: 'HONOR // PRODUCT',
    description: 'Recognized for product-level contributions at Kissflow.',
    metric: '2022'
  },
  {
    id: 'achieve-rockstar',
    title: 'Engineering Rockstar',
    issuer: 'Altius Awards, 2023',
    icon: '🏆',
    tag: 'HONOR // ENGINEERING',
    description: 'Altius Award for standout engineering performance.',
    metric: '2023'
  },
  {
    id: 'achieve-best-quarter',
    title: 'Best Performer of Quarter',
    issuer: 'Internal Team Recognition, 2024',
    icon: '🥇',
    tag: 'HONOR // LEADERSHIP',
    description: 'Internal recognition for leadership and delivery.',
    metric: '2024'
  },
  {
    id: 'achieve-a11y',
    title: 'Accessibility Certification',
    issuer: 'Freshworks',
    icon: '♿',
    tag: 'COMPLIANCE // WCAG',
    description: 'Delivered comprehensive accessibility support within one month using AI-assisted development, achieving WCAG/WPAT certification.',
    metric: 'WCAG'
  }
];
